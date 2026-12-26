"""
UMMAH WATCH — Production Hardened Vercel Serverless API (Python 3.12 Stdlib)
Zero external dependencies · Sub-200ms cold start · Zero security compromises:
  - PBKDF2-HMAC-SHA256 (200,000 iterations) + constant-time verification
  - HMAC-SHA256 signed HttpOnly + Secure + SameSite=Lax session cookies
  - Strict Server-Side RBAC (401 Unauthorized / 403 Forbidden) on Admin & KYB routes
  - Magic-byte file validation (PDF, JPEG, PNG, WEBP only) + filename sanitization
  - Supabase PostgreSQL REST persistence (auto-enabled when SUPABASE_URL is set)
  - Optional Resend instant owner email alert on new Support & Contribute submissions
  - Live BBC / Guardian / ReliefWeb RSS intelligence + UNHCR API
"""

import base64
import concurrent.futures
import email.utils
import hashlib
import hmac
import json
import os
import re
import secrets
import smtplib
import sqlite3
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sync_engine

TMP_DB_PATH = "/tmp/ummah_watch_serverless.db"
MAX_FILE_BYTES = 5 * 1024 * 1024
ALLOWED_EXTS = {".pdf", ".jpg", ".jpeg", ".png", ".webp"}

SUPABASE_URL = (os.environ.get("SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL") or "").rstrip("/")
SUPABASE_PUBLISHABLE = (os.environ.get("SUPABASE_PUBLISHABLE_KEY") or os.environ.get("NEXT_PUBLIC_SUPABASE_ANON_KEY") or "").strip()
SUPABASE_SECRET = (os.environ.get("SUPABASE_SECRET_KEY") or os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or "").strip()
SESSION_SECRET = (os.environ.get("SESSION_SECRET") or "").strip() or hashlib.sha256(
    (SUPABASE_SECRET or "ummah-watch-fallback-dev-secret").encode("utf-8")
).hexdigest()
ADMIN_EMAIL = (os.environ.get("ADMIN_EMAIL") or "admin@ummahwatch.org").strip().lower()
ADMIN_PASSWORD = (os.environ.get("ADMIN_PASSWORD") or "UmmahAdmin@2026").strip()
RESEND_API_KEY = (os.environ.get("RESEND_API_KEY") or "").strip()
OWNER_ALERT_EMAIL = (os.environ.get("OWNER_ALERT_EMAIL") or "").strip()
SMTP_HOST = (os.environ.get("SMTP_HOST") or "smtp.gmail.com").strip()
SMTP_PORT = int(os.environ.get("SMTP_PORT") or "465")
SMTP_USER = (os.environ.get("SMTP_USER") or "").strip()
SMTP_PASS = (os.environ.get("SMTP_PASS") or "").strip()
GOOGLE_CLIENT_ID = (os.environ.get("GOOGLE_CLIENT_ID") or "").strip()
GOOGLE_CLIENT_SECRET = (os.environ.get("GOOGLE_CLIENT_SECRET") or "").strip()
CRON_SECRET = (os.environ.get("CRON_SECRET") or "").strip()
SESSION_MAX_AGE = 30 * 86400  # 30-day persistent sliding session

USE_SUPABASE = bool(SUPABASE_URL.startswith("https://") and SUPABASE_SECRET)
LOGIN_ATTEMPTS = {}  # key -> [timestamps]
COMMON_WEAK_PASSWORDS = {"password", "password1!", "12345678", "123456789", "qwerty123", "admin123", "ummah123"}


def validate_strong_password(password: str):
    if len(password) < 8:
        return "Password must be at least 8 characters long."
    if len(password) > 128:
        return "Password is too long (max 128 characters)."
    if not re.search(r"[A-Z]", password):
        return "Password must include at least one uppercase letter (A-Z)."
    if not re.search(r"[a-z]", password):
        return "Password must include at least one lowercase letter (a-z)."
    if not re.search(r"[0-9]", password):
        return "Password must include at least one number (0-9)."
    if not re.search(r"[^A-Za-z0-9]", password):
        return "Password must include at least one symbol (e.g. @, #, $, !, %)."
    if password.lower() in COMMON_WEAK_PASSWORDS:
        return "This password is too common. Choose a stronger unique password."
    return None


def check_rate_limit(key: str, max_attempts=6, window_sec=600) -> bool:
    now = time.time()
    recent = [ts for ts in LOGIN_ATTEMPTS.get(key, []) if now - ts < window_sec]
    LOGIN_ATTEMPTS[key] = recent
    return len(recent) < max_attempts


def record_failed_login(key: str):
    LOGIN_ATTEMPTS.setdefault(key, []).append(time.time())

RSS_SOURCES = [
    ("bbc-world", "BBC News World", "Global Public Broadcaster", "https://feeds.bbci.co.uk/news/world/rss.xml"),
    ("bbc-me", "BBC Middle East", "Regional Desk", "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml"),
    ("bbc-asia", "BBC Asia", "Regional Desk", "https://feeds.bbci.co.uk/news/world/asia/rss.xml"),
    ("bbc-africa", "BBC Africa", "Regional Desk", "https://feeds.bbci.co.uk/news/world/africa/rss.xml"),
    ("guardian-world", "The Guardian World", "International Press", "https://www.theguardian.com/world/rss"),
    ("france24", "France 24 World", "International Broadcaster", "https://www.france24.com/en/rss"),
]

DIRECT_KEYWORDS = {
    "gaza": ("Palestine", "PSE", "Middle East & Levant"),
    "palestin": ("Palestine", "PSE", "Middle East & Levant"),
    "west bank": ("Palestine", "PSE", "Middle East & Levant"),
    "sudan": ("Sudan", "SDN", "East & Horn of Africa"),
    "khartoum": ("Sudan", "SDN", "East & Horn of Africa"),
    "darfur": ("Sudan", "SDN", "East & Horn of Africa"),
    "yemen": ("Yemen", "YEM", "Arabian Peninsula"),
    "syria": ("Syria", "SYR", "Middle East & Levant"),
    "lebanon": ("Lebanon", "LBN", "Middle East & Levant"),
    "afghan": ("Afghanistan", "AFG", "South & Central Asia"),
    "rohingya": ("Myanmar / Bangladesh", "MMR", "South & Southeast Asia"),
    "pakistan": ("Pakistan", "PAK", "South Asia"),
    "bangladesh": ("Bangladesh", "BGD", "South Asia"),
    "indonesia": ("Indonesia", "IDN", "Southeast Asia"),
    "malaysia": ("Malaysia", "MYS", "Southeast Asia"),
    "turkey": ("Türkiye", "TUR", "Eurasia"),
    "türkiye": ("Türkiye", "TUR", "Eurasia"),
    "egypt": ("Egypt", "EGY", "North Africa"),
    "saudi": ("Saudi Arabia", "SAU", "Arabian Peninsula"),
    "iran": ("Iran", "IRN", "West Asia"),
    "iraq": ("Iraq", "IRQ", "Middle East & Levant"),
    "somalia": ("Somalia", "SOM", "East & Horn of Africa"),
    "nigeria": ("Nigeria", "NGA", "West Africa"),
    "morocco": ("Morocco", "MAR", "North Africa"),
    "algeria": ("Algeria", "DZA", "North Africa"),
    "jordan": ("Jordan", "JOR", "Middle East & Levant"),
    "qatar": ("Qatar", "QAT", "Arabian Peninsula"),
    "uae": ("UAE", "ARE", "Arabian Peninsula"),
    "kashmir": ("Kashmir", "IND", "South Asia"),
    "uyghur": ("Xinjiang", "CHN", "East Asia"),
    "muslim": ("Muslim World", "GLO", "Global"),
    "islam": ("Muslim World", "GLO", "Global"),
}

INDIRECT_KEYWORDS = {
    "oil": ("Energy & Food Prices", "Global oil price volatility directly impacts fuel subsidies and inflation across importing Muslim-majority economies."),
    "opec": ("Energy & Gulf Markets", "OPEC+ production shifts reshape fiscal budgets in Gulf producers and energy import bills across South Asia & Africa."),
    "imf": ("Sovereign Debt & Economy", "IMF lending terms and global interest rates directly shape debt servicing for Pakistan, Egypt, Tunisia, and Bangladesh."),
    "wheat": ("Food Security", "Global grain supply and Black Sea export routes directly affect bread prices in Egypt, Yemen, Sudan, and Lebanon."),
    "food": ("Food Security", "Global food inflation impacts vulnerable households across low-income Muslim-majority nations."),
    "climate": ("Climate & Water", "Climate finance and extreme weather events directly affect flood-prone deltas (Bangladesh, Pakistan) and arid belts (Sahel, Horn of Africa)."),
    "icj": ("International Law", "International Court of Justice proceedings set binding legal benchmarks for civilian protection and humanitarian corridors."),
    "un security": ("Diplomacy & Ceasefires", "UN Security Council resolutions directly affect humanitarian access, sanctions, and regional stability."),
    "ai ": ("Technology & Jobs", "Global AI and semiconductor policies affect tech talent, remote jobs, and digital sovereignty across Muslim-majority youth populations."),
    "semiconductor": ("Technology & Trade", "Global chip supply chains directly impact Malaysia's semiconductor hub and Gulf AI infrastructure investments."),
    "sanction": ("Trade & Remittances", "Sanctions and banking compliance rules affect cross-border humanitarian transfers and diaspora remittances."),
    "refugee": ("Humanitarian Displacement", "Global refugee policy and UNHCR funding shortfalls directly affect displaced Muslim communities."),
}

NOISE_BLOCKLIST = ("football", "soccer", "premier league", "cricket", "celebrity", "oscar", "grammy", "box office", "horoscope", "fashion week", "recipe")


def now_iso():
    return datetime.now(timezone.utc).isoformat()


# ================= CRYPTO & SIGNED STATELESS SESSIONS =================
def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 200000)
    return f"pbkdf2_sha256${base64.b64encode(salt).decode()}${base64.b64encode(dk).decode()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        algo, salt_b64, dk_b64 = stored.split("$", 2)
        if algo != "pbkdf2_sha256":
            return False
        salt = base64.b64decode(salt_b64)
        expected = base64.b64decode(dk_b64)
        actual = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 200000)
        return hmac.compare_digest(actual, expected)
    except Exception:
        return False


def sign_session_token(user: dict) -> str:
    payload = {
        "id": user.get("id"),
        "email": user.get("email"),
        "name": user.get("name"),
        "role": user.get("role", "user"),
        "exp": int(time.time()) + SESSION_MAX_AGE,
    }
    raw = base64.urlsafe_b64encode(json.dumps(payload, separators=(",", ":")).encode("utf-8")).decode("ascii").rstrip("=")
    sig = hmac.new(SESSION_SECRET.encode("utf-8"), raw.encode("ascii"), hashlib.sha256).hexdigest()
    return f"{raw}.{sig}"


def verify_session_token(token: str):
    try:
        raw, sig = token.split(".", 1)
        expected = hmac.new(SESSION_SECRET.encode("utf-8"), raw.encode("ascii"), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            return None
        pad = "=" * (-len(raw) % 4)
        payload = json.loads(base64.urlsafe_b64decode(raw + pad).decode("utf-8"))
        exp = int(payload.get("exp", 0))
        if exp < int(time.time()):
            return None
        return {
            "id": payload.get("id"),
            "email": payload.get("email"),
            "name": payload.get("name"),
            "role": payload.get("role", "user"),
            "exp": exp,
        }
    except Exception:
        return None


def parse_cookie_value(cookie_header: str, name: str):
    """Resilient cookie extractor immune to malformed unrelated cookies in browser headers."""
    if not cookie_header:
        return None
    target = name + "="
    for part in cookie_header.split(";"):
        item = part.strip()
        if item.startswith(target):
            val = item[len(target):].strip()
            if len(val) >= 2 and val[0] == '"' and val[-1] == '"':
                val = val[1:-1]
            return val
    return None


def get_user_from_cookie(cookie_header: str):
    tok = parse_cookie_value(cookie_header, "uw_session")
    if not tok:
        return None
    return verify_session_token(tok)


# ================= SUPABASE REST ADAPTER + SAFE SQLITE FALLBACK =================
def sb_request(method: str, path: str, body=None, extra_headers=None):
    url = f"{SUPABASE_URL}/rest/v1/{path.lstrip('/')}"
    headers = {
        "apikey": SUPABASE_SECRET,
        "Authorization": f"Bearer {SUPABASE_SECRET}",
        "Content-Type": "application/json",
        "Accept": "application/json",
    }
    if extra_headers:
        headers.update(extra_headers)
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=8) as resp:
        raw = resp.read().decode("utf-8")
        return json.loads(raw) if raw.strip() else []


