# UMMAH WATCH — Global Muslim World Intelligence & Constructive Action Observatory

Live Production Platform: **https://ummah-watch.vercel.app**

A multilingual (`English`, `Roman Urdu`, `اردو RTL`, `العربية RTL`) intelligence, research, and constructive action platform covering all **57 Muslim-majority nations** and **13 major Muslim minority communities** worldwide.

## Modules Included
1. **3D Global Observatory** — Interactive 3D orthographic globe with condition filters (`Critical`, `Severe`, `Elevated`, `Stable`, `Muslim Minority`), hover briefs, pinned Country Inspector, and Watchlist.
2. **Crises of the Muslim World** — Structured `By Issue (8)` and `By Country (14)` intelligence desk with verified primary sources (UN OCHA, UNHCR, IPC, ReliefWeb, World Bank).
3. **Global News & Live Wire** — Live BBC World, BBC Middle East, The Guardian, and UN ReliefWeb RSS wire with Direct vs. Strategic Indirect Impact classification and customizable alert preferences.
4. **Global Data & Ummah Needs** — 70-country interactive matrix across 6 lenses (Population, Economy, Jobs Needed, Literacy, Food Security, Aid Needed).
5. **Country Profiles & Ummah Synergy Matcher** — Dual-plate dossiers (National Identity + Active Crisis Reality & Intensity Index) plus a 6-domain Need ↔ Capacity matcher (Food, Capital, Tech/Jobs, Literacy, Water/Solar, and Defense & Peacekeeping).
6. **Solutions & Prophetic Action** — Grounded action playbooks pairing Quranic principles, Sahih Hadith, Seerah & Khulafa-e-Rashideen precedents with verified modern relief pathways.
7. **Support & Contribute (KYB Exchange)** — Two-mode verified intake (`Offer Support` & `Request Verified Support`) with compulsory/optional KYB legal document uploads (magic-byte validated) and tracked Reference IDs.
8. **Contributions Today** — Global vs. 57-nation annual peer-reviewed research output (`5.15M+` world vs `565K+ / 11.0%`), 16-country OpenAlex bars, modern Nobel/AI/Space/Bio milestones, and curated books.
9. **Authentication & Admin Panel (RBAC)** — PBKDF2-HMAC-SHA256 password hashing, HMAC-SHA256 signed `HttpOnly; Secure; SameSite=Lax` cookies, server-side `401`/`403` RBAC, KYB moderation queue (`Verify` / `Approve` / `Reject`), and account directory.

## Tech Stack (100% Free Cloud Tier)
- **Frontend:** Responsive dark editorial web application (`public/`) with 4-language LTR/RTL support.
- **Backend:** Hardened Vercel Python Serverless API (`api/index.py`) with HTTP security headers (`vercel.json`).
- **Database:** Supabase Free PostgreSQL (`supabase/schema.sql`) with Row-Level Security enabled.
- **Security:** See [`SECURITY.md`](./SECURITY.md) and `.env.example`.
