// End-to-end tests against a running dev server (see scripts-dev.sh). Node >= 18.
//   BASE=http://localhost:8799 ADMIN_PASS=Test-Admin-Pass-2026 STATE_DIR=<persist dir> node test/run.mjs
const BASE = process.env.BASE || 'http://localhost:8799';
const ADMIN_PASS = process.env.ADMIN_PASS || 'Test-Admin-Pass-2026';
const STATE_DIR = process.env.STATE_DIR || '';
import fs from 'node:fs'; import path from 'node:path';
let pass = 0, fail = 0; const results = [];
function ok(name, cond, extra) { (cond ? pass++ : fail++); results.push((cond ? 'PASS' : 'FAIL') + '  ' + name + (cond ? '' : '   <-- ' + (extra || ''))); }
class Client {
  constructor() { this.jar = {}; this.csrf = ''; }
  async req(method, p, body, headers = {}) {
    const h = { ...headers };
    if (Object.keys(this.jar).length) h.cookie = Object.entries(this.jar).map(([k, v]) => k + '=' + v).join('; ');
    if (body !== undefined) h['content-type'] = 'application/json';
    const r = await fetch(BASE + p, { method, headers: h, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: 'manual' });
    const sc = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
    for (const c of sc) { const [kv] = c.split(';'); const i = kv.indexOf('='); const k = kv.slice(0, i), v = kv.slice(i + 1); if (/Max-Age=0/i.test(c)) delete this.jar[k]; else this.jar[k] = v; }
    const text = await r.text(); let j = null; try { j = JSON.parse(text); } catch (e) {}
    return { s: r.status, j, text, h: r.headers, sc };
  }
  post(p, b, extra) { return this.req('POST', p, b ?? {}, { ...(this.csrf ? { 'x-csrf-token': this.csrf } : {}), ...(extra || {}) }); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strong = (p) => p.length >= 16 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p);

const anon = new Client();
// 1. worker up
let r = await anon.req('GET', '/api/session'); ok('Worker runs, original /api/session answers', r.s === 200 && r.j && r.j.kvBound === true);
r = await anon.req('GET', '/account'); ok('/account serves login page (200 HTML, CSP nonce)', r.s === 200 && /text\/html/.test(r.h.get('content-type')) && /nonce-/.test(r.h.get('content-security-policy')));
ok('/account footer text appears exactly once', (r.text.match(/ساخته شده توسط MASTER YOUSEF/g) || []).length === 1);
ok('/account has no purple/blue brand colours or old brand names', !/vpistan|sukot|a855f7|7c3aed/i.test(r.text));
r = await anon.req('GET', '/'); ok('Admin page (original) serves 200', r.s === 200);
ok('Admin page: no "Sukot"/"VPISTAN" brand text left in served HTML', !/sukot|vpistan/i.test(r.text), (r.text.match(/.{30}(sukot|vpistan).{30}/ig) || []).slice(0, 3).join(' | '));
// 2. admin auth
const admin = new Client();
r = await admin.req('POST', '/api/login', { pass: 'SUKOT' }); ok('Default password "SUKOT" is rejected', r.s === 403);
r = await admin.req('POST', '/api/login', { pass: 'wrong-pass-xyz' }); ok('Wrong admin password rejected (401)', r.s === 401);
r = await admin.req('POST', '/api/login', { pass: ADMIN_PASS }); ok('Admin login with PANEL_PASS works', r.s === 200 && r.j && r.j.ok);
ok('Admin cookie hardened: HttpOnly + SameSite=Strict', r.sc.some((c) => /pauth=/.test(c) && /HttpOnly/i.test(c) && /SameSite=Strict/i.test(c)), JSON.stringify(r.sc));
// 3. admin API protection
r = await anon.req('GET', '/_my/api/accounts'); ok('GET /_my/api/accounts without admin -> 401', r.s === 401);
for (const p of ['create', 'disable', 'enable', 'delete']) { r = await anon.post('/_my/api/accounts/' + p, { id: 'x' }); ok('POST /_my/api/accounts/' + p + ' without admin -> 401', r.s === 401); }
r = await anon.post('/_my/api/account/reset-password', { id: 'x' }); ok('POST reset-password without admin -> 401', r.s === 401);
// 4. create VPN users via the ORIGINAL panel API -> auto account
const mk = async (name) => admin.req('POST', '/api/users', { name, quota: 5 * 1073741824, expiry: Date.now() + 30 * 86400000 });
r = await mk('alice'); const A = r.j && r.j.account; const aliceUser = r.j && r.j.user;
ok('Creating VPN user via panel returns auto-generated account credentials', r.s === 200 && A && A.username && A.password && A.loginUrl, JSON.stringify(r.j));
ok('Username unique-format + independent of VPN name/uuid/subToken', A && /^wolf-[a-z2-9]{6}$/.test(A.username) && !A.password.includes(aliceUser.uuid) && A.password !== aliceUser.subToken && A.username !== 'alice');
ok('Generated password is strong (>=16, mixed classes)', A && strong(A.password), A && A.password.length);
ok('Login URL points to /account', A && /\/account$/.test(A.loginUrl));
r = await mk('bob'); const B = r.j && r.j.account; const bobUser = r.j && r.j.user;
ok('Second account created with different username/password', B && B.username !== A.username && B.password !== A.password);
r = await admin.req('POST', '/api/users', { name: 'alice', quota: 1 }); ok('VPN user creation still rejects duplicate names (original behaviour preserved)', r.s === 400);
// legacy newproxy route
r = await admin.post('/_my/api/newproxy', { name: 'carol', days: 10, gb: 2 }); const C = r.j && r.j.account;
ok('/_my/api/newproxy also creates account + keeps uuid/subToken/subUrl', r.s === 200 && C && C.username && r.j.uuid && r.j.subToken && /\/sub\?token=/.test(r.j.subUrl), JSON.stringify(r.j));
// 5. passwords hashed in KV
if (STATE_DIR) {
  let blob = ''; const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else { try { blob += fs.readFileSync(p).toString('latin1'); } catch (e) {} } } };
  walk(STATE_DIR);
  ok('Plaintext passwords are NOT present anywhere in KV storage', !blob.includes(A.password) && !blob.includes(B.password) && !blob.includes(C.password));
  ok('KV account record holds PBKDF2-SHA256 hash + salt', /PBKDF2-SHA256/.test(blob) && /"iter":100000/.test(blob));
}
// 6. user login
const ua = new Client(), ub = new Client();
r = await ua.post('/_my/api/account/login', { username: A.username, password: A.password + 'x' }); ok('Wrong password rejected (401, generic message)', r.s === 401 && !/وجود ندارد/.test(r.text));
r = await ua.post('/_my/api/account/login', { username: 'no-such-user', password: 'whatever123' }); ok('Unknown username gives same generic 401', r.s === 401);
r = await ua.req('POST', '/_my/api/account/login', { username: A.username, password: A.password }, { origin: 'https://evil.example' }); ok('Login with foreign Origin rejected (CSRF)', r.s === 403);
r = await ua.post('/_my/api/account/login', { username: A.username, password: A.password });
ok('Correct login -> 200 + csrf token', r.s === 200 && r.j.ok && r.j.csrf);
ua.csrf = r.j.csrf;
ok('Session cookie: HttpOnly + SameSite=Strict + Max-Age', r.sc.some((c) => /^my_sess=/.test(c) && /HttpOnly/i.test(c) && /SameSite=Strict/i.test(c) && /Max-Age=\d+/.test(c)), JSON.stringify(r.sc));
ok('Raw password never appears in login response', !r.text.includes(A.password));
r = await ua.req('GET', '/_my/api/account/session'); ok('Session endpoint: authed', r.j && r.j.authed && r.j.username === A.username);
r = await ua.req('GET', '/_my/api/account/profile');
ok('Profile returns own real data (name, id, VPN, sub link)', r.s === 200 && r.j.username === A.username && r.j.vpn && r.j.vpn.name === 'alice' && r.j.vpn.subUrl.endsWith('/sub?token=' + aliceUser.subToken), JSON.stringify(r.j));
ok('Profile: quota 5GB, remaining = quota - used, status active', r.j.vpn.quota === 5 * 1073741824 && r.j.vpn.remaining === r.j.vpn.quota - r.j.vpn.used && r.j.vpn.status.code === 'active');
ok('Profile has account id + creation date', /^WLF-[A-Z2-9]{10}$/.test(r.j.accountId) && r.j.createdAt > 0);
r = await ua.req('GET', '/_my/api/account/qr'); ok('QR endpoint returns SVG of subscription link', r.s === 200 && /svg/.test(r.h.get('content-type')) && r.text.includes('<svg'));
fs.writeFileSync('/tmp/qr-alice.svg', r.text);
r = await anon.req('GET', '/sub?token=' + aliceUser.subToken); ok('Subscription link of the linked VPN user is served by the original panel', r.s === 200 && r.text.length > 20, 's=' + r.s);
// 7. real usage
if (STATE_DIR && process.env.USAGE_SEEDED === '1') {
  r = await ua.req('GET', '/_my/api/account/profile'); ok('Dashboard shows real usage_* KV counters (seeded 1GB+0.5GB)', r.j.vpn.used === 1610612736, 'used=' + r.j.vpn.used);
}
// 8. isolation
r = await ub.post('/_my/api/account/login', { username: B.username, password: B.password }); ub.csrf = r.j.csrf;
r = await ub.req('GET', '/_my/api/account/profile'); ok("User B sees only B's data (isolation)", r.j.username === B.username && r.j.vpn.name === 'bob' && !r.text.includes(aliceUser.subToken) && !r.text.includes(aliceUser.uuid));
r = await ub.req('GET', '/_my/api/account/profile?username=' + A.username + '&id=x'); ok('Query-string cannot select another account', r.j.username === B.username);
r = await ub.req('GET', '/_my/api/accounts'); ok('User session cannot call admin list API', r.s === 401);
r = await ub.post('/_my/api/accounts/delete', { id: 'x', confirmUsername: 'x' }); ok('User session cannot call admin delete API', r.s === 401);
r = await ub.post('/_my/api/account/reset-password', { id: 'x' }); ok('User session cannot call admin reset-password', r.s === 401);
r = await ub.req('GET', '/_my/accounts'); ok('Admin accounts page shell loads but its data API stays closed to users', r.s === 200);
// 9. change password
r = await ua.req('POST', '/_my/api/account/change-password', { currentPassword: A.password, newPassword: 'NewStrongPass-2026' }); ok('Change password without CSRF header -> 403', r.s === 403);
r = await ua.post('/_my/api/account/change-password', { currentPassword: 'wrong', newPassword: 'NewStrongPass-2026' }); ok('Change password with wrong current -> 403', r.s === 403);
r = await ua.post('/_my/api/account/change-password', { currentPassword: A.password, newPassword: 'short1' }); ok('Weak new password rejected (400)', r.s === 400);
r = await ua.post('/_my/api/account/change-password', { currentPassword: A.password, newPassword: 'onlylettersnodigits' }); ok('New password without digit rejected', r.s === 400);
const oldCookie = { ...ua.jar }; r = await ua.post('/_my/api/account/change-password', { currentPassword: A.password, newPassword: 'NewStrongPass-2026' });
ok('Change password success + new session issued', r.s === 200 && r.j.ok && r.j.csrf); ua.csrf = r.j.csrf;
const stale = new Client(); stale.jar = oldCookie; r = await stale.req('GET', '/_my/api/account/session'); ok('Old session is revoked after password change', r.j && r.j.authed === false);
r = await ua.req('GET', '/_my/api/account/session'); ok('New session works', r.j.authed === true);
const t1 = new Client(); r = await t1.post('/_my/api/account/login', { username: A.username, password: A.password }); ok('Old password no longer works', r.s === 401);
r = await t1.post('/_my/api/account/login', { username: A.username, password: 'NewStrongPass-2026' }); ok('New password works', r.s === 200);
// 10. logout
r = await ua.req('POST', '/_my/api/account/logout', {}); ok('Logout without CSRF token rejected', r.s === 403);
const cookieBefore = { ...ua.jar }; r = await ua.post('/_my/api/account/logout', {}); ok('Logout -> 200 and cookie cleared', r.s === 200 && !ua.jar.my_sess);
const re = new Client(); re.jar = cookieBefore; r = await re.req('GET', '/_my/api/account/session'); ok('Server-side session destroyed on logout (cookie replay fails)', r.j.authed === false);
r = await ua.req('GET', '/_my/api/account/profile'); ok('Profile after logout -> 401', r.s === 401);
// 11. admin management
r = await admin.req('GET', '/_my/api/accounts'); ok('Admin lists accounts (3) without hashes/passwords', r.s === 200 && r.j.accounts.length >= 3 && !/"pw"|"hash"|"salt"|password/i.test(r.text), r.text.slice(0, 200));
r = await admin.req('GET', '/_my/api/accounts?q=bob'); ok('Admin search filters by VPN name', r.j.accounts.length === 1 && r.j.accounts[0].vpnName === 'bob');
const aliceId = (await admin.req('GET', '/_my/api/accounts?q=alice')).j.accounts[0].id; const bobId = (await admin.req('GET', '/_my/api/accounts?q=bob')).j.accounts[0].id;
r = await admin.req('POST', '/_my/api/accounts/disable', { id: bobId }, { origin: 'https://evil.example' }); ok('Admin POST with foreign Origin rejected (CSRF)', r.s === 403);
const ubOld = { ...ub.jar };
r = await admin.post('/_my/api/accounts/disable', { id: bobId }); ok('Admin disables account', r.s === 200 && r.j.enabled === false);
r = await ub.req('GET', '/_my/api/account/profile'); ok("Disabled account's existing session stops working", r.s === 401);
r = await new Client().post('/_my/api/account/login', { username: B.username, password: B.password }); ok('Disabled account cannot log in (403)', r.s === 403);
r = await admin.post('/_my/api/accounts/enable', { id: bobId }); ok('Admin enables account', r.s === 200 && r.j.enabled === true);
r = await ub.post('/_my/api/account/login', { username: B.username, password: B.password }); ok('Re-enabled account logs in again', r.s === 200);
r = await admin.post('/_my/api/account/reset-password', { id: bobId }); const newB = r.j && r.j.credentials;
ok('Admin reset-password returns a new strong password once', r.s === 200 && newB && strong(newB.password) && newB.password !== B.password);
r = await new Client().post('/_my/api/account/login', { username: B.username, password: B.password }); ok('Old password dead after admin reset', r.s === 401);
r = await new Client().post('/_my/api/account/login', { username: B.username, password: newB.password }); ok('New reset password logs in', r.s === 200);
r = await ub.req('GET', '/_my/api/account/session'); ok('Admin reset revokes open sessions', r.j.authed === false);
// manual account for an existing VPN user (no account yet)
r = await admin.req('GET', '/_my/api/accounts'); ok('Unlinked VPN users listed (none expected: all 3 linked)', r.j.unlinked.length === 0 || r.j.unlinked.every((u) => u.name !== 'alice'));
r = await admin.post('/_my/api/accounts/create', { vpnUuid: aliceUser.uuid }); ok('Cannot create a 2nd account for the same VPN user (409)', r.s === 409);
r = await admin.post('/_my/api/accounts/create', { vpnUuid: 'no-such' }); ok('Create for unknown VPN user -> 404', r.s === 404);
// delete requires confirm and keeps VPN user
r = await admin.post('/_my/api/accounts/delete', { id: aliceId }); ok('Delete without username confirmation rejected', r.s === 400);
r = await admin.post('/_my/api/accounts/delete', { id: aliceId, confirmUsername: 'wrong' }); ok('Delete with wrong confirmation rejected', r.s === 400);
r = await admin.post('/_my/api/accounts/delete', { id: aliceId, confirmUsername: A.username }); ok('Delete with confirmation succeeds, VPN user kept', r.s === 200 && r.j.vpnUserKept === true);
r = await admin.req('GET', '/api/users'); ok('VPN user "alice" still exists after account deletion', r.j.users.some((u) => u.name === 'alice' && u.uuid === aliceUser.uuid));
r = await anon.req('GET', '/sub?token=' + aliceUser.subToken); ok('Alice subscription link still works after account deletion', r.s === 200);
r = await new Client().post('/_my/api/account/login', { username: A.username, password: 'NewStrongPass-2026' }); ok('Deleted account cannot log in', r.s === 401);
r = await admin.req('GET', '/_my/api/accounts'); ok('Unlinked list now offers alice again', r.j.unlinked.some((u) => u.name === 'alice'));
r = await admin.post('/_my/api/accounts/create', { vpnUuid: aliceUser.uuid }); const A2 = r.j && r.j.credentials; ok('Admin re-creates account for existing VPN user', r.s === 200 && A2 && A2.username !== A.username && strong(A2.password));
// 12. session expiry (SESSION_TTL_SECONDS=10 in dev script)
const ex = new Client(); r = await ex.post('/_my/api/account/login', { username: A2.username, password: A2.password }); ex.csrf = r.j.csrf;
r = await ex.req('GET', '/_my/api/account/session'); ok('Fresh session valid', r.j.authed === true);
await sleep(11000); r = await ex.req('GET', '/_my/api/account/session'); ok('Session expires after TTL', r.j.authed === false);
r = await ex.req('GET', '/_my/api/account/profile'); ok('Expired session cannot read profile (401)', r.s === 401);
// 13. brute-force lockout (LOGIN_MAX_FAILS=5)
const bf = new Client(); let last;
for (let i = 0; i < 5; i++) last = await bf.post('/_my/api/account/login', { username: C.username, password: 'bad-guess-' + i });
r = await bf.post('/_my/api/account/login', { username: C.username, password: C.password });
ok('After 5 failures even the CORRECT password is locked out (429 + Retry-After)', r.s === 429 && r.h.get('retry-after'), 's=' + r.s);
r = await new Client().post('/_my/api/account/login', { username: B.username, password: newB.password }); ok('Lockout is per user+IP: other accounts unaffected', r.s === 200);
// 14. logging hygiene: no secret appears in dev log
if (process.env.DEV_LOG && fs.existsSync(process.env.DEV_LOG)) { const lg = fs.readFileSync(process.env.DEV_LOG, 'utf8'); ok('Dev-server log contains none of the generated passwords', ![A.password, B.password, C.password, newB.password, A2.password, 'NewStrongPass-2026'].some((x) => lg.includes(x))); }
console.log(results.join('\n')); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