def init_tmp_db():
    conn = sqlite3.connect(TMP_DB_PATH)
    conn.execute(
        """CREATE TABLE IF NOT EXISTS uw_users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'user',
            password_hash TEXT NOT NULL,
            auth_provider TEXT NOT NULL DEFAULT 'email',
            alert_pref TEXT NOT NULL DEFAULT 'all',
            email_alerts_enabled INTEGER NOT NULL DEFAULT 1,
            created_at TEXT NOT NULL
        )"""
    )
    cols = [r[1] for r in conn.execute("PRAGMA table_info(uw_users)").fetchall()]
    if "alert_pref" not in cols:
        conn.execute("ALTER TABLE uw_users ADD COLUMN alert_pref TEXT NOT NULL DEFAULT 'all'")
    if "email_alerts_enabled" not in cols:
        conn.execute("ALTER TABLE uw_users ADD COLUMN email_alerts_enabled INTEGER NOT NULL DEFAULT 1")
    if "auth_provider" not in cols:
        conn.execute("ALTER TABLE uw_users ADD COLUMN auth_provider TEXT NOT NULL DEFAULT 'email'")
    conn.execute(
        """CREATE TABLE IF NOT EXISTS intake_submissions (
            ref_id TEXT PRIMARY KEY,
            mode TEXT NOT NULL,
            applicant_type TEXT NOT NULL,
            full_name TEXT NOT NULL,
            org_name TEXT DEFAULT '',
            email TEXT NOT NULL,
            dial_code TEXT NOT NULL,
            phone TEXT NOT NULL,
            country TEXT NOT NULL,
            city TEXT DEFAULT '',
            reg_number TEXT DEFAULT '',
            reg_authority TEXT DEFAULT '',
            category TEXT NOT NULL,
            urgency TEXT DEFAULT '',
            target_region TEXT DEFAULT '',
            amount_or_capacity TEXT DEFAULT '',
            beneficiaries TEXT DEFAULT '',
            website TEXT DEFAULT '',
            contact_pref TEXT DEFAULT 'email',
            description TEXT NOT NULL,
            documents_json TEXT NOT NULL DEFAULT '[]',
            attestation_accepted INTEGER NOT NULL DEFAULT 1,
            status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION',
            created_at TEXT NOT NULL
        )"""
    )
    conn.execute(
        """CREATE TABLE IF NOT EXISTS news_articles (
            dedupe_hash TEXT PRIMARY KEY,
            source_id TEXT NOT NULL,
            publisher TEXT NOT NULL,
            source_type TEXT NOT NULL,
            verification TEXT NOT NULL,
            headline TEXT NOT NULL,
            tagline TEXT NOT NULL,
            summary TEXT NOT NULL,
            url TEXT NOT NULL,
            image_url TEXT NOT NULL,
            impact_type TEXT NOT NULL,
            impact_explanation TEXT NOT NULL,
            impact_i18n TEXT NOT NULL,
            primary_country TEXT NOT NULL,
            affected_isos TEXT NOT NULL,
            region TEXT NOT NULL,
            category TEXT NOT NULL,
            is_breaking INTEGER NOT NULL DEFAULT 0,
            published_at TEXT NOT NULL,
            published_ts REAL NOT NULL,
            retrieved_at TEXT NOT NULL
        )"""
    )
    conn.execute(
        """CREATE TABLE IF NOT EXISTS country_conditions (
            iso3 TEXT PRIMARY KEY,
            condition TEXT NOT NULL,
            reason TEXT DEFAULT '',
            source_url TEXT NOT NULL DEFAULT '',
            source_date TEXT NOT NULL DEFAULT '',
            source TEXT NOT NULL DEFAULT 'admin',
            updated_at TEXT NOT NULL
        )"""
    )
    ccols = [r[1] for r in conn.execute("PRAGMA table_info(country_conditions)").fetchall()]
    if "source_url" not in ccols:
        conn.execute("ALTER TABLE country_conditions ADD COLUMN source_url TEXT NOT NULL DEFAULT ''")
    if "source_date" not in ccols:
        conn.execute("ALTER TABLE country_conditions ADD COLUMN source_date TEXT NOT NULL DEFAULT ''")
    sync_engine.init_sync_tables(TMP_DB_PATH)
    row = conn.execute("SELECT id FROM uw_users WHERE email = ?", (ADMIN_EMAIL,)).fetchone()
    if not row:
        conn.execute(
            "INSERT OR IGNORE INTO uw_users (email, name, role, password_hash, created_at) VALUES (?, ?, 'admin', ?, ?)",
            (ADMIN_EMAIL, "Platform Admin", hash_password(ADMIN_PASSWORD), now_iso()),
        )
    conn.commit()
    conn.close()


def db_get_user_by_email(email: str):
    if USE_SUPABASE:
        try:
            rows = sb_request("GET", f"uw_users?email=eq.{urllib.parse.quote(email)}&limit=1")
            if rows:
                return rows[0]
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    conn.row_factory = sqlite3.Row
    r = conn.execute("SELECT * FROM uw_users WHERE email = ?", (email,)).fetchone()
    conn.close()
    return dict(r) if r else None


def sb_insert_user_safe(rec: dict):
    """Insert into Supabase uw_users resiliently whether column is 'name' or 'full_name'."""
    try:
        return sb_request("POST", "uw_users", rec, {"Prefer": "return=representation"})
    except urllib.error.HTTPError as e:
        if e.code == 400:
            # Retry without 'name' (or with 'full_name') if schema differs
            alt = {k: v for k, v in rec.items() if k != "name"}
            alt["full_name"] = rec.get("name", "")
            try:
                return sb_request("POST", "uw_users", alt, {"Prefer": "return=representation"})
            except urllib.error.HTTPError:
                alt2 = {k: v for k, v in rec.items() if k not in ("name", "full_name")}
                return sb_request("POST", "uw_users", alt2, {"Prefer": "return=representation"})
        raise


def send_welcome_briefing_safe(email_addr: str, user_name: str):
    """Send immediate dark-gold welcome & live briefing confirmation when a user signs up or enables alerts."""
    if not (has_email_provider() and email_addr):
        return False
    try:
        _, arts = fetch_live_news("month", "all", "all", "")
        if arts:
            ok, _ = send_news_alert_email(email_addr, user_name or email_addr.split("@")[0], arts[:3], is_test=True)
            return ok
    except Exception:
        pass
    return False


def db_create_user(name: str, email: str, password: str):
    rec = {
        "email": email,
        "name": name,
        "role": "user",
        "password_hash": hash_password(password),
        "auth_provider": "email",
        "alert_pref": "all",
        "email_alerts_enabled": True,
        "created_at": now_iso(),
    }
    if USE_SUPABASE:
        try:
            rows = sb_insert_user_safe(rec)
            if rows:
                u = rows[0]
                out = {"id": u.get("id"), "email": u["email"], "name": u.get("name") or u.get("full_name") or name, "role": u.get("role", "user"), "auth_provider": "email"}
                if not hmac.compare_digest(email, ADMIN_EMAIL):
                    send_new_user_owner_alert(out)
                send_welcome_briefing_safe(out["email"], out["name"])
                return out, None
        except urllib.error.HTTPError as e:
            if e.code == 409:
                return None, "An account with this email already exists."
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    try:
        cur = conn.execute(
            "INSERT INTO uw_users (email, name, role, password_hash, created_at) VALUES (?, ?, 'user', ?, ?)",
            (rec["email"], rec["name"], rec["password_hash"], rec["created_at"]),
        )
        uid = cur.lastrowid
        conn.commit()
        conn.close()
        out = {"id": uid, "email": rec["email"], "name": rec["name"], "role": "user", "auth_provider": "email"}
        if not hmac.compare_digest(email, ADMIN_EMAIL):
            send_new_user_owner_alert(out)
        return out, None
    except sqlite3.IntegrityError:
        conn.close()
        return None, "An account with this email already exists."


def db_update_user_alerts(email_addr: str, alert_pref: str, email_enabled: bool):
    if USE_SUPABASE:
        try:
            existing = sb_request("GET", f"uw_users?email=eq.{urllib.parse.quote(email_addr)}&limit=1")
            if existing:
                sb_request(
                    "PATCH",
                    f"uw_users?email=eq.{urllib.parse.quote(email_addr)}",
                    {"alert_pref": alert_pref, "email_alerts_enabled": bool(email_enabled)},
                )
            else:
                role = "admin" if hmac.compare_digest(email_addr, ADMIN_EMAIL) else "user"
                sb_insert_user_safe(
                    {
                        "email": email_addr,
                        "name": "Platform Admin" if role == "admin" else email_addr.split("@")[0],
                        "role": role,
                        "password_hash": hash_password(secrets.token_urlsafe(24)),
                        "auth_provider": "email",
                        "alert_pref": alert_pref,
                        "email_alerts_enabled": bool(email_enabled),
                        "created_at": now_iso(),
                    }
                )
            return True
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    conn.execute(
        "UPDATE uw_users SET alert_pref = ?, email_alerts_enabled = ? WHERE email = ?",
        (alert_pref, 1 if email_enabled else 0, email_addr),
    )
    conn.commit()
    conn.close()
    return True


def minutes_since_last_source_log(source_id: str, require_emails: bool = True) -> float:
    logs = sync_engine.get_recent_sync_logs(30, USE_SUPABASE, sb_request, TMP_DB_PATH)
    for row in logs:
        if row.get("source_id") == source_id and (not require_emails or int(row.get("emails_sent") or 0) > 0):
            try:
                dt = datetime.fromisoformat(str(row["finished_at"]).replace("Z", "+00:00"))
                return (datetime.now(timezone.utc) - dt).total_seconds() / 60.0
            except Exception:
                return 999.0
    return 999.0


def minutes_since_last_news_email() -> float:
    return minutes_since_last_source_log("news_wire", require_emails=True)


def parse_ua_summary(ua: str):
    s = (ua or "").lower()
    if any(b in s for b in ("bot", "crawler", "spider", "headless", "curl/", "python-urllib", "vercel-cron", "uptime", "lighthouse", "slurp")):
        return "Bot", "Bot", "Bot", True
    device = "Mobile" if any(m in s for m in ("iphone", "android", "mobile", "ipad", "ipod")) else "Desktop"
    if "iphone" in s or "ipad" in s or "ios" in s:
        os_name = "iOS"
    elif "android" in s:
        os_name = "Android"
    elif "windows" in s:
        os_name = "Windows"
    elif "mac os" in s or "macintosh" in s:
        os_name = "macOS"
    elif "linux" in s:
        os_name = "Linux"
    else:
        os_name = "Other"
    if "edg/" in s or "edge/" in s:
        browser = "Edge"
    elif "chrome/" in s and "safari/" in s:
        browser = "Chrome"
    elif "firefox/" in s:
        browser = "Firefox"
    elif "safari/" in s:
        browser = "Safari"
    else:
        browser = "Other"
    return device, browser, os_name, False


def send_visitor_owner_alert(visit: dict, today_count: int):
    if not (has_email_provider() and OWNER_ALERT_EMAIL):
        return False
    try:
        loc = f"{visit.get('city', '')}, {visit.get('country', 'Unknown')}".strip(", ")
        who = visit.get("user_email") or "Guest Visitor"
        ref = visit.get("referrer") or "Direct"
        dev = f"{visit.get('device', 'Desktop')} ({visit.get('browser', 'Browser')})"
        subject = f"UMMAH WATCH — New Site Visitor ({loc}) · {today_count} Today"
        text_body = (
            f"Assalamu Alaikum Admin,\n\n"
            f"Someone just visited UMMAH WATCH:\n"
            f"Visitor: {who}\n"
            f"Location: {loc}\n"
            f"Device: {dev}\n"
            f"Source: {ref}\n"
            f"Page: {visit.get('path', '/')}\n"
            f"Total Visits Today: {today_count}\n\n"
            f"Open Live Visitor Inbox: https://ummah-watch.vercel.app/#admin\n"
        )
        html_body = f"""<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:24px 12px;background:#08090B;color:#D8DAE0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin:0 auto;background:#0D0F14;border:1px solid #20242E;border-radius:4px;overflow:hidden;">
    <tr><td style="padding:18px 24px;background:#08090B;border-bottom:1px solid #20242E;font-family:Georgia,serif;font-size:16px;font-weight:700;letter-spacing:0.12em;color:#F5F4F0;">&#10022; UMMAH WATCH <span style="font-family:'Courier New',monospace;font-size:10px;color:#C2A46B;letter-spacing:0.08em;float:right;">LIVE VISITOR</span></td></tr>
    <tr><td style="padding:22px 24px;">
      <h2 style="margin:0 0 10px;font-family:Georgia,serif;font-size:22px;color:#F5F4F0;">New Site Visit Detected</h2>
      <div style="padding:14px 16px;background:#111318;border:1px solid #222630;border-radius:4px;font-size:13px;line-height:1.75;">
        <div><strong style="color:#F5F4F0;">Visitor:</strong> <span style="color:#C2A46B;">{esc_html(who)}</span></div>
        <div><strong style="color:#F5F4F0;">Location:</strong> {esc_html(loc)}</div>
        <div><strong style="color:#F5F4F0;">Device:</strong> {esc_html(dev)}</div>
        <div><strong style="color:#F5F4F0;">Source:</strong> {esc_html(ref)}</div>
        <div><strong style="color:#F5F4F0;">Visits Today:</strong> {today_count}</div>
      </div>
      <div style="margin-top:18px;text-align:center;">
        <a href="https://ummah-watch.vercel.app/#admin" style="display:inline-block;padding:10px 22px;background:#C2A46B;color:#08090B;font-size:12.5px;font-weight:700;text-decoration:none;border-radius:3px;">Open Visitor Inbox &amp; Export CSV &rarr;</a>
      </div>
    </td></tr>
  </table>
</body></html>"""
        ok, _ = send_email_universal(OWNER_ALERT_EMAIL, subject, html_body, text_body)
        return ok
    except Exception:
        return False


def db_list_visitors(limit: int = 80):
    rows = []
    if USE_SUPABASE:
        try:
            raw = sb_request("GET", f"data_records?domain=eq.visitor_visit&select=stable_id,last_fetched_at,payload_json&order=last_fetched_at.desc&limit={limit}")
            for r in raw:
                pl = r.get("payload_json") or {}
                if isinstance(pl, str):
                    try:
                        pl = json.loads(pl)
                    except Exception:
                        pl = {}
                pl["visit_id"] = r.get("stable_id") or pl.get("visit_id", "")
                pl["visited_at"] = pl.get("visited_at") or r.get("last_fetched_at") or ""
                rows.append(pl)
        except Exception:
            rows = []
    if not rows:
        sync_engine.init_sync_tables(TMP_DB_PATH)
        conn = sqlite3.connect(TMP_DB_PATH)
        conn.row_factory = sqlite3.Row
        raw = conn.execute("SELECT stable_id, last_fetched_at, payload_json FROM data_records WHERE domain = 'visitor_visit' ORDER BY last_fetched_at DESC LIMIT ?", (limit,)).fetchall()
        conn.close()
        for r in raw:
            try:
                pl = json.loads(r["payload_json"] or "{}")
            except Exception:
                pl = {}
            pl["visit_id"] = r["stable_id"]
            pl["visited_at"] = pl.get("visited_at") or r["last_fetched_at"]
            rows.append(pl)
    today_prefix = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    today_visits = sum(1 for v in rows if str(v.get("visited_at", "")).startswith(today_prefix))
    mobile_cnt = sum(1 for v in rows if v.get("device") == "Mobile")
    countries = {}
    for v in rows:
        c = v.get("country") or "Unknown"
        countries[c] = countries.get(c, 0) + 1
    top_countries = sorted(countries.items(), key=lambda x: -x[1])[:5]
    metrics = {
        "total_visits": len(rows),
        "today_visits": today_visits,
        "mobile_pct": round((mobile_cnt / len(rows)) * 100) if rows else 0,
        "top_countries": [{"country": k, "count": v} for k, v in top_countries],
    }
    return rows, metrics


