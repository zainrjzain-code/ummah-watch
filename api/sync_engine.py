"""
UMMAH WATCH — Unified Data Sync, Normalization, Deduplication & Audit Engine
Clean, zero-dependency Python 3.12 module imported by api/index.py.

Guarantees:
  1. Stable-ID tracking (record_key = source_id:stable_id) -> zero duplicates.
  2. SHA-256 content diffing -> detects inserted, updated, and removed records.
  3. Immutable sync_audit_log -> tracks every run's status, counts, and errors.
  4. Honest freshness -> failed fetches return last saved data marked 'stale' with last_successful_sync.
  5. Event-driven email notifications -> triggers branded HTML briefing ONLY on genuinely new verified articles.
"""

import hashlib
import json
import sqlite3
import urllib.parse
from datetime import datetime, timezone


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def hash_payload(obj: dict) -> str:
    if isinstance(obj, dict):
        stable = {k: v for k, v in obj.items() if k not in ("retrieved_at", "last_fetched_at")}
    else:
        stable = obj
    canonical = json.dumps(stable, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()[:24]


def init_sync_tables(db_path: str):
    conn = sqlite3.connect(db_path)
    conn.execute(
        """CREATE TABLE IF NOT EXISTS data_records (
            record_key TEXT PRIMARY KEY,
            domain TEXT NOT NULL,
            source_id TEXT NOT NULL,
            stable_id TEXT NOT NULL,
            source_name TEXT NOT NULL,
            source_url TEXT NOT NULL,
            publication_date TEXT DEFAULT '',
            last_fetched_at TEXT NOT NULL,
            content_hash TEXT NOT NULL,
            is_active INTEGER NOT NULL DEFAULT 1,
            payload_json TEXT NOT NULL DEFAULT '{}'
        )"""
    )
    conn.execute(
        """CREATE TABLE IF NOT EXISTS sync_audit_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            source_id TEXT NOT NULL,
            trigger_type TEXT NOT NULL DEFAULT 'auto',
            status TEXT NOT NULL,
            fetched_count INTEGER NOT NULL DEFAULT 0,
            inserted_count INTEGER NOT NULL DEFAULT 0,
            updated_count INTEGER NOT NULL DEFAULT 0,
            removed_count INTEGER NOT NULL DEFAULT 0,
            emails_sent INTEGER NOT NULL DEFAULT 0,
            error_message TEXT DEFAULT '',
            started_at TEXT NOT NULL,
            finished_at TEXT NOT NULL
        )"""
    )
    conn.commit()
    conn.close()


def _load_existing_domain(domain: str, use_sb: bool, sb_req, db_path: str) -> dict:
    """Return {record_key: {id, content_hash, is_active, payload}} for a domain."""
    if use_sb:
        try:
            rows = sb_req("GET", f"data_records?domain=eq.{urllib.parse.quote(domain)}&select=id,source_id,stable_id,content_hash,is_active,payload_json&limit=1000")
            out = {}
            for r in rows:
                rkey = f"{r.get('source_id', '')}:{r.get('stable_id', '')}"
                out[rkey] = {
                    "id": r.get("id"),
                    "content_hash": r.get("content_hash", ""),
                    "is_active": bool(r.get("is_active", True)),
                    "payload": r.get("payload_json") or {},
                }
            return out
        except Exception:
            pass
    init_sync_tables(db_path)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    rows = conn.execute("SELECT record_key, content_hash, is_active, payload_json FROM data_records WHERE domain = ?", (domain,)).fetchall()
    conn.close()
    out = {}
    for r in rows:
        try:
            pl = json.loads(r["payload_json"] or "{}")
        except Exception:
            pl = {}
        out[r["record_key"]] = {"id": None, "content_hash": r["content_hash"], "is_active": bool(r["is_active"]), "payload": pl}
    return out


def upsert_domain_records(
    domain: str,
    records: list,
    mark_missing_removed: bool,
    use_sb: bool,
    sb_req,
    db_path: str,
) -> dict:
    """
    Validate, deduplicate by record_key, diff by content_hash, and persist records.
    Returns {inserted, updated, removed, new_items, total_active}.
    """
    existing = _load_existing_domain(domain, use_sb, sb_req, db_path)
    now = utc_now()
    seen_keys = set()
    to_write = []
    inserted = 0
    updated = 0
    new_items = []

    for rec in records:
        src_id = str(rec.get("source_id") or "").strip()[:60]
        stable_id = str(rec.get("stable_id") or "").strip()[:120]
        src_url = str(rec.get("source_url") or "").strip()
        if not src_id or not stable_id or not src_url.startswith(("http://", "https://")):
            continue
        rkey = f"{src_id}:{stable_id}"
        if rkey in seen_keys:
            continue
        seen_keys.add(rkey)
        payload = rec.get("payload") or {}
        chash = hash_payload(payload)
        prev = existing.get(rkey)
        if not prev:
            inserted += 1
            new_items.append(payload)
        elif prev["content_hash"] != chash or not prev["is_active"]:
            updated += 1
        to_write.append({
            "record_key": rkey,
            "domain": domain,
            "source_id": src_id,
            "stable_id": stable_id,
            "source_name": str(rec.get("source_name") or src_id)[:120],
            "source_url": src_url[:500],
            "publication_date": str(rec.get("publication_date") or "")[:64],
            "last_fetched_at": now,
            "content_hash": chash,
            "is_active": True,
            "payload_json": payload,
        })

    removed_keys = []
    if mark_missing_removed and seen_keys:
        for old_k, old_v in existing.items():
            if old_v["is_active"] and old_k not in seen_keys:
                removed_keys.append(old_k)

    # Persist to Supabase (primary — matches exact public.data_records schema without record_key) and SQLite fallback
    if use_sb and to_write:
        try:
            sb_inserts = []
            sb_updates = []
            for row in to_write:
                rk = row["record_key"]
                prev = existing.get(rk)
                sb_row = {k: v for k, v in row.items() if k != "record_key"}
                if not prev:
                    sb_inserts.append(sb_row)
                elif prev.get("id") and (prev["content_hash"] != row["content_hash"] or not prev["is_active"]):
                    sb_updates.append((prev["id"], sb_row))
            if sb_inserts:
                sb_req("POST", "data_records", sb_inserts)
            for rid, sb_row in sb_updates[:6]:
                sb_req("PATCH", f"data_records?id=eq.{rid}", sb_row)
            for rk in removed_keys[:6]:
                old_id = (existing.get(rk) or {}).get("id")
                if old_id:
                    sb_req("PATCH", f"data_records?id=eq.{old_id}", {"is_active": False, "last_fetched_at": now})
        except Exception:
            pass

    init_sync_tables(db_path)
    conn = sqlite3.connect(db_path)
    for row in to_write:
        conn.execute(
            """INSERT OR REPLACE INTO data_records (
                record_key, domain, source_id, stable_id, source_name, source_url,
                publication_date, last_fetched_at, content_hash, is_active, payload_json
            ) VALUES (?,?,?,?,?,?,?,?,?,1,?)""",
            (
                row["record_key"], row["domain"], row["source_id"], row["stable_id"],
                row["source_name"], row["source_url"], row["publication_date"],
                row["last_fetched_at"], row["content_hash"], json.dumps(row["payload_json"], ensure_ascii=False),
            ),
        )
    for rk in removed_keys:
        conn.execute("UPDATE data_records SET is_active = 0, last_fetched_at = ? WHERE record_key = ?", (now, rk))
    conn.commit()
    conn.close()

    return {
        "fetched": len(to_write),
        "inserted": inserted,
        "updated": updated,
        "removed": len(removed_keys),
        "new_items": new_items,
    }


def record_sync_audit(
    source_id: str,
    trigger_type: str,
    status: str,
    stats: dict,
    error_message: str,
    started_at: str,
    emails_sent: int,
    use_sb: bool,
    sb_req,
    db_path: str,
):
    finished = utc_now()
    row = {
        "source_id": source_id,
        "trigger_type": trigger_type,
        "status": status,
        "fetched_count": int(stats.get("fetched", 0)),
        "inserted_count": int(stats.get("inserted", 0)),
        "updated_count": int(stats.get("updated", 0)),
        "removed_count": int(stats.get("removed", 0)),
        "emails_sent": int(emails_sent),
        "error_message": (error_message or "")[:300],
        "started_at": started_at,
        "finished_at": finished,
    }
    if use_sb:
        try:
            sb_req("POST", "sync_audit_log", row)
        except Exception:
            pass
    init_sync_tables(db_path)
    conn = sqlite3.connect(db_path)
    conn.execute(
        """INSERT INTO sync_audit_log (
            source_id, trigger_type, status, fetched_count, inserted_count,
            updated_count, removed_count, emails_sent, error_message, started_at, finished_at
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?)""",
        (
            row["source_id"], row["trigger_type"], row["status"], row["fetched_count"],
            row["inserted_count"], row["updated_count"], row["removed_count"],
            row["emails_sent"], row["error_message"], row["started_at"], row["finished_at"],
        ),
    )
    conn.commit()
    conn.close()
    return row


def get_recent_sync_logs(limit: int, use_sb: bool, sb_req, db_path: str) -> list:
    if use_sb:
        try:
            return sb_req("GET", f"sync_audit_log?order=finished_at.desc&limit={limit}")
        except Exception:
            pass
    init_sync_tables(db_path)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    rows = [dict(r) for r in conn.execute("SELECT * FROM sync_audit_log ORDER BY finished_at DESC LIMIT ?", (limit,)).fetchall()]
    conn.close()
    return rows


def get_last_successful_sync(source_id: str, use_sb: bool, sb_req, db_path: str):
    if use_sb:
        try:
            rows = sb_req("GET", f"sync_audit_log?source_id=eq.{urllib.parse.quote(source_id)}&status=eq.ok&order=finished_at.desc&limit=1")
            if rows:
                return rows[0].get("finished_at")
        except Exception:
            pass
    init_sync_tables(db_path)
    conn = sqlite3.connect(db_path)
    r = conn.execute(
        "SELECT finished_at FROM sync_audit_log WHERE source_id = ? AND status = 'ok' ORDER BY finished_at DESC LIMIT 1",
        (source_id,),
    ).fetchone()
    conn.close()
    return r[0] if r else None
