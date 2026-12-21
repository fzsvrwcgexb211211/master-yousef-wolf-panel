# گزارش تست

اجرا: Worker محلی (`wrangler dev --local`، Miniflare، KV محلی) + `node test/run.mjs` — **۸۵ تست، ۸۵ موفق، ۰ ناموفق**. اجرای مرورگر (Chromium، ابعاد موبایل ۳۹۰px و دسکتاپ ۱۲۸۰px) برای بررسی ظاهر و جریان ورود/خروج.

## نتایج
```
PASS  Worker runs, original /api/session answers
PASS  /account serves login page (200 HTML, CSP nonce)
PASS  /account footer text appears exactly once
PASS  /account has no purple/blue brand colours or old brand names
PASS  Admin page (original) serves 200
PASS  Admin page: no "Sukot"/"VPISTAN" brand text left in served HTML
PASS  Default password "SUKOT" is rejected
PASS  Wrong admin password rejected (401)
PASS  Admin login with PANEL_PASS works
PASS  Admin cookie hardened: HttpOnly + SameSite=Strict
PASS  GET /_my/api/accounts without admin -> 401
PASS  POST /_my/api/accounts/create without admin -> 401
PASS  POST /_my/api/accounts/disable without admin -> 401
PASS  POST /_my/api/accounts/enable without admin -> 401
PASS  POST /_my/api/accounts/delete without admin -> 401
PASS  POST reset-password without admin -> 401
PASS  Creating VPN user via panel returns auto-generated account credentials
PASS  Username unique-format + independent of VPN name/uuid/subToken
PASS  Generated password is strong (>=16, mixed classes)
PASS  Login URL points to /account
PASS  Second account created with different username/password
PASS  VPN user creation still rejects duplicate names (original behaviour preserved)
PASS  /_my/api/newproxy also creates account + keeps uuid/subToken/subUrl
PASS  Plaintext passwords are NOT present anywhere in KV storage
PASS  KV account record holds PBKDF2-SHA256 hash + salt
PASS  Wrong password rejected (401, generic message)
PASS  Unknown username gives same generic 401
PASS  Login with foreign Origin rejected (CSRF)
PASS  Correct login -> 200 + csrf token
PASS  Session cookie: HttpOnly + SameSite=Strict + Max-Age
PASS  Raw password never appears in login response
PASS  Session endpoint: authed
PASS  Profile returns own real data (name, id, VPN, sub link)
PASS  Profile: quota 5GB, remaining = quota - used, status active
PASS  Profile has account id + creation date
PASS  QR endpoint returns SVG of subscription link
PASS  Subscription link of the linked VPN user is served by the original panel
PASS  User B sees only B's data (isolation)
PASS  Query-string cannot select another account
PASS  User session cannot call admin list API
PASS  User session cannot call admin delete API
PASS  User session cannot call admin reset-password
PASS  Admin accounts page shell loads but its data API stays closed to users
PASS  Change password without CSRF header -> 403
PASS  Change password with wrong current -> 403
PASS  Weak new password rejected (400)
PASS  New password without digit rejected
PASS  Change password success + new session issued
PASS  Old session is revoked after password change
PASS  New session works
PASS  Old password no longer works
PASS  New password works
PASS  Logout without CSRF token rejected
PASS  Logout -> 200 and cookie cleared
PASS  Server-side session destroyed on logout (cookie replay fails)
PASS  Profile after logout -> 401
PASS  Admin lists accounts (3) without hashes/passwords
PASS  Admin search filters by VPN name
PASS  Admin POST with foreign Origin rejected (CSRF)
PASS  Admin disables account
PASS  Disabled account's existing session stops working
PASS  Disabled account cannot log in (403)
PASS  Admin enables account
PASS  Re-enabled account logs in again
PASS  Admin reset-password returns a new strong password once
PASS  Old password dead after admin reset
PASS  New reset password logs in
PASS  Admin reset revokes open sessions
PASS  Unlinked VPN users listed (none expected: all 3 linked)
PASS  Cannot create a 2nd account for the same VPN user (409)
PASS  Create for unknown VPN user -> 404
PASS  Delete without username confirmation rejected
PASS  Delete with wrong confirmation rejected
PASS  Delete with confirmation succeeds, VPN user kept
PASS  VPN user "alice" still exists after account deletion
PASS  Alice subscription link still works after account deletion
PASS  Deleted account cannot log in
PASS  Unlinked list now offers alice again
PASS  Admin re-creates account for existing VPN user
PASS  Fresh session valid
PASS  Session expires after TTL
PASS  Expired session cannot read profile (401)
PASS  After 5 failures even the CORRECT password is locked out (429 + Retry-After)
PASS  Lockout is per user+IP: other accounts unaffected
PASS  Dev-server log contains none of the generated passwords

85 passed, 0 failed
```

بررسی‌های جداگانه: روی HTTPS محلی هر دو Cookie (`pauth` و `my_sess`) با `HttpOnly; SameSite=Strict; Secure` صادر شدند؛ داشبورد با شمارنده‌ی `usage_<uuid>` که دستی در KV محلی نوشته شد (۱٫۵GB) مقدار درست نشان داد؛ خطای ورود در مرورگر فارسی نمایش داده شد؛ جدول مدیریت در موبایل به کارت تبدیل می‌شود.

## اجرا نشده / تأییدنشده (صادقانه)
- **Deploy واقعی روی Cloudflare و GitHub**: دسترسی به حساب‌ها نداشتم؛ فقط `wrangler deploy --dry-run` (bundle موفق، ۱٫۴MB gzip) اجرا شد.
- **خطای 1101 شما**: نسخه‌ی اصلی و نسخه‌ی اصلاح‌شده هر دو محلی بدون خطا اجرا شدند؛ علت 1101 روی حساب شما قابل بازتولید نبود (محتمل‌ترین علل: نبودن Binding، یا Deploy نسخه‌ی قدیمی). لاگ زنده: `npx wrangler tail`.
- محدودیت CPU پلن رایگان برای PBKDF2 با ۱۰۰٬۰۰۰ تکرار آزمایش نشد.
- ربات تلگرام، Gemini، Durable Object زنده (`LIVECTR`) و ترافیک واقعی VPN آزمایش نشدند.
- بارگذاری فونت Vazirmatn از CDN در محیط من مسدود بود (فونت جایگزین دیده شد)؛ روی گوشی/مرورگر واقعی آزمایش نشد.
- ساخت هم‌زمان حساب توسط چند مدیر (مسابقه‌ی KV) آزمایش نشد.