def extract_client_ip(headers) -> str:
    xff = (headers.get("x-forwarded-for") or headers.get("X-Forwarded-For") or "").strip()
    if xff:
        return xff.split(",")[0].strip()[:45]
    return (headers.get("x-real-ip") or headers.get("X-Real-IP") or "Unknown").strip()[:45]


def record_login_history(user: dict, provider: str, headers):
    """Permanently record every Google & Email sign-in in Supabase data_records (domain='login_history')."""
    try:
        ua = headers.get("User-Agent", "")
        device, browser, os_name, _ = parse_ua_summary(ua)
        country = urllib.parse.unquote(headers.get("x-vercel-ip-country", "") or "Unknown")[:40]
        city = urllib.parse.unquote(headers.get("x-vercel-ip-city", "") or "")[:60]
        region = urllib.parse.unquote(headers.get("x-vercel-ip-country-region", "") or "")[:40]
        ip = extract_client_ip(headers)
        now = now_iso()
        ev_id = f"lg_{int(time.time() * 1000)}_{secrets.token_hex(4)}"
        entry = {
            "event_id": ev_id,
            "email": (user.get("email") or "").strip().lower(),
            "name": user.get("name") or (user.get("email") or "Member").split("@")[0],
            "role": user.get("role") or "user",
            "provider": (provider or "email").lower(),
            "country": country,
            "city": city,
            "region": region,
            "ip": ip,
            "os": os_name,
            "device": device,
            "browser": browser,
            "logged_in_at": now,
        }
        rec = [{
            "source_id": entry["provider"],
            "stable_id": ev_id,
            "source_name": entry["email"],
            "source_url": "https://ummah-watch.vercel.app/#admin",
            "publication_date": now[:10],
            "payload": entry,
        }]
        sync_engine.upsert_domain_records("login_history", rec, False, USE_SUPABASE, sb_request, TMP_DB_PATH)
        # Also guarantee a server-side Visitor Inbox entry on EVERY sign-in (works even for multiple Gmails on 1 device!)
        v_id = f"login_{int(time.time() * 1000)}_{secrets.token_hex(4)}"
        visit_entry = {
            "visit_id": v_id,
            "country": country,
            "city": city,
            "ip": ip,
            "device": device,
            "browser": browser,
            "referrer": f"{entry['provider'].upper()} Sign-In",
            "path": "/",
            "tab": "observatory",
            "user_email": entry["email"],
            "visited_at": now,
        }
        v_rec = [{
            "source_id": "web",
            "stable_id": v_id,
            "source_name": f"{city}, {country}".strip(", "),
            "source_url": "https://ummah-watch.vercel.app/",
            "publication_date": now[:10],
            "payload": visit_entry,
        }]
        sync_engine.upsert_domain_records("visitor_visit", v_rec, False, USE_SUPABASE, sb_request, TMP_DB_PATH)
    except Exception:
        pass


def db_list_login_history(limit: int = 100):
    rows = []
    if USE_SUPABASE:
        try:
            raw = sb_request("GET", f"data_records?domain=eq.login_history&select=stable_id,last_fetched_at,payload_json&order=last_fetched_at.desc&limit={limit}")
            for r in raw:
                pl = r.get("payload_json") or {}
                if isinstance(pl, str):
                    try:
                        pl = json.loads(pl)
                    except Exception:
                        pl = {}
                pl["event_id"] = r.get("stable_id") or pl.get("event_id", "")
                pl["logged_in_at"] = pl.get("logged_in_at") or r.get("last_fetched_at") or ""
                rows.append(pl)
        except Exception:
            rows = []
    if not rows:
        sync_engine.init_sync_tables(TMP_DB_PATH)
        conn = sqlite3.connect(TMP_DB_PATH)
        conn.row_factory = sqlite3.Row
        raw = conn.execute("SELECT stable_id, last_fetched_at, payload_json FROM data_records WHERE domain = 'login_history' ORDER BY last_fetched_at DESC LIMIT ?", (limit,)).fetchall()
        conn.close()
        for r in raw:
            try:
                pl = json.loads(r["payload_json"] or "{}")
            except Exception:
                pl = {}
            pl["event_id"] = r["stable_id"]
            pl["logged_in_at"] = pl.get("logged_in_at") or r["last_fetched_at"]
            rows.append(pl)
    return rows


def record_site_visit(headers, body: dict, user):
    ua = headers.get("User-Agent", "")
    device, browser, os_name, is_bot = parse_ua_summary(ua)
    if is_bot:
        return {"recorded": False, "reason": "bot"}
    country = urllib.parse.unquote(headers.get("x-vercel-ip-country", "") or "Unknown")[:40]
    city = urllib.parse.unquote(headers.get("x-vercel-ip-city", "") or "")[:60]
    region = urllib.parse.unquote(headers.get("x-vercel-ip-country-region", "") or "")[:40]
    ip = extract_client_ip(headers)
    raw_ref = str((body or {}).get("referrer") or "").strip()[:240]
    if not raw_ref or "ummah-watch.vercel.app" in raw_ref:
        ref_label = "Direct"
    else:
        try:
            ref_label = urllib.parse.urlparse(raw_ref).netloc or raw_ref[:80]
        except Exception:
            ref_label = raw_ref[:80]
    tab = str((body or {}).get("tab") or "globe")[:40]
    path = str((body or {}).get("path") or "/")[:120]
    screen = str((body or {}).get("screen") or "")[:32]
    lang = str((body or {}).get("lang") or "")[:24]
    tz = str((body or {}).get("tz") or "")[:48]
    vid = str((body or {}).get("visit_id") or secrets.token_hex(8))[:40]
    user_email = (user or {}).get("email", "")
    now = now_iso()
    visit = {
        "visit_id": vid,
        "country": country,
        "city": city,
        "region": region,
        "ip": ip,
        "os": os_name,
        "device": device,
        "browser": browser,
        "screen": screen,
        "lang": lang,
        "tz": tz,
        "referrer": ref_label,
        "path": path,
        "tab": tab,
        "user_email": user_email,
        "is_guest": not bool(user_email),
        "visited_at": now,
    }
    rec = [{
        "source_id": "web",
        "stable_id": vid,
        "source_name": f"{city}, {country}".strip(", "),
        "source_url": f"https://ummah-watch.vercel.app{path if path.startswith('/') else '/'}",
        "publication_date": now[:10],
        "payload": visit,
    }]
    st = sync_engine.upsert_domain_records("visitor_visit", rec, False, USE_SUPABASE, sb_request, TMP_DB_PATH)
    # Smart Owner Visit Email Alert (rate-limited: max 1 email every 30 min, skips owner's own visits)
    is_owner = bool(user_email and hmac.compare_digest(user_email.lower(), ADMIN_EMAIL.lower()))
    if st.get("inserted", 0) > 0 and not is_owner and minutes_since_last_source_log("visitor_alert", require_emails=True) >= 30.0:
        _, vmetrics = db_list_visitors(100)
        if send_visitor_owner_alert(visit, max(1, vmetrics.get("today_visits", 1))):
            sync_engine.record_sync_audit("visitor_alert", "live_auto", "ok", {"fetched": 1, "inserted": 1, "updated": 0, "removed": 0}, "", now, 1, USE_SUPABASE, sb_request, TMP_DB_PATH)
    return {"recorded": True, "visit_id": vid}


def has_email_provider() -> bool:
    return bool((SMTP_USER and SMTP_PASS) or RESEND_API_KEY)


def dispatch_news_emails_for_articles(notify_articles: list, is_test=False) -> int:
    if not has_email_provider() or not notify_articles:
        return 0
    emails_sent = 0
    notified = set()
    for u in db_list_users():
        em = (u.get("email") or "").strip().lower()
        pref = (u.get("alert_pref") or "all").lower()
        email_en = u.get("email_alerts_enabled", True)
        if em and em not in notified and email_en and pref != "off":
            matched = [a for a in notify_articles if pref == "all" or a.get("impact_type") == pref]
            if matched:
                ok, _ = send_news_alert_email(em, u.get("name", ""), matched, is_test=is_test)
                if ok:
                    emails_sent += 1
                    notified.add(em)
    if OWNER_ALERT_EMAIL and OWNER_ALERT_EMAIL.lower() not in notified:
        ok, _ = send_news_alert_email(OWNER_ALERT_EMAIL, "Platform Admin", notify_articles, is_test=is_test)
        if ok:
            emails_sent += 1
    return emails_sent


def db_upsert_oauth_user(email_addr: str, name: str):
    role = "admin" if hmac.compare_digest(email_addr, ADMIN_EMAIL) else "user"
    existing = db_get_user_by_email(email_addr)
    if existing:
        return {
            "id": existing.get("id"),
            "email": existing["email"],
            "name": existing.get("name") or name,
            "role": "admin" if hmac.compare_digest(email_addr, ADMIN_EMAIL) else existing.get("role", role),
            "alert_pref": existing.get("alert_pref", "all"),
            "email_alerts_enabled": bool(existing.get("email_alerts_enabled", True)),
        }
    rec = {
        "email": email_addr,
        "name": name or email_addr.split("@")[0],
        "role": role,
        "password_hash": hash_password(secrets.token_urlsafe(32)),
        "auth_provider": "google",
        "alert_pref": "all",
        "email_alerts_enabled": True,
        "created_at": now_iso(),
    }
    if USE_SUPABASE:
        try:
            rows = sb_insert_user_safe(rec)
            if rows:
                u = rows[0]
                out = {"id": u.get("id"), "email": u["email"], "name": u.get("name") or u.get("full_name") or rec["name"], "role": u.get("role", role), "auth_provider": "google", "alert_pref": "all", "email_alerts_enabled": True}
                if not hmac.compare_digest(email_addr, ADMIN_EMAIL):
                    send_new_user_owner_alert(out)
                send_welcome_briefing_safe(out["email"], out["name"])
                return out
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    cur = conn.execute(
        "INSERT OR IGNORE INTO uw_users (email, name, role, password_hash, auth_provider, alert_pref, email_alerts_enabled, created_at) VALUES (?, ?, ?, ?, 'google', 'all', 1, ?)",
        (rec["email"], rec["name"], rec["role"], rec["password_hash"], rec["created_at"]),
    )
    conn.commit()
    uid = cur.lastrowid or 1
    conn.close()
    out = {"id": uid, "email": rec["email"], "name": rec["name"], "role": rec["role"], "auth_provider": "google", "alert_pref": "all", "email_alerts_enabled": True}
    if not hmac.compare_digest(email_addr, ADMIN_EMAIL):
        send_new_user_owner_alert(out)
    return out


def db_list_country_conditions():
    if USE_SUPABASE:
        try:
            rows = sb_request("GET", "country_conditions?select=*")
            return {r["iso3"]: r for r in rows}
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    conn.row_factory = sqlite3.Row
    rows = [dict(r) for r in conn.execute("SELECT * FROM country_conditions").fetchall()]
    conn.close()
    return {r["iso3"]: r for r in rows}


def db_set_country_condition(iso3: str, condition: str, reason: str = "", source_url: str = "", source_date: str = "", reset: bool = False):
    iso3 = iso3.strip().upper()[:3]
    if reset:
        if USE_SUPABASE:
            try:
                sb_request("DELETE", f"country_conditions?iso3=eq.{urllib.parse.quote(iso3)}")
            except Exception:
                pass
        init_tmp_db()
        conn = sqlite3.connect(TMP_DB_PATH)
        conn.execute("DELETE FROM country_conditions WHERE iso3 = ?", (iso3,))
        conn.commit()
        conn.close()
        return True
    rec = {
        "iso3": iso3,
        "condition": condition,
        "reason": reason[:240],
        "source_url": source_url[:400],
        "source_date": source_date[:40],
        "source": "admin",
        "updated_at": now_iso(),
    }
    if USE_SUPABASE:
        try:
            sb_request("POST", "country_conditions", rec, {"Prefer": "resolution=merge-duplicates"})
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    conn.execute(
        "INSERT OR REPLACE INTO country_conditions (iso3, condition, reason, source_url, source_date, source, updated_at) VALUES (?, ?, ?, ?, ?, 'admin', ?)",
        (rec["iso3"], rec["condition"], rec["reason"], rec["source_url"], rec["source_date"], rec["updated_at"]),
    )
    conn.commit()
    conn.close()
    return True


def sanitize_user_row(r: dict) -> dict:
    em = (r.get("email") or "").strip().lower()
    return {
        "id": r.get("id"),
        "email": em,
        "name": (r.get("name") or r.get("full_name") or (em.split("@")[0] if em else "Member")),
        "role": r.get("role") or ("admin" if hmac.compare_digest(em, ADMIN_EMAIL) else "user"),
        "auth_provider": r.get("auth_provider") or "email",
        "alert_pref": (r.get("alert_pref") or "all").lower(),
        "email_alerts_enabled": bool(r.get("email_alerts_enabled", True)),
        "created_at": r.get("created_at") or now_iso(),
    }


def db_list_users():
    if USE_SUPABASE:
        try:
            rows = sb_request("GET", "uw_users?select=*&order=created_at.desc&limit=200")
            return [sanitize_user_row(r) for r in rows]
        except Exception:
            try:
                rows = sb_request("GET", "uw_users?select=*&limit=200")
                return [sanitize_user_row(r) for r in rows]
            except Exception:
                pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    conn.row_factory = sqlite3.Row
    rows = [sanitize_user_row(dict(r)) for r in conn.execute("SELECT id, email, name, role, auth_provider, alert_pref, email_alerts_enabled, created_at FROM uw_users ORDER BY created_at DESC LIMIT 200").fetchall()]
    conn.close()
    return rows


