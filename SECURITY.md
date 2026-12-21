# Security

## Reporting
Report vulnerabilities privately to the project owner (Telegram: @Kmnbvczx0090). Do not open public issues with exploit details.

## Never commit
`PANEL_PASS`, `TG_BOT_TOKEN`, `GEMINI_API_KEY`, `.dev.vars`, `.env`, KV exports/backups. They belong in Cloudflare Secrets (`wrangler secret put`). `.gitignore` excludes the common files.

## Design
- Passwords: PBKDF2-SHA256, 100 000 iterations (Workers maximum), 16-byte random salt per password, constant-time compare. Plaintext is never stored or logged; a generated password is returned once to the admin.
- Sessions: random 256-bit token in an `HttpOnly; SameSite=Strict; Secure` cookie; only its SHA-256 is stored in KV with TTL. Sessions die on expiry, logout, password change/reset, account disable/delete.
- Brute force: per user+IP lock (default 5 failures / 15 min) plus a wider per-IP limit; generic error messages; dummy hash for unknown users.
- CSRF: SameSite=Strict, `Origin` check, JSON-only bodies, per-session `X-CSRF-Token` on user POSTs.
- CSP with per-response nonce on account pages; user data is rendered with `textContent`.
- Isolation: the user profile API takes no account identifier; it only reads the account bound to the session cookie.
- The original panel's default admin password `SUKOT` is blocked; set `PANEL_PASS`.

## Known limits
- The original obfuscated core stores the admin password (`PANEL_PASS`/KV `panelPass`) and compares it in plain text; it was not rewritten. Use a long random `PANEL_PASS` and keep it secret.
- Its in-memory login throttle is per Worker isolate.
- KV is eventually consistent.
