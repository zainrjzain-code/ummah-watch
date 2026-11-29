# UMMAH WATCH — Security Architecture & Hardening Checklist

## Implemented Production Security Controls
1. **Authentication & Password Storage**
   - Passwords hashed with **PBKDF2-HMAC-SHA256** (200,000 iterations + 128-bit cryptographic salt).
   - Constant-time signature and credential verification (`hmac.compare_digest`).
2. **Session Security**
   - Stateless **HMAC-SHA256** signed cookies with `HttpOnly; Secure; SameSite=Lax; Path=/`.
   - Zero secret tokens exposed to `localStorage` or client-side JavaScript.
3. **Server-Side Role-Based Access Control (RBAC)**
   - `/api/admin/overview`, `/api/admin/intake/status`, and `/api/intake/submissions` strictly enforce Admin role (`401 Unauthorized` / `403 Forbidden`).
4. **Input, Upload & XSS Protection**
   - File uploads enforce extension whitelist (`.pdf`, `.jpg`, `.jpeg`, `.png`, `.webp`), 5 MB max limit, filename sanitization, and **magic-byte signature verification**.
   - All user-submitted fields rendered in Admin Panel and Inbox are HTML-escaped (`escHtml`) to prevent Stored XSS.
5. **HTTP Security Headers (`vercel.json`)**
   - `Strict-Transport-Security` (2-year HSTS), `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
6. **Secrets Hygiene**
   - `.gitignore` excludes `.env`, `.env.local`, `*.db`, and `intake_uploads/`.
   - All production secrets live exclusively in **Vercel Encrypted Environment Variables**.

## Recommended Post-Deploy Actions
- Add `SUPABASE_URL` (`https://<your-ref>.supabase.co`) in **Vercel → Project Settings → Environment Variables**, run `supabase/schema.sql` in Supabase SQL Editor, and click **Redeploy**.
- Rotate any API tokens or passwords that were shared during setup via Vercel & Supabase Dashboards.