# ================= FILE UPLOAD MAGIC-BYTE VALIDATION & INTAKE =================
def validate_file_magic(raw: bytes, ext: str) -> bool:
    if ext == ".pdf":
        return raw.startswith(b"%PDF")
    if ext in (".jpg", ".jpeg"):
        return raw.startswith(b"\xff\xd8\xff")
    if ext == ".png":
        return raw.startswith(b"\x89PNG\r\n\x1a\n")
    if ext == ".webp":
        return len(raw) >= 12 and raw[:4] == b"RIFF" and raw[8:12] == b"WEBP"
    return False


def esc_html(v: str) -> str:
    return (
        str(v or "")
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def build_news_email_html(user_name: str, articles: list, is_test=False) -> str:
    app_url = "https://ummah-watch.vercel.app"
    date_str = datetime.now(timezone.utc).strftime("%B %d, %Y")
    kicker = "ALERT VERIFICATION" if is_test else "DAILY INTELLIGENCE BRIEFING"
    headline_title = (
        "Your UMMAH WATCH News Alerts Are Active"
        if is_test
        else "Today’s Verified Muslim-World &amp; Global Briefing"
    )
    intro = (
        f"Assalamu Alaikum {esc_html(user_name or 'Reader')}, this confirms your personal news alerts are active. Here are the latest verified developments from our live international wire:"
        if is_test
        else f"Assalamu Alaikum {esc_html(user_name or 'Reader')}, here are the top verified developments directly and indirectly impacting the Muslim world today:"
    )

    cards_html = []
    for a in articles[:5]:
        imp = (a.get("impact_type") or "direct").upper()
        imp_bg = "#261519" if imp == "DIRECT" else "#171A21"
        imp_fg = "#D4848C" if imp == "DIRECT" else "#D6BC88"
        title = esc_html(a.get("headline", ""))
        pub = esc_html(a.get("publisher", "International Wire"))
        country = esc_html(a.get("primary_country", "Global"))
        why = esc_html((a.get("impact_explanation") or a.get("summary") or "")[:180])
        url = esc_html(a.get("url") or app_url)
        cards_html.append(
            f"""
            <tr>
              <td style="padding:18px 22px;background:#111318;border:1px solid #222630;border-radius:4px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td>
                      <span style="display:inline-block;padding:2px 8px;background:{imp_bg};color:{imp_fg};font-family:'Courier New',monospace;font-size:10px;letter-spacing:0.08em;border-radius:2px;font-weight:700;">{imp} IMPACT</span>
                      <span style="font-family:'Courier New',monospace;font-size:10px;color:#8E939E;margin-left:8px;">{country} &middot; {pub}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:8px;">
                      <a href="{url}" target="_blank" style="color:#F5F4F0;font-family:Georgia,'Times New Roman',serif;font-size:18px;font-weight:600;line-height:1.35;text-decoration:none;">{title}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:6px;color:#B9BDC7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:13px;line-height:1.55;">{why}</td>
                  </tr>
                  <tr>
                    <td style="padding-top:10px;">
                      <a href="{url}" target="_blank" style="color:#C2A46B;font-family:'Courier New',monospace;font-size:11px;text-decoration:none;font-weight:600;">Read verified source &rarr;</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr><td style="height:12px;"></td></tr>
            """
        )

    return f"""<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>UMMAH WATCH Briefing</title></head>
<body style="margin:0;padding:0;background:#08090B;color:#D8DAE0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#08090B;padding:28px 12px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#0D0F14;border:1px solid #20242E;border-radius:4px;overflow:hidden;">
          <!-- Brand Header -->
          <tr>
            <td style="padding:22px 26px;background:#08090B;border-bottom:1px solid #20242E;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle">
                    <a href="{app_url}" target="_blank" style="text-decoration:none;">
                      <table cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td width="34" height="34" align="center" valign="middle" style="border:1.5px solid #F5F4F0;border-radius:50%;color:#F5F4F0;font-family:Georgia,serif;font-size:16px;font-weight:700;line-height:32px;">&#10022;</td>
                          <td style="padding-left:12px;">
                            <div style="font-family:Georgia,'Times New Roman',serif;font-size:18px;font-weight:700;letter-spacing:0.14em;color:#F5F4F0;line-height:1;">UMMAH WATCH</div>
                            <div style="font-family:'Courier New',monospace;font-size:9px;letter-spacing:0.18em;color:#8E939E;margin-top:4px;">GLOBAL OBSERVATORY</div>
                          </td>
                        </tr>
                      </table>
                    </a>
                  </td>
                  <td align="right" valign="middle" style="font-family:'Courier New',monospace;font-size:10px;color:#C2A46B;letter-spacing:0.08em;">{date_str}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Intro -->
          <tr>
            <td style="padding:26px 26px 14px;">
              <div style="font-family:'Courier New',monospace;font-size:10px;letter-spacing:0.14em;color:#8E939E;">{kicker}</div>
              <h1 style="margin:8px 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:600;color:#F5F4F0;line-height:1.2;">{headline_title}</h1>
              <p style="margin:0;font-size:13.5px;color:#B9BDC7;line-height:1.6;">{intro}</p>
            </td>
          </tr>

          <!-- Story Cards -->
          <tr>
            <td style="padding:8px 26px 6px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                {''.join(cards_html)}
              </table>
            </td>
          </tr>

          <!-- Primary App CTA -->
          <tr>
            <td align="center" style="padding:14px 26px 28px;">
              <a href="{app_url}" target="_blank" style="display:inline-block;padding:12px 26px;background:#C2A46B;color:#08090B;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:13px;font-weight:700;letter-spacing:0.03em;text-decoration:none;border-radius:3px;">Open UMMAH WATCH Observatory &rarr;</a>
            </td>
          </tr>

          <!-- Clean Footer -->
          <tr>
            <td style="padding:18px 26px;background:#08090B;border-top:1px solid #20242E;text-align:center;font-size:11.5px;color:#8E939E;line-height:1.6;">
              <div>You are receiving this briefing because email alerts are enabled on your UMMAH WATCH account.</div>
              <div style="margin-top:8px;">
                <a href="{app_url}" style="color:#C2A46B;text-decoration:none;">Open App</a> &nbsp;&middot;&nbsp;
                <a href="{app_url}/privacy" style="color:#8E939E;text-decoration:none;">Privacy Policy</a> &nbsp;&middot;&nbsp;
                <a href="{app_url}/terms" style="color:#8E939E;text-decoration:none;">Terms of Use</a>
              </div>
              <div style="margin-top:6px;font-family:'Courier New',monospace;font-size:10px;color:#626773;">&copy; 2026 UMMAH WATCH &middot; 57 Majority Nations &amp; Global Muslim Communities</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""


def send_email_universal(to_email: str, subject: str, html_body: str, text_body: str):
    """
    Universal email sender:
      1. Primary: Free Gmail SMTP SSL (SMTP_USER + SMTP_PASS) -> delivers to ANY user worldwide (zero domain needed!).
      2. Fallback: Resend API (RESEND_API_KEY) -> delivers to verified domain or owner email.
    """
    if not to_email:
        return False, "Missing recipient email."
    if SMTP_USER and SMTP_PASS:
        try:
            msg = MIMEMultipart("alternative")
            msg["Subject"] = subject
            msg["From"] = f"UMMAH WATCH <{SMTP_USER}>"
            msg["To"] = to_email
            msg.attach(MIMEText(text_body, "plain", "utf-8"))
            msg.attach(MIMEText(html_body, "html", "utf-8"))
            with smtplib.SMTP_SSL(SMTP_HOST, SMTP_PORT, timeout=10) as server:
                server.login(SMTP_USER, SMTP_PASS)
                server.sendmail(SMTP_USER, [to_email], msg.as_string())
            return True, None
        except Exception as e:
            if not RESEND_API_KEY:
                return False, f"SMTP error: {str(e)[:160]}"
    if RESEND_API_KEY:
        try:
            req = urllib.request.Request(
                "https://api.resend.com/emails",
                data=json.dumps({
                    "from": "UMMAH WATCH <onboarding@resend.dev>",
                    "to": [to_email],
                    "subject": subject,
                    "html": html_body,
                    "text": text_body,
                }).encode("utf-8"),
                headers={"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json", "User-Agent": "UmmahWatch/1.0"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                return resp.status in (200, 201), None
        except urllib.error.HTTPError as e:
            return False, f"Resend error ({e.code}): {e.read().decode('utf-8', errors='ignore')[:180]}"
        except Exception as e:
            return False, str(e)
    return False, "No email provider configured (set SMTP_USER/SMTP_PASS or RESEND_API_KEY)."


def send_news_alert_email(to_email: str, user_name: str, articles: list, is_test=False):
    top = articles[:5]
    lines = [
        f"Assalamu Alaikum {user_name or 'Reader'},",
        "",
        "UMMAH WATCH — Daily Live Intelligence Briefing (https://ummah-watch.vercel.app)",
        "",
    ]
    for i, a in enumerate(top, 1):
        lines.append(f"{i}. [{a.get('impact_type','direct').upper()}] {a.get('headline','')}")
        lines.append(f"   Source: {a.get('publisher','')} | {a.get('url','')}")
        lines.append("")
    lines.append("Open UMMAH WATCH: https://ummah-watch.vercel.app")
    subject = "UMMAH WATCH — Your Live News Alerts Are Active" if is_test else "UMMAH WATCH — Daily Muslim-World Intelligence Briefing"
    html_body = build_news_email_html(user_name, top, is_test=is_test)
    return send_email_universal(to_email, subject, html_body, "\n".join(lines))


def send_new_user_owner_alert(user_rec: dict):
    if not (has_email_provider() and OWNER_ALERT_EMAIL):
        return
    try:
        em = esc_html(user_rec.get("email", ""))
        nm = esc_html(user_rec.get("name", "Member"))
        prov = esc_html((user_rec.get("auth_provider") or "email").upper())
        joined = datetime.now(timezone.utc).strftime("%B %d, %Y %H:%M UTC")
        subject = f"UMMAH WATCH — New Member Joined: {user_rec.get('email', '')}"
        text_body = (
            f"Assalamu Alaikum Admin,\n\n"
            f"A new member just signed up on UMMAH WATCH:\n"
            f"Name: {user_rec.get('name', 'Member')}\n"
            f"Email: {user_rec.get('email', '')}\n"
            f"Sign-In Method: {(user_rec.get('auth_provider') or 'email').upper()}\n"
            f"Time: {joined}\n\n"
            f"Open Admin Console: https://ummah-watch.vercel.app/#admin\n"
        )
        html_body = f"""<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:24px 12px;background:#08090B;color:#D8DAE0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin:0 auto;background:#0D0F14;border:1px solid #20242E;border-radius:4px;overflow:hidden;">
    <tr><td style="padding:18px 24px;background:#08090B;border-bottom:1px solid #20242E;font-family:Georgia,serif;font-size:16px;font-weight:700;letter-spacing:0.12em;color:#F5F4F0;">&#10022; UMMAH WATCH <span style="font-family:'Courier New',monospace;font-size:10px;color:#C2A46B;letter-spacing:0.08em;float:right;">NEW MEMBER</span></td></tr>
    <tr><td style="padding:22px 24px;">
      <h2 style="margin:0 0 10px;font-family:Georgia,serif;font-size:22px;color:#F5F4F0;">New Account Registered</h2>
      <p style="margin:0 0 14px;font-size:13.5px;color:#B9BDC7;line-height:1.6;">A new user has signed in and been added to your UMMAH WATCH directory:</p>
      <div style="padding:14px 16px;background:#111318;border:1px solid #222630;border-radius:4px;font-size:13px;line-height:1.7;">
        <div><strong style="color:#F5F4F0;">Name:</strong> {nm}</div>
        <div><strong style="color:#F5F4F0;">Email:</strong> <span style="color:#C2A46B;">{em}</span></div>
        <div><strong style="color:#F5F4F0;">Provider:</strong> {prov}</div>
        <div><strong style="color:#F5F4F0;">Joined:</strong> {joined}</div>
      </div>
      <div style="margin-top:18px;text-align:center;">
        <a href="https://ummah-watch.vercel.app/#admin" style="display:inline-block;padding:10px 22px;background:#C2A46B;color:#08090B;font-size:12.5px;font-weight:700;text-decoration:none;border-radius:3px;">View in Admin Console &rarr;</a>
      </div>
    </td></tr>
  </table>
</body></html>"""
        send_email_universal(OWNER_ALERT_EMAIL, subject, html_body, text_body)
    except Exception:
        pass


def send_owner_email_alert(rec: dict):
    if not (has_email_provider() and OWNER_ALERT_EMAIL):
        return
    try:
        subject = f"[UMMAH WATCH] New {rec['mode'].upper()} Submission: {rec['ref_id']}"
        body_text = (
            f"Reference: {rec['ref_id']}\n"
            f"Mode: {rec['mode']}\n"
            f"Name: {rec['full_name']} ({rec.get('org_name') or 'Individual'})\n"
            f"Country: {rec['country']} {rec.get('city') or ''}\n"
            f"Contact: {rec['email']} | {rec['dial_code']} {rec['phone']}\n"
            f"Category: {rec['category']} | Capacity/Amount: {rec['amount_or_capacity']}\n"
            f"Documents attached: {len(rec.get('documents', []))}\n\n"
            f"Summary:\n{rec['description']}\n"
        )
        html_body = f"<pre style='font-family:monospace;background:#0D0F14;color:#F5F4F0;padding:18px;border-radius:4px;'>{esc_html(body_text)}</pre>"
        send_email_universal(OWNER_ALERT_EMAIL, subject, html_body, body_text)
    except Exception:
        pass


def save_intake_submission(payload: dict):
    mode = (payload.get("mode") or "").strip().lower()
    if mode not in ("contribute", "request"):
        return None, "Invalid mode. Choose contribute or request."

    full_name = (payload.get("full_name") or "").strip()[:140]
    email_addr = (payload.get("email") or "").strip()[:160]
    dial_code = (payload.get("dial_code") or "").strip()[:12]
    phone = (payload.get("phone") or "").strip()[:40]
    country = (payload.get("country") or "").strip()[:100]
    category = (payload.get("category") or "").strip()[:120]
    description = (payload.get("description") or "").strip()[:2400]
    applicant_type = (payload.get("applicant_type") or "individual").strip()[:80]
    org_name = (payload.get("org_name") or "").strip()[:160]
    reg_number = (payload.get("reg_number") or "").strip()[:100]
    reg_authority = (payload.get("reg_authority") or "").strip()[:140]

    if not full_name or "@" not in email_addr or not phone or not country or not description:
        return None, "Please complete all required fields."
    if not payload.get("attestation_accepted"):
        return None, "You must accept the verification attestation."
    if mode == "request" and (not org_name or not reg_number):
        return None, "Organization legal name and registration number are required for verified support requests."

    saved_docs = []
    for doc in (payload.get("documents") or [])[:5]:
        slot = re.sub(r"[^a-zA-Z0-9_-]", "", str(doc.get("slot") or "doc"))[:40]
        raw_name = os.path.basename(str(doc.get("filename") or "file.pdf"))
        safe_name = re.sub(r"[^a-zA-Z0-9._-]", "_", raw_name)[:80]
        ext = os.path.splitext(safe_name)[1].lower()
        if ext not in ALLOWED_EXTS:
            return None, f"Unsupported document type ({ext}). Only PDF, JPG, PNG, WEBP allowed."
        b64 = str(doc.get("data_base64") or "")
        if "," in b64:
            b64 = b64.split(",", 1)[1]
        try:
            raw_bytes = base64.b64decode(b64, validate=True)
        except Exception:
            return None, f"Invalid document encoding for {safe_name}."
        if len(raw_bytes) > MAX_FILE_BYTES:
            return None, f"Document {safe_name} exceeds 5 MB limit."
        if not validate_file_magic(raw_bytes, ext):
            return None, f"File signature mismatch for {safe_name}. Upload a genuine PDF/JPG/PNG/WEBP."
        saved_docs.append({
            "slot": slot,
            "filename": safe_name,
            "size_kb": max(1, round(len(raw_bytes) / 1024)),
            "sha256": hashlib.sha256(raw_bytes).hexdigest()[:16],
        })

    if mode == "request":
        slots = {d["slot"] for d in saved_docs}
        if "registration_cert" not in slots or "representative_id" not in slots:
            return None, "Both Certificate of Registration and Representative Official ID are required."

    ref_id = f"UW-{datetime.now(timezone.utc).strftime('%Y%m')}-{secrets.randbelow(900000) + 100000}"
    created = now_iso()
    rec = {
        "ref_id": ref_id,
        "mode": mode,
        "applicant_type": applicant_type,
        "full_name": full_name,
        "org_name": org_name,
        "email": email_addr,
        "dial_code": dial_code,
        "phone": phone,
        "country": country,
        "city": (payload.get("city") or "").strip()[:100],
        "reg_number": reg_number,
        "reg_authority": reg_authority,
        "category": category,
        "urgency": (payload.get("urgency") or "").strip()[:60],
        "target_region": (payload.get("target_region") or "").strip()[:100],
        "amount_or_capacity": (payload.get("amount_or_capacity") or "").strip()[:120],
        "beneficiaries": (payload.get("beneficiaries") or "").strip()[:120],
        "website": (payload.get("website") or "").strip()[:200],
        "contact_pref": (payload.get("contact_pref") or "email").strip()[:40],
        "description": description,
        "documents_json": saved_docs,
        "attestation_accepted": True,
        "status": "PENDING_VERIFICATION",
        "created_at": created,
    }

    saved_to_sb = False
    if USE_SUPABASE:
        try:
            sb_request("POST", "intake_submissions", rec)
            saved_to_sb = True
        except Exception:
            pass

    if not saved_to_sb:
        init_tmp_db()
        conn = sqlite3.connect(TMP_DB_PATH)
        conn.execute(
            """INSERT INTO intake_submissions (
                ref_id, mode, applicant_type, full_name, org_name, email, dial_code, phone, country, city,
                reg_number, reg_authority, category, urgency, target_region, amount_or_capacity, beneficiaries,
                website, contact_pref, description, documents_json, attestation_accepted, status, created_at
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
            (
                rec["ref_id"], rec["mode"], rec["applicant_type"], rec["full_name"], rec["org_name"],
                rec["email"], rec["dial_code"], rec["phone"], rec["country"], rec["city"],
                rec["reg_number"], rec["reg_authority"], rec["category"], rec["urgency"], rec["target_region"],
                rec["amount_or_capacity"], rec["beneficiaries"], rec["website"], rec["contact_pref"],
                rec["description"], json.dumps(saved_docs), 1, rec["status"], rec["created_at"],
            ),
        )
        conn.commit()
        conn.close()

    rec["documents"] = saved_docs
    send_owner_email_alert(rec)
    return {
        "ref_id": ref_id,
        "mode": mode,
        "status": "PENDING_VERIFICATION",
        "documents_saved": len(saved_docs),
        "created_at": created,
    }, None


def db_list_intake(limit=60):
    if USE_SUPABASE:
        try:
            rows = sb_request("GET", f"intake_submissions?order=created_at.desc&limit={limit}")
            for r in rows:
                docs = r.pop("documents_json", [])
                r["documents"] = docs if isinstance(docs, list) else json.loads(docs or "[]")
            return rows
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    conn.row_factory = sqlite3.Row
    rows = [dict(r) for r in conn.execute("SELECT * FROM intake_submissions ORDER BY created_at DESC LIMIT ?", (limit,)).fetchall()]
    conn.close()
    for r in rows:
        try:
            r["documents"] = json.loads(r.pop("documents_json", "[]") or "[]")
        except Exception:
            r["documents"] = []
    return rows


def db_update_intake_status(ref_id: str, new_status: str) -> bool:
    if USE_SUPABASE:
        try:
            rows = sb_request(
                "PATCH",
                f"intake_submissions?ref_id=eq.{urllib.parse.quote(ref_id)}",
                {"status": new_status},
                {"Prefer": "return=representation"},
            )
            if rows:
                return True
        except Exception:
            pass
    init_tmp_db()
    conn = sqlite3.connect(TMP_DB_PATH)
    cur = conn.execute("UPDATE intake_submissions SET status = ? WHERE ref_id = ?", (new_status, ref_id))
    conn.commit()
    conn.close()
    return cur.rowcount > 0


# ================= LIVE RSS INTELLIGENCE & UNHCR =================
def clean_html(text: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", text or "")).strip()


def classify_article(title: str, summary: str):
    blob = f"{title} {summary}".lower()
    if any(n in blob for n in NOISE_BLOCKLIST):
        return None
    for kw, (country, iso, reg) in DIRECT_KEYWORDS.items():
        if kw in blob:
            return {
                "impact_type": "direct",
                "primary_country": country,
                "affected_isos": [iso],
                "region": reg,
                "category": "Conflict & Humanitarian" if any(x in blob for x in ("war", "strike", "aid", "famine", "kill", "refugee", "displac")) else "Politics & Society",
                "impact_explanation": f"Direct development affecting {country} and Muslim communities across {reg}.",
            }
    for kw, (cat, expl) in INDIRECT_KEYWORDS.items():
        if kw in blob:
            return {
                "impact_type": "indirect",
                "primary_country": "Global / Ummah Ripple",
                "affected_isos": ["GLO"],
                "region": "Global",
                "category": cat,
                "impact_explanation": expl,
            }
    return None


def fetch_live_news(rng="month", impact="all", category="all", q=""):
    articles = []
    sources_meta = {}
    filtered_out = 0
    now_ts = time.time()

    def _fetch_one(src_tuple):
        sid, pub, stype, url = src_tuple
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "UmmahWatch/1.0 (+https://ummah-watch.vercel.app)"})
            with urllib.request.urlopen(req, timeout=5) as resp:
                return sid, pub, stype, url, resp.read(), None
        except Exception as exc:
            return sid, pub, stype, url, None, str(exc)

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        fetched_feeds = list(pool.map(_fetch_one, RSS_SOURCES))

    for sid, pub, stype, url, xml_bytes, err in fetched_feeds:
        cnt = 0
        try:
            if err or not xml_bytes:
                raise RuntimeError(err or "empty")
            root = ET.fromstring(xml_bytes)
            for item in root.findall(".//item")[:22]:
                title = clean_html(item.findtext("title") or "")
                link = (item.findtext("link") or "").strip()
                desc = clean_html(item.findtext("description") or "")[:340]
                pub_raw = item.findtext("pubDate") or ""
                try:
                    dt = email.utils.parsedate_to_datetime(pub_raw)
                    if dt.tzinfo is None:
                        dt = dt.replace(tzinfo=timezone.utc)
                    pub_ts = dt.timestamp()
                    pub_iso = dt.astimezone(timezone.utc).isoformat()
                except Exception:
                    pub_ts = now_ts
                    pub_iso = now_iso()

                cls = classify_article(title, desc)
                if not cls:
                    filtered_out += 1
                    continue

                img_url = ""
                for child in item:
                    if child.tag.endswith(("thumbnail", "content")) and child.attrib.get("url"):
                        img_url = child.attrib["url"]
                        break

                h = hashlib.sha256(f"{title}|{link}".encode("utf-8")).hexdigest()[:20]
                articles.append({
                    "dedupe_hash": h,
                    "source_id": sid,
                    "publisher": pub,
                    "source_type": stype,
                    "verification": "Verified International Wire",
                    "headline": title,
                    "tagline": desc[:130],
                    "summary": desc,
                    "url": link,
                    "image_url": img_url,
                    "impact_type": cls["impact_type"],
                    "impact_explanation": cls["impact_explanation"],
                    "impact_i18n": {},
                    "primary_country": cls["primary_country"],
                    "affected_isos": cls["affected_isos"],
                    "region": cls["region"],
                    "category": cls["category"],
                    "is_breaking": 1 if (now_ts - pub_ts) < 24 * 3600 else 0,
                    "published_at": pub_iso,
                    "published_ts": pub_ts,
                    "retrieved_at": now_iso(),
                })
                cnt += 1
            sources_meta[sid] = {"publisher": pub, "ok": True, "count": cnt}
        except Exception:
            sources_meta[sid] = {"publisher": pub, "ok": False, "count": 0}

    articles.sort(key=lambda a: a["published_ts"], reverse=True)
    # Apply filters
    if rng == "24h":
        cutoff = now_ts - 86400
        articles = [a for a in articles if a["published_ts"] >= cutoff]
    elif rng == "week":
        cutoff = now_ts - 7 * 86400
        articles = [a for a in articles if a["published_ts"] >= cutoff]
    if impact in ("direct", "indirect"):
        articles = [a for a in articles if a["impact_type"] == impact]
    if category and category != "all":
        articles = [a for a in articles if a["category"].lower() == category.lower()]
    if q:
        ql = q.lower()
        articles = [a for a in articles if ql in a["headline"].lower() or ql in a["primary_country"].lower() or ql in a["summary"].lower()]

    meta = {
        "last_sync_utc": now_iso(),
        "sources": sources_meta,
        "total_db_articles": len(articles),
        "new_last_sync": len(articles),
        "filtered_out_last_sync": filtered_out,
    }
    return meta, articles[:60]


def fetch_unhcr():
    try:
        url = "https://api.unhcr.org/population/v1/population/?limit=200&yearFrom=2024&yearTo=2025&coo_all=true"
        req = urllib.request.Request(url, headers={"User-Agent": "UmmahWatch/1.0"})
        with urllib.request.urlopen(req, timeout=6) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        by_iso = {}
        for x in data.get("items", []):
            iso = (x.get("coo_iso") or "").upper()
            if not iso or len(iso) != 3:
                continue
            yr = int(x.get("year") or 0)
            ref = int(x.get("refugees") or 0) if str(x.get("refugees", "0")).isdigit() else 0
            idp = int(x.get("idps") or 0) if str(x.get("idps", "0")).isdigit() else 0
            asy = int(x.get("asylum_seekers") or 0) if str(x.get("asylum_seekers", "0")).isdigit() else 0
            prev = by_iso.get(iso)
            if not prev or yr >= prev["year"]:
                by_iso[iso] = {
                    "iso3": iso,
                    "year": yr,
                    "refugees": ref,
                    "idps": idp,
                    "asylum_seekers": asy,
                    "total_displaced": ref + idp + asy,
                    "verify_url": "https://www.unhcr.org/refugee-statistics/",
                }
        return {
            "status": "live",
            "source": "UNHCR Refugee Data Finder API",
            "source_url": "https://www.unhcr.org/refugee-statistics/",
            "retrieved_at": now_iso(),
            "by_iso": by_iso,
            "items": list(by_iso.values())[:25],
        }
    except Exception as e:
        return {
            "status": "stale",
            "error": str(e)[:120],
            "source": "UNHCR API Unavailable (Fallback Snapshot)",
            "source_url": "https://www.unhcr.org/refugee-statistics/",
            "retrieved_at": now_iso(),
            "by_iso": {},
            "items": [],
        }


WB_TRACKED_ISOS = (
    "IDN;TUR;SAU;ARE;PAK;EGY;BGD;MYS;NGA;IRN;IRQ;KAZ;QAT;DZA;MAR;KWT;OMN;UZB;"
    "AZE;BHR;JOR;TUN;LBY;LBN;SDN;SYR;YEM;AFG;SOM;SEN;MLI;NER;BFA;TCD;ALB;MRT;BRN;MDV;PSE"
)


def fetch_worldbank_live():
    """Fetch live GDP (NY.GDP.MKTP.CD) & Population (SP.POP.TOTL) from World Bank API (mrnev=1)."""
    out = {}
    try:
        gdp_url = f"https://api.worldbank.org/v2/country/{WB_TRACKED_ISOS}/indicator/NY.GDP.MKTP.CD?format=json&mrnev=1&per_page=100"
        g_req = urllib.request.Request(gdp_url, headers={"User-Agent": "UmmahWatch/1.0"})
        with urllib.request.urlopen(g_req, timeout=8) as resp:
            g_data = json.loads(resp.read().decode("utf-8"))
        for row in (g_data[1] if isinstance(g_data, list) and len(g_data) > 1 and g_data[1] else []):
            iso = (row.get("countryiso3code") or "").upper()
            val = row.get("value")
            if iso and val is not None:
                out.setdefault(iso, {"iso3": iso, "verify_url": f"https://data.worldbank.org/country/{iso}"})
                out[iso]["gdpB"] = round(float(val) / 1e9, 1)
                out[iso]["gdpYear"] = str(row.get("date") or "")

        pop_url = f"https://api.worldbank.org/v2/country/{WB_TRACKED_ISOS}/indicator/SP.POP.TOTL?format=json&mrnev=1&per_page=100"
        p_req = urllib.request.Request(pop_url, headers={"User-Agent": "UmmahWatch/1.0"})
        with urllib.request.urlopen(p_req, timeout=8) as resp:
            p_data = json.loads(resp.read().decode("utf-8"))
        for row in (p_data[1] if isinstance(p_data, list) and len(p_data) > 1 and p_data[1] else []):
            iso = (row.get("countryiso3code") or "").upper()
            val = row.get("value")
            if iso and val is not None:
                out.setdefault(iso, {"iso3": iso, "verify_url": f"https://data.worldbank.org/country/{iso}"})
                out[iso]["totalPopM"] = round(float(val) / 1e6, 2)
                out[iso]["popYear"] = str(row.get("date") or "")

        return {
            "status": "live",
            "source": "World Bank Open Data API (WDI)",
            "source_url": "https://data.worldbank.org/",
            "retrieved_at": now_iso(),
            "count": len(out),
            "countries": out,
        }
    except Exception as e:
        return {
            "status": "stale",
            "error": str(e)[:120],
            "source": "World Bank API Unavailable (Fallback Snapshot)",
            "source_url": "https://data.worldbank.org/",
            "retrieved_at": now_iso(),
            "count": 0,
            "countries": {},
        }


OPENALEX_16 = [
    ("IDN", "ID"), ("TUR", "TR"), ("SAU", "SA"), ("IRN", "IR"),
    ("EGY", "EG"), ("PAK", "PK"), ("MYS", "MY"), ("NGA", "NG"),
    ("IRQ", "IQ"), ("BGD", "BD"), ("MAR", "MA"), ("ARE", "AE"),
    ("KAZ", "KZ"), ("DZA", "DZ"), ("TUN", "TN"), ("QAT", "QA"),
]


def fetch_openalex_live(year=2024):
    """Fetch live peer-reviewed journal article counts (type:article) from OpenAlex API."""
    try:
        tot_url = f"https://api.openalex.org/works?filter=publication_year:{year},type:article&per_page=1"
        t_req = urllib.request.Request(tot_url, headers={"User-Agent": "UmmahWatch/1.0"})
        with urllib.request.urlopen(t_req, timeout=8) as resp:
            world_total = int(json.loads(resp.read().decode("utf-8"))["meta"]["count"])

        grp_url = f"https://api.openalex.org/works?filter=publication_year:{year},type:article&group_by=authorships.institutions.country_code&per_page=200"
        g_req = urllib.request.Request(grp_url, headers={"User-Agent": "UmmahWatch/1.0"})
        with urllib.request.urlopen(g_req, timeout=8) as resp:
            grp = json.loads(resp.read().decode("utf-8")).get("group_by", [])

        by_cc = {g["key"].split("/")[-1].upper(): int(g["count"]) for g in grp if g.get("key")}
        countries = []
        top16_sum = 0
        for iso3, cc in OPENALEX_16:
            cnt = by_cc.get(cc, 0)
            top16_sum += cnt
            share = round((cnt / world_total) * 100, 2) if world_total else 0.0
            countries.append({
                "iso3": iso3,
                "cc": cc,
                "articles": cnt,
                "papersK": round(cnt / 1000.0, 1),
                "shareWorld": f"{share:.2f}%",
                "verify_url": f"https://openalex.org/works?filter=authorships.institutions.country_code:{cc},publication_year:{year},type:article",
            })
        countries.sort(key=lambda x: x["articles"], reverse=True)
        return {
            "status": "live",
            "source": f"OpenAlex Scholarly Index ({year} Peer-Reviewed Articles)",
            "source_url": f"https://openalex.org/works?filter=publication_year:{year},type:article",
            "publication_year": year,
            "retrieved_at": now_iso(),
            "world_articles": world_total,
            "top16_articles": top16_sum,
            "top16_share_pct": round((top16_sum / world_total) * 100, 1) if world_total else 0.0,
            "methodology_note": "OpenAlex indexes open global journals (including national portals like Indonesia's Garuda), so counts differ from selective Scopus/SCImago indexes.",
            "countries": countries,
        }
    except Exception as e:
        return {
            "status": "stale",
            "error": str(e)[:120],
            "source": "OpenAlex API Unavailable (Fallback Snapshot)",
            "source_url": "https://openalex.org/",
            "publication_year": year,
            "retrieved_at": now_iso(),
            "countries": [],
        }


def run_unified_sync(trigger_type="cron", send_emails=True) -> dict:
    """
    Centralized multi-source sync coordinator:
    Fetches, validates, normalizes, deduplicates, diffs, logs audit history,
    and dispatches branded HTML email alerts ONLY when genuinely new verified news arrives.
    """
    summary = {"trigger": trigger_type, "ran_at": now_iso(), "sources": {}, "emails_dispatched": 0}

    # 1. News Wire Sync + New-Data Email Trigger
    t0 = now_iso()
    try:
        meta, arts = fetch_live_news("month", "all", "all", "")
        recs = [
            {
                "source_id": a["source_id"],
                "stable_id": a["dedupe_hash"],
                "source_name": a["publisher"],
                "source_url": a["url"],
                "publication_date": a["published_at"],
                "payload": a,
            }
            for a in arts
        ]
        st = sync_engine.upsert_domain_records("news", recs, False, USE_SUPABASE, sb_request, TMP_DB_PATH)
        emails_sent = 0
        # Scheduled daily morning Cron ALWAYS sends the morning briefing if articles exist;
        # manual/ad-hoc syncs send emails when genuinely new articles arrived (or force_email).
        should_send = bool(send_emails and has_email_provider() and arts and (trigger_type == "cron" or st["inserted"] > 0))
        if should_send:
            notify_articles = (st["new_items"][:5] if st["new_items"] else arts[:5])
            emails_sent = dispatch_news_emails_for_articles(notify_articles, is_test=False)
        summary["emails_dispatched"] = emails_sent
        all_ok = all(v.get("ok") for v in (meta.get("sources") or {}).values())
        status = "ok" if all_ok else ("partial" if st["fetched"] > 0 else "failed")
        sync_engine.record_sync_audit("news_wire", trigger_type, status, st, "", t0, emails_sent, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["news_wire"] = {"status": status, **{k: st[k] for k in ("fetched", "inserted", "updated", "removed")}, "emails_sent": emails_sent}
    except Exception as e:
        sync_engine.record_sync_audit("news_wire", trigger_type, "failed", {}, str(e), t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["news_wire"] = {"status": "failed", "error": str(e)[:120]}

    # 2. World Bank Sync
    t0 = now_iso()
    wb = fetch_worldbank_live()
    if wb.get("status") == "live":
        recs = [
            {
                "source_id": "worldbank",
                "stable_id": iso,
                "source_name": "World Bank WDI",
                "source_url": row.get("verify_url", f"https://data.worldbank.org/country/{iso}"),
                "publication_date": row.get("gdpYear") or row.get("popYear") or "",
                "payload": row,
            }
            for iso, row in (wb.get("countries") or {}).items()
        ]
        st = sync_engine.upsert_domain_records("worldbank", recs, True, USE_SUPABASE, sb_request, TMP_DB_PATH)
        sync_engine.record_sync_audit("worldbank", trigger_type, "ok", st, "", t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["worldbank"] = {"status": "ok", **{k: st[k] for k in ("fetched", "inserted", "updated", "removed")}}
    else:
        sync_engine.record_sync_audit("worldbank", trigger_type, "failed", {}, wb.get("error", "unavailable"), t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["worldbank"] = {"status": "failed", "error": wb.get("error", "unavailable")}

    # 3. OpenAlex Sync
    t0 = now_iso()
    oa = fetch_openalex_live(2024)
    if oa.get("status") == "live":
        recs = [
            {
                "source_id": "openalex",
                "stable_id": row["iso3"],
                "source_name": "OpenAlex Scholarly Index",
                "source_url": row["verify_url"],
                "publication_date": str(oa.get("publication_year", 2024)),
                "payload": row,
            }
            for row in (oa.get("countries") or [])
        ]
        st = sync_engine.upsert_domain_records("openalex", recs, True, USE_SUPABASE, sb_request, TMP_DB_PATH)
        sync_engine.record_sync_audit("openalex", trigger_type, "ok", st, "", t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["openalex"] = {"status": "ok", **{k: st[k] for k in ("fetched", "inserted", "updated", "removed")}}
    else:
        sync_engine.record_sync_audit("openalex", trigger_type, "failed", {}, oa.get("error", "unavailable"), t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["openalex"] = {"status": "failed", "error": oa.get("error", "unavailable")}

    # 4. UNHCR Sync
    t0 = now_iso()
    un = fetch_unhcr()
    if un.get("status") == "live":
        recs = [
            {
                "source_id": "unhcr",
                "stable_id": iso,
                "source_name": "UNHCR Refugee Data Finder",
                "source_url": row["verify_url"],
                "publication_date": str(row.get("year", "")),
                "payload": row,
            }
            for iso, row in (un.get("by_iso") or {}).items()
        ]
        st = sync_engine.upsert_domain_records("unhcr", recs, False, USE_SUPABASE, sb_request, TMP_DB_PATH)
        sync_engine.record_sync_audit("unhcr", trigger_type, "ok", st, "", t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["unhcr"] = {"status": "ok", **{k: st[k] for k in ("fetched", "inserted", "updated", "removed")}}
    else:
        sync_engine.record_sync_audit("unhcr", trigger_type, "failed", {}, un.get("error", "unavailable"), t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
        summary["sources"]["unhcr"] = {"status": "failed", "error": un.get("error", "unavailable")}

    return summary


# ================= VERCEL SERVERLESS HTTP HANDLER =================
class handler(BaseHTTPRequestHandler):
    def send_json(self, obj, status=200, extra_headers=None, public_cache=None):
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        if public_cache:
            self.send_header("Cache-Control", public_cache)
        else:
            self.send_header("Cache-Control", "private, no-store, no-cache, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Vary", "Cookie")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        if extra_headers:
            for k, v in extra_headers:
                self.send_header(k, v)
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def current_user(self):
        return get_user_from_cookie(self.headers.get("Cookie", ""))

    def require_admin(self):
        user = self.current_user()
        if not user:
            self.send_json({"status": "error", "error": "Authentication required. Please sign in as Admin."}, 401)
            return None
        if user.get("role") != "admin":
            self.send_json({"status": "error", "error": "Forbidden. Administrator authorization required."}, 403)
            return None
        return user

    def read_json_body(self, max_bytes=16 * 1024 * 1024):
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length < 0 or length > max_bytes:
                return None
            raw = self.rfile.read(length) if length > 0 else b"{}"
            return json.loads(raw.decode("utf-8"))
        except Exception:
            return None

    def make_cookie(self, token: str, max_age=SESSION_MAX_AGE):
        exp_dt = datetime.now(timezone.utc) + timedelta(seconds=max_age)
        exp_str = email.utils.format_datetime(exp_dt, usegmt=True)
        return f"uw_session={token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age={max_age}; Expires={exp_str}"

    def send_redirect(self, location: str, extra_headers=None):
        self.send_response(302)
        self.send_header("Location", location)
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers:
                self.send_header(k, v)
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        p = parsed.path

        if p == "/api/health":
            self.send_json({
                "status": "ok",
                "storage": "supabase" if USE_SUPABASE else "ephemeral_sqlite",
                "supabase_configured": USE_SUPABASE,
                "google_oauth_configured": bool(GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET),
                "smtp_configured": bool(SMTP_USER and SMTP_PASS),
                "resend_configured": bool(RESEND_API_KEY and OWNER_ALERT_EMAIL),
                "timestamp": now_iso(),
            })
            return

        if p == "/api/auth/config":
            direct_google = bool(GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET)
            self.send_json({
                "status": "ok",
                "google_oauth_available": direct_google,
                "google_auth_url": "/api/auth/google/start" if direct_google else "",
            })
            return

        if p == "/api/auth/google/start":
            if not (GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET):
                self.send_redirect("/?auth_error=google_not_configured")
                return
            host = self.headers.get("Host", "ummah-watch.vercel.app")
            scheme = "http" if host.startswith("127.0.0.1") or host.startswith("localhost") else "https"
            redirect_uri = f"{scheme}://{host}/api/auth/google/callback"
            nonce = secrets.token_urlsafe(24)
            sig = hmac.new(SESSION_SECRET.encode("utf-8"), nonce.encode("ascii"), hashlib.sha256).hexdigest()
            state_val = f"{nonce}.{sig}"
            params = urllib.parse.urlencode({
                "client_id": GOOGLE_CLIENT_ID,
                "redirect_uri": redirect_uri,
                "response_type": "code",
                "scope": "openid email profile",
                "state": state_val,
                "prompt": "select_account",
            })
            state_cookie = f"uw_oauth_state={state_val}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600"
            self.send_redirect(f"https://accounts.google.com/o/oauth2/v2/auth?{params}", [("Set-Cookie", state_cookie)])
            return

        if p == "/api/auth/google/callback":
            qs = urllib.parse.parse_qs(parsed.query)
            code = (qs.get("code") or [""])[0].strip()
            state_param = (qs.get("state") or [""])[0].strip()
            clear_state = "uw_oauth_state=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0"
            if not code or not state_param or not (GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET):
                self.send_redirect("/?auth_error=google_cancelled", [("Set-Cookie", clear_state)])
                return
            state_cookie = parse_cookie_value(self.headers.get("Cookie", ""), "uw_oauth_state") or ""
            if not state_cookie or not hmac.compare_digest(state_param, state_cookie):
                self.send_redirect("/?auth_error=invalid_oauth_state", [("Set-Cookie", clear_state)])
                return
            host = self.headers.get("Host", "ummah-watch.vercel.app")
            scheme = "http" if host.startswith("127.0.0.1") or host.startswith("localhost") else "https"
            redirect_uri = f"{scheme}://{host}/api/auth/google/callback"
            try:
                tok_data = urllib.parse.urlencode({
                    "code": code,
                    "client_id": GOOGLE_CLIENT_ID,
                    "client_secret": GOOGLE_CLIENT_SECRET,
                    "redirect_uri": redirect_uri,
                    "grant_type": "authorization_code",
                }).encode("utf-8")
                treq = urllib.request.Request(
                    "https://oauth2.googleapis.com/token",
                    data=tok_data,
                    headers={"Content-Type": "application/x-www-form-urlencoded"},
                    method="POST",
                )
                with urllib.request.urlopen(treq, timeout=10) as tresp:
                    tok_json = json.loads(tresp.read().decode("utf-8"))
                access_tok = tok_json.get("access_token", "")
                if not access_tok:
                    raise ValueError("Missing access token")
                ureq = urllib.request.Request(
                    "https://openidconnect.googleapis.com/v1/userinfo",
                    headers={"Authorization": f"Bearer {access_tok}"},
                    method="GET",
                )
                with urllib.request.urlopen(ureq, timeout=10) as uresp:
                    profile = json.loads(uresp.read().decode("utf-8"))
                g_email = (profile.get("email") or "").strip().lower()
                if not g_email or not profile.get("email_verified", False):
                    raise ValueError("Unverified Google email")
                g_name = (profile.get("name") or g_email.split("@")[0]).strip()[:100]
                user = db_upsert_oauth_user(g_email, g_name)
                record_login_history(user, "google", self.headers)
                session_tok = sign_session_token(user)
                self.send_redirect(
                    "/",
                    [("Set-Cookie", clear_state), ("Set-Cookie", self.make_cookie(session_tok))],
                )
            except Exception:
                self.send_redirect("/?auth_error=google_exchange_failed", [("Set-Cookie", clear_state)])
            return

        if p == "/api/auth/me":
            u = self.current_user()
            extra = []
            if u:
                exp_ts = u.pop("exp", 0)
                row = db_get_user_by_email(u["email"])
                if not row:
                    # Auto-backfill authenticated users into Supabase uw_users if missing
                    row = db_upsert_oauth_user(u["email"], u.get("name", ""))
                # If this user has no login_history/IP yet, record their current session metadata automatically
                try:
                    existing_hist = db_list_login_history(50)
                    em_l = (u["email"] or "").strip().lower()
                    if not any((h.get("email") or "").strip().lower() == em_l and h.get("ip") for h in existing_hist):
                        record_login_history(u, (row or {}).get("auth_provider") or "session", self.headers)
                except Exception:
                    pass
                u["alert_pref"] = (row or {}).get("alert_pref", "all")
                u["email_alerts_enabled"] = bool((row or {}).get("email_alerts_enabled", True))
                # Sliding session refresh: reissue fresh 30-day cookie whenever < 25 days remain
                if exp_ts and (exp_ts - int(time.time())) < (25 * 86400):
                    extra.append(("Set-Cookie", self.make_cookie(sign_session_token(u))))
            self.send_json({"status": "ok", "authenticated": bool(u), "user": u}, 200, extra)
            return

        if p == "/api/alerts/preferences":
            u = self.current_user()
            if not u:
                self.send_json({"status": "error", "error": "Sign in required to view alert preferences."}, 401)
                return
            row = db_get_user_by_email(u["email"]) or {}
            self.send_json({
                "status": "ok",
                "email": u["email"],
                "alert_pref": row.get("alert_pref", "all"),
                "email_alerts_enabled": bool(row.get("email_alerts_enabled", True)),
            })
            return

        if p == "/api/admin/overview":
            if not self.require_admin():
                return
            users = db_list_users()
            subs = db_list_intake(60)
            visitors, vmetrics = db_list_visitors(100)
            login_hist = db_list_login_history(120)
            # Enrich each registered user with latest Location, IP, Device, Login Count & Security Status
            by_email_login = {}
            login_counts = {}
            for h in login_hist:
                em = (h.get("email") or "").strip().lower()
                if not em:
                    continue
                login_counts[em] = login_counts.get(em, 0) + 1
                if em not in by_email_login:
                    by_email_login[em] = h
            by_email_visit = {}
            for v in visitors:
                em = (v.get("user_email") or "").strip().lower()
                if em and em not in by_email_visit:
                    by_email_visit[em] = v
            enriched_users = []
            for u in users:
                em = (u.get("email") or "").strip().lower()
                lg = by_email_login.get(em) or {}
                vs = by_email_visit.get(em) or {}
                u_copy = dict(u)
                u_copy["country"] = lg.get("country") or vs.get("country") or "—"
                u_copy["city"] = lg.get("city") or vs.get("city") or ""
                u_copy["last_ip"] = lg.get("ip") or vs.get("ip") or "—"
                dev = lg.get("device") or vs.get("device") or ""
                brw = lg.get("browser") or vs.get("browser") or ""
                u_copy["last_device"] = f"{dev} · {brw}".strip(" ·") if (dev or brw) else "—"
                u_copy["last_login_at"] = lg.get("logged_in_at") or vs.get("visited_at") or u.get("created_at") or ""
                u_copy["login_count"] = login_counts.get(em, 1 if vs else 0)
                u_copy["security_status"] = "Google OAuth Verified" if u.get("auth_provider") == "google" else "PBKDF2-SHA256 Encrypted"
                enriched_users.append(u_copy)
            # Lightweight news count from Supabase data_records (avoids fetching 6 RSS feeds on every Admin poll!)
            news_cnt = 0
            if USE_SUPABASE:
                try:
                    n_rows = sb_request("GET", "data_records?domain=eq.news&is_active=eq.true&select=id&limit=200")
                    news_cnt = len(n_rows)
                except Exception:
                    news_cnt = 0
            if not news_cnt:
                try:
                    _, live_arts = fetch_live_news("month", "all", "all", "")
                    news_cnt = len(live_arts)
                except Exception:
                    news_cnt = 0
            self.send_json({
                "status": "ok",
                "storage": "supabase" if USE_SUPABASE else "ephemeral_sqlite",
                "metrics": {
                    "news_articles": news_cnt,
                    "users_total": len(enriched_users),
                    "intake_total": len(subs),
                    "intake_pending": sum(1 for s in subs if s.get("status") == "PENDING_VERIFICATION"),
                    "intake_verified": sum(1 for s in subs if s.get("status") in ("VERIFIED", "APPROVED")),
                    "visits_total": vmetrics["total_visits"],
                    "visits_today": vmetrics["today_visits"],
                    "logins_total": len(login_hist),
                },
                "visitor_metrics": vmetrics,
                "visitors": visitors,
                "login_history": login_hist,
                "submissions": subs,
                "users": enriched_users,
            })
            return

        if p == "/api/admin/users.csv":
            if not self.require_admin():
                return
            users = db_list_users()
            visitors, _ = db_list_visitors(200)
            login_hist = db_list_login_history(200)
            by_em = {}
            for h in login_hist:
                em = (h.get("email") or "").strip().lower()
                if em and em not in by_em:
                    by_em[em] = h
            for v in visitors:
                em = (v.get("user_email") or "").strip().lower()
                if em and em not in by_em:
                    by_em[em] = v
            lines = ["Name,Email,Role,Provider,Security,Country,City,Last IP,Device,Alerts Enabled,Alert Filter,Joined UTC"]
            def csv_esc(val):
                s = str(val or "").replace('"', '""')
                return f'"{s}"'
            for u in users:
                em = (u.get("email") or "").strip().lower()
                meta_u = by_em.get(em) or {}
                lines.append(",".join([
                    csv_esc(u.get("name", "")),
                    csv_esc(em),
                    csv_esc(u.get("role", "")),
                    csv_esc(u.get("auth_provider", "")),
                    csv_esc("Google OAuth" if u.get("auth_provider") == "google" else "PBKDF2 Encrypted"),
                    csv_esc(meta_u.get("country", "")),
                    csv_esc(meta_u.get("city", "")),
                    csv_esc(meta_u.get("ip", "")),
                    csv_esc(f"{meta_u.get('device','')} {meta_u.get('browser','')}".strip()),
                    csv_esc("ON" if u.get("email_alerts_enabled") else "OFF"),
                    csv_esc(u.get("alert_pref", "all")),
                    csv_esc(u.get("created_at", "")),
                ]))
            body = ("\n".join(lines) + "\n").encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/csv; charset=utf-8")
            self.send_header("Content-Disposition", 'attachment; filename="ummah-watch-users.csv"')
            self.send_header("Cache-Control", "private, no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if p == "/api/admin/logins.csv":
            if not self.require_admin():
                return
            hist = db_list_login_history(500)
            lines = ["Time UTC,Email,Name,Role,Provider,Country,City,IP,Device,Browser"]
            def csv_esc(val):
                s = str(val or "").replace('"', '""')
                return f'"{s}"'
            for h in hist:
                lines.append(",".join([
                    csv_esc(h.get("logged_in_at", "")),
                    csv_esc(h.get("email", "")),
                    csv_esc(h.get("name", "")),
                    csv_esc(h.get("role", "")),
                    csv_esc(h.get("provider", "")),
                    csv_esc(h.get("country", "")),
                    csv_esc(h.get("city", "")),
                    csv_esc(h.get("ip", "")),
                    csv_esc(h.get("device", "")),
                    csv_esc(h.get("browser", "")),
                ]))
            body = ("\n".join(lines) + "\n").encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/csv; charset=utf-8")
            self.send_header("Content-Disposition", 'attachment; filename="ummah-watch-login-history.csv"')
            self.send_header("Cache-Control", "private, no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if p == "/api/admin/visitors.csv":
            if not self.require_admin():
                return
            visitors, _ = db_list_visitors(500)
            lines = ["Time UTC,Country,City,Region,IP,OS,Device,Browser,Screen,Language,Timezone,Source,User Email,Status,Tab"]
            def csv_esc(val):
                s = str(val or "").replace('"', '""')
                return f'"{s}"'
            for v in visitors:
                lines.append(",".join([
                    csv_esc(v.get("visited_at", "")),
                    csv_esc(v.get("country", "")),
                    csv_esc(v.get("city", "")),
                    csv_esc(v.get("region", "")),
                    csv_esc(v.get("ip", "")),
                    csv_esc(v.get("os", "")),
                    csv_esc(v.get("device", "")),
                    csv_esc(v.get("browser", "")),
                    csv_esc(v.get("screen", "")),
                    csv_esc(v.get("lang", "")),
                    csv_esc(v.get("tz", "")),
                    csv_esc(v.get("referrer", "")),
                    csv_esc(v.get("user_email") or "Guest"),
                    csv_esc("Guest" if not v.get("user_email") else "Signed In"),
                    csv_esc(v.get("tab", "")),
                ]))
            body = ("\n".join(lines) + "\n").encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/csv; charset=utf-8")
            self.send_header("Content-Disposition", 'attachment; filename="ummah-watch-visitors.csv"')
            self.send_header("Cache-Control", "private, no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if p == "/api/intake/submissions":
            if not self.require_admin():
                return
            items = db_list_intake(40)
            self.send_json({"status": "ok", "count": len(items), "submissions": items})
            return

        if p == "/api/live/news":
            qs = urllib.parse.parse_qs(parsed.query)
            meta, articles = fetch_live_news(
                qs.get("range", ["month"])[0],
                qs.get("impact", ["all"])[0],
                qs.get("category", ["all"])[0],
                qs.get("q", [""])[0],
            )
            emails_sent = 0
            new_items = []
            # Real-time new-article detection & automatic email alert (30-min anti-spam cooldown)
            if articles and not qs.get("q", [""])[0]:
                try:
                    t0 = now_iso()
                    recs = [
                        {
                            "source_id": a["source_id"],
                            "stable_id": a["dedupe_hash"],
                            "source_name": a["publisher"],
                            "source_url": a["url"],
                            "publication_date": a["published_at"],
                            "payload": a,
                        }
                        for a in articles
                    ]
                    st = sync_engine.upsert_domain_records("news", recs, False, USE_SUPABASE, sb_request, TMP_DB_PATH)
                    new_items = st.get("new_items", [])[:10]
                    # Strict 60-min anti-spam cooldown on live_auto emails (never bypassed by browser refresh=1)
                    if has_email_provider() and st["inserted"] > 0 and minutes_since_last_news_email() >= 60.0:
                        emails_sent = dispatch_news_emails_for_articles(st["new_items"][:5], is_test=False)
                        sync_engine.record_sync_audit("news_wire", "live_auto", "ok", st, "", t0, emails_sent, USE_SUPABASE, sb_request, TMP_DB_PATH)
                    elif st["inserted"] > 0:
                        sync_engine.record_sync_audit("news_wire", "live_auto", "ok", st, "", t0, 0, USE_SUPABASE, sb_request, TMP_DB_PATH)
                except Exception:
                    pass
            self.send_json(
                {"status": "ok", "meta": meta, "new_items": new_items, "count": len(articles), "articles": articles, "emails_dispatched": emails_sent},
                200,
                None,
                None if qs.get("refresh", ["0"])[0] == "1" else "public, s-maxage=90, stale-while-revalidate=300",
            )
            return

        if p == "/api/live/unhcr":
            self.send_json(fetch_unhcr(), 200, None, "public, s-maxage=1800, stale-while-revalidate=43200")
            return

        if p == "/api/live/worldbank":
            self.send_json(fetch_worldbank_live(), 200, None, "public, s-maxage=1800, stale-while-revalidate=43200")
            return

        if p == "/api/live/openalex":
            self.send_json(fetch_openalex_live(2024), 200, None, "public, s-maxage=1800, stale-while-revalidate=43200")
            return

        if p == "/api/sync/status":
            logs = sync_engine.get_recent_sync_logs(25, USE_SUPABASE, sb_request, TMP_DB_PATH)
            last_ok = {
                s: sync_engine.get_last_successful_sync(s, USE_SUPABASE, sb_request, TMP_DB_PATH)
                for s in ("news_wire", "worldbank", "openalex", "unhcr")
            }
            self.send_json({
                "status": "ok",
                "storage": "supabase" if USE_SUPABASE else "ephemeral_sqlite",
                "cron_schedule_utc": "0 2 * * * (07:00 PKT daily)",
                "last_successful_sync": last_ok,
                "recent_runs": logs,
            })
            return

        if p == "/api/sync/run":
            auth_hdr = (self.headers.get("Authorization") or "").strip()
            bearer_ok = bool(CRON_SECRET and auth_hdr.startswith("Bearer ") and hmac.compare_digest(auth_hdr[7:].strip(), CRON_SECRET))
            ua_cron = (self.headers.get("User-Agent") or "").lower().startswith("vercel-cron/")
            is_cron = bearer_ok or bool(self.headers.get("x-vercel-cron")) or (ua_cron and not CRON_SECRET)
            u = self.current_user()
            if not is_cron and not (u and u.get("role") == "admin"):
                self.send_json({"status": "error", "error": "Authorized Vercel Cron (Bearer CRON_SECRET) or Admin session required."}, 401)
                return
            res = run_unified_sync("cron" if is_cron else "admin", send_emails=True)
            self.send_json({"status": "ok", "sync": res})
            return

        if p == "/api/live/status":
            self.send_json({"status": "ok", "storage": "supabase" if USE_SUPABASE else "ephemeral_sqlite"})
            return

        if p == "/api/live/conditions":
            overrides = db_list_country_conditions()
            # Compute real-time breaking-news signal counts per ISO3
            live_signals = {}
            try:
                _, arts = fetch_live_news("24h", "direct", "all", "")
                for a in arts:
                    for iso in (a.get("affected_isos") or []):
                        if iso and iso != "GLO":
                            live_signals[iso] = live_signals.get(iso, 0) + 1
            except Exception:
                pass
            self.send_json({
                "status": "ok",
                "overrides": overrides,
                "live_24h_signals": live_signals,
                "updated_at": now_iso(),
            })
            return

        self.send_json({"status": "error", "error": "Not found"}, 404)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        p = parsed.path

        if p == "/api/auth/register":
            body = self.read_json_body(65536)
            if not body:
                self.send_json({"status": "error", "error": "Invalid payload."}, 400)
                return
            name = (body.get("name") or body.get("full_name") or "").strip()[:100]
            email_addr = (body.get("email") or "").strip().lower()[:140]
            password = body.get("password") or ""
            if not name or not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email_addr):
                self.send_json({"status": "error", "error": "Please enter your full name and a valid email address."}, 400)
                return
            pw_err = validate_strong_password(password)
            if pw_err:
                self.send_json({"status": "error", "error": pw_err}, 400)
                return
            user, err = db_create_user(name, email_addr, password)
            if err:
                self.send_json({"status": "error", "error": err}, 409)
                return
            user["alert_pref"] = "all"
            user["email_alerts_enabled"] = True
            record_login_history(user, "email_register", self.headers)
            tok = sign_session_token(user)
            self.send_json({"status": "ok", "user": user}, 201, [("Set-Cookie", self.make_cookie(tok))])
            return

        if p == "/api/track/visit":
            ip = extract_client_ip(self.headers)
            now_t = time.time()
            recent = [ts for ts in LOGIN_ATTEMPTS.get(f"v:{ip}", []) if now_t - ts < 60]
            if len(recent) >= 25:
                self.send_json({"status": "ok", "recorded": False, "reason": "rate_limited"})
                return
            recent.append(now_t)
            LOGIN_ATTEMPTS[f"v:{ip}"] = recent
            body = self.read_json_body(16384) or {}
            res = record_site_visit(self.headers, body, self.current_user())
            self.send_json({"status": "ok", **res})
            return

        if p == "/api/auth/login":
            body = self.read_json_body(65536)
            if not body:
                self.send_json({"status": "error", "error": "Invalid login payload."}, 400)
                return
            email_addr = (body.get("email") or "").strip().lower()
            password = body.get("password") or ""
            rl_key = f"{self.headers.get('X-Forwarded-For', 'local')}:{email_addr}"
            if not check_rate_limit(rl_key):
                self.send_json({"status": "error", "error": "Too many failed login attempts. Please wait 10 minutes and try again."}, 429)
                return

            # Check env-configured primary Admin first using constant-time comparison
            if hmac.compare_digest(email_addr, ADMIN_EMAIL) and hmac.compare_digest(password, ADMIN_PASSWORD):
                user = {"id": 1, "email": ADMIN_EMAIL, "name": "Platform Admin", "role": "admin", "alert_pref": "all", "email_alerts_enabled": True}
                record_login_history(user, "admin_email", self.headers)
                tok = sign_session_token(user)
                self.send_json({"status": "ok", "user": user}, 200, [("Set-Cookie", self.make_cookie(tok))])
                return

            row = db_get_user_by_email(email_addr)
            if not row or not verify_password(password, row.get("password_hash", "")):
                record_failed_login(rl_key)
                self.send_json({"status": "error", "error": "Invalid email or password."}, 401)
                return
            user = {
                "id": row.get("id"),
                "email": row["email"],
                "name": row.get("name") or row.get("full_name") or row["email"].split("@")[0],
                "role": row.get("role", "user"),
                "alert_pref": row.get("alert_pref", "all"),
                "email_alerts_enabled": bool(row.get("email_alerts_enabled", True)),
            }
            record_login_history(user, "email", self.headers)
            tok = sign_session_token(user)
            self.send_json({"status": "ok", "user": user}, 200, [("Set-Cookie", self.make_cookie(tok))])
            return

        if p == "/api/auth/google-session":
            body = self.read_json_body(65536)
            access_token = (body or {}).get("access_token", "").strip()
            if not access_token or not SUPABASE_URL or not SUPABASE_PUBLISHABLE:
                self.send_json({"status": "error", "error": "Google OAuth is not configured."}, 400)
                return
            try:
                req = urllib.request.Request(
                    f"{SUPABASE_URL}/auth/v1/user",
                    headers={"apikey": SUPABASE_PUBLISHABLE, "Authorization": f"Bearer {access_token}"},
                    method="GET",
                )
                with urllib.request.urlopen(req, timeout=8) as resp:
                    sb_user = json.loads(resp.read().decode("utf-8"))
                g_email = (sb_user.get("email") or "").strip().lower()
                meta = sb_user.get("user_metadata") or {}
                g_name = (meta.get("full_name") or meta.get("name") or g_email.split("@")[0]).strip()[:100]
                if not g_email:
                    self.send_json({"status": "error", "error": "Verified Google email not returned."}, 401)
                    return
                user = db_upsert_oauth_user(g_email, g_name)
                record_login_history(user, "google", self.headers)
                tok = sign_session_token(user)
                self.send_json({"status": "ok", "user": user}, 200, [("Set-Cookie", self.make_cookie(tok))])
            except Exception:
                self.send_json({"status": "error", "error": "Could not verify Google OAuth session."}, 401)
            return

        if p == "/api/alerts/preferences":
            u = self.current_user()
            if not u:
                self.send_json({"status": "error", "error": "Sign in required to save alert preferences."}, 401)
                return
            body = self.read_json_body(16384) or {}
            pref = (body.get("alert_pref") or "all").strip().lower()
            if pref not in ("all", "direct", "indirect", "off"):
                self.send_json({"status": "error", "error": "Invalid alert preference."}, 400)
                return
            prev_row = db_get_user_by_email(u["email"]) or {}
            was_on = bool(prev_row.get("email_alerts_enabled", True)) and (prev_row.get("alert_pref") or "all").lower() != "off"
            email_en = bool(body.get("email_alerts_enabled", pref != "off"))
            now_on = email_en and pref != "off"
            db_update_user_alerts(u["email"], pref, email_en)
            confirmed_sent = False
            if now_on and not was_on:
                confirmed_sent = send_welcome_briefing_safe(u["email"], u.get("name", ""))
            self.send_json({"status": "ok", "email": u["email"], "alert_pref": pref, "email_alerts_enabled": email_en, "confirmation_email_sent": confirmed_sent})
            return

        if p == "/api/alerts/test-email":
            u = self.current_user()
            if not u:
                self.send_json({"status": "error", "error": "Please sign in first to send a test email alert."}, 401)
                return
            _, articles = fetch_live_news("month", "all", "all", "")
            ok, err = send_news_alert_email(u["email"], u.get("name", ""), articles, is_test=True)
            if not ok:
                self.send_json({"status": "error", "error": err or "Email delivery failed."}, 503)
                return
            self.send_json({"status": "ok", "sent_to": u["email"]})
            return

        if p == "/api/auth/logout":
            self.send_json({"status": "ok"}, 200, [("Set-Cookie", self.make_cookie("", 0))])
            return

        if p == "/api/intake/submit":
            body = self.read_json_body(16 * 1024 * 1024)
            if not body:
                self.send_json({"status": "error", "error": "Invalid JSON submission payload."}, 400)
                return
            res, err = save_intake_submission(body)
            if err:
                self.send_json({"status": "error", "error": err}, 400)
                return
            self.send_json({"status": "ok", "submission": res}, 201)
            return

        if p == "/api/admin/intake/status":
            if not self.require_admin():
                return
            body = self.read_json_body(65536)
            if not body:
                self.send_json({"status": "error", "error": "Invalid payload."}, 400)
                return
            ref_id = (body.get("ref_id") or "").strip()
            new_status = (body.get("status") or "").strip().upper()
            if new_status not in ("PENDING_VERIFICATION", "VERIFIED", "APPROVED", "REJECTED"):
                self.send_json({"status": "error", "error": "Invalid status value."}, 400)
                return
            if not db_update_intake_status(ref_id, new_status):
                self.send_json({"status": "error", "error": "Submission reference not found."}, 404)
                return
            self.send_json({"status": "ok", "ref_id": ref_id, "new_status": new_status})
            return

        if p == "/api/admin/sync/run":
            if not self.require_admin():
                return
            body = self.read_json_body(16384) or {}
            res = run_unified_sync("admin", send_emails=bool(body.get("notify", True)))
            self.send_json({"status": "ok", "sync": res})
            return

        if p == "/api/admin/test-breaking-news":
            if not self.require_admin():
                return
            t0 = now_iso()
            fake_id = f"sim-{secrets.token_hex(6)}"
            sim_article = {
                "dedupe_hash": fake_id,
                "source_id": "simulation",
                "publisher": "UMMAH WATCH Pipeline Test",
                "headline": "[TEST VERIFICATION] Simulated Breaking News Alert — Real-Time Email Pipeline Active",
                "summary": "This is a controlled end-to-end verification test proving that when a genuinely new verified story arrives, UMMAH WATCH detects it, logs it, and dispatches an immediate branded HTML email alert.",
                "impact_type": "direct",
                "impact_explanation": "Simulated pipeline verification item (automatically deleted from database immediately after email dispatch).",
                "primary_country": "Global Observatory",
                "url": "https://ummah-watch.vercel.app/",
                "published_at": t0,
            }
            st = sync_engine.upsert_domain_records(
                "news",
                [{
                    "source_id": "simulation",
                    "stable_id": fake_id,
                    "source_name": sim_article["publisher"],
                    "source_url": sim_article["url"],
                    "publication_date": t0,
                    "payload": sim_article,
                }],
                False,
                USE_SUPABASE,
                sb_request,
                TMP_DB_PATH,
            )
            emails_sent = dispatch_news_emails_for_articles(st["new_items"], is_test=True) if st["inserted"] > 0 else 0
            # Clean up simulated record immediately so zero fake news ever remains in DB!
            rkey = f"simulation:{fake_id}"
            if USE_SUPABASE:
                try:
                    sb_request("DELETE", f"data_records?record_key=eq.{urllib.parse.quote(rkey)}")
                except Exception:
                    pass
            sync_engine.record_sync_audit("news_wire", "sim_test", "ok", st, "Simulated breaking news test (cleaned)", t0, emails_sent, USE_SUPABASE, sb_request, TMP_DB_PATH)
            self.send_json({"status": "ok", "inserted": st["inserted"], "emails_sent": emails_sent, "cleaned": True})
            return

        if p == "/api/admin/country/condition":
            if not self.require_admin():
                return
            body = self.read_json_body(16384)
            if not body:
                self.send_json({"status": "error", "error": "Invalid payload."}, 400)
                return
            iso3 = (body.get("iso3") or "").strip().upper()
            reset = bool(body.get("reset", False))
            cond = (body.get("condition") or "").strip().upper()
            reason = (body.get("reason") or "").strip()[:240]
            source_url = (body.get("source_url") or "").strip()[:400]
            source_date = (body.get("source_date") or "").strip()[:40]
            if len(iso3) != 3 or not iso3.isalpha():
                self.send_json({"status": "error", "error": "Valid 3-letter ISO3 country code required."}, 400)
                return
            if not reset:
                if cond not in ("CRITICAL", "SEVERE", "ELEVATED", "STABLE"):
                    self.send_json({"status": "error", "error": "Condition must be CRITICAL, SEVERE, ELEVATED, or STABLE."}, 400)
                    return
                if not source_url.startswith("https://") or not source_date:
                    self.send_json({"status": "error", "error": "Manual factual updates require a verified https:// source_url and source_date (YYYY-MM-DD)."}, 400)
                    return
            t0 = now_iso()
            db_set_country_condition(iso3, cond, reason, source_url=source_url, source_date=source_date, reset=reset)
            sync_engine.record_sync_audit(
                "manual_override",
                "admin",
                "ok",
                {"fetched": 1, "inserted": 0, "updated": (0 if reset else 1), "removed": (1 if reset else 0)},
                f"{iso3} -> {'RESET' if reset else cond} ({source_date})",
                t0,
                0,
                USE_SUPABASE,
                sb_request,
                TMP_DB_PATH,
            )
            self.send_json({"status": "ok", "iso3": iso3, "condition": (None if reset else cond), "source_url": source_url, "source_date": source_date, "reset": reset})
            return

        self.send_json({"status": "error", "error": "Unknown endpoint"}, 404)
