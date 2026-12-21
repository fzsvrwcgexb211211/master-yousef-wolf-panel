// MASTER YOUSEF WOLF PANEL — account system (user login, dashboard, admin management)
// Kept separate from the original worker core so the VPN logic is untouched.
// Storage (KV binding "KV"):
//   accounts_index  -> { v:1, items:[ {id,username,vpnUuid,vpnName,createdAt,enabled} ] }  (no secrets)
//   acct:<id>       -> { id, username, vpnUuid, enabled, pw:{alg,iter,salt,hash}, pwChangedAt }
//   sess:<sha256>   -> { aid, csrf, iat, exp }   (TTL)
//   rl:<sha256>     -> { n, until }              (TTL, login throttling)
import qrcode from 'qrcode-generator';
import { loginPageHTML, adminPageHTML } from './ui/pages.js';

const enc = new TextEncoder();
const JSON_H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
export const INDEX_KEY = 'accounts_index';
const COOKIE = 'my_sess';

// ---------- small utils ----------
const b64 = (u8) => { let s = ''; for (const c of u8) s += String.fromCharCode(c); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const hex = (u8) => [...u8].map((x) => x.toString(16).padStart(2, '0')).join('');
function rndBytes(n) { const u = new Uint8Array(n); crypto.getRandomValues(u); return u; }
function rndInt(max) { // unbiased
  const lim = Math.floor(0x100000000 / max) * max; const b = new Uint32Array(1);
  do { crypto.getRandomValues(b); } while (b[0] >= lim);
  return b[0] % max;
}
async function sha256hex(s) { return hex(new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)))); }
function safeEq(a, b) {
  a = String(a); b = String(b); let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}
const num = (v, d, lo, hi) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
const cfg = (env) => ({
  iter: num(env.PBKDF2_ITER, 100000, 1000, 100000), // Workers Web Crypto caps PBKDF2 at 100000
  sessionTtl: num(env.SESSION_TTL_SECONDS, 86400, 5, 2592000),
  maxFails: num(env.LOGIN_MAX_FAILS, 5, 1, 50),
  lockSec: num(env.LOGIN_LOCK_SECONDS, 900, 5, 86400),
});
export function json(obj, status = 200, extra) { return new Response(JSON.stringify(obj), { status, headers: { ...JSON_H, ...(extra || {}) } }); }
const err = (m, s = 400, extra) => json({ error: m }, s, extra);
async function body(req) { try { const t = await req.text(); if (t.length > 8192) return {}; return JSON.parse(t) || {}; } catch (e) { return {}; } }
const isHttps = (url) => new URL(url).protocol === 'https:';

// ---------- KV ----------
async function kget(env, k) { try { const v = await env.KV.get(k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } }
async function kput(env, k, v, ttl) { await env.KV.put(k, JSON.stringify(v), ttl ? { expirationTtl: Math.max(60, ttl) } : undefined); }
async function getIndex(env) { const i = await kget(env, INDEX_KEY); return i && Array.isArray(i.items) ? i : { v: 1, items: [] }; }
const putIndex = (env, i) => kput(env, INDEX_KEY, i);
async function vpnUsers(env) { const u = await kget(env, 'panel_users'); return (u && Array.isArray(u.users)) ? u.users : []; }
async function vpnUsage(env, uuid) { const u = await kget(env, 'usage_' + uuid); return { up: (u && u.up) || 0, down: (u && u.down) || 0 }; }

// ---------- passwords ----------
async function pbkdf2(pw, salt, iter) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, k, 256));
}
export async function hashPassword(pw, env) {
  const iter = cfg(env).iter; const salt = rndBytes(16);
  return { alg: 'PBKDF2-SHA256', iter, salt: b64(salt), hash: b64(await pbkdf2(pw, salt, iter)) };
}
async function verifyPassword(pw, rec) {
  if (!rec || !rec.salt) return false;
  const h = await pbkdf2(pw, unb64(rec.salt), rec.iter);
  return safeEq(b64(h), rec.hash);
}
const DUMMY = { alg: 'PBKDF2-SHA256', iter: 100000, salt: b64(new Uint8Array(16)), hash: 'x' };
const LOWER = 'abcdefghjkmnpqrstuvwxyz', UPPER = 'ABCDEFGHJKMNPQRSTUVWXYZ', DIGIT = '23456789', SYM = '@#%*+=?-_';
export function genPassword(len = 16) {
  const all = LOWER + UPPER + DIGIT + SYM; const out = [LOWER, UPPER, DIGIT, SYM].map((s) => s[rndInt(s.length)]);
  while (out.length < len) out.push(all[rndInt(all.length)]);
  for (let i = out.length - 1; i > 0; i--) { const j = rndInt(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out.join('');
}
function checkNewPassword(p) {
  if (typeof p !== 'string' || p.length < 10) return 'رمز جدید باید حداقل ۱۰ کاراکتر باشد';
  if (p.length > 128) return 'رمز جدید بیش از حد طولانی است';
  if (!/[A-Za-z]/.test(p) || !/[0-9]/.test(p)) return 'رمز باید شامل حرف و عدد باشد';
  return '';
}
const UN_CH = 'abcdefghjkmnpqrstuvwxyz23456789';
function genUsername(taken) {
  for (let t = 0; t < 50; t++) { let s = 'wolf-'; for (let i = 0; i < 6; i++) s += UN_CH[rndInt(UN_CH.length)]; if (!taken.has(s)) return s; }
  throw new Error('username_exhausted');
}
function genId() { let s = 'WLF-'; for (let i = 0; i < 10; i++) s += 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[rndInt(31)]; return s; }

// ---------- account CRUD ----------
export function loginUrl(env, reqUrl) { const u = new URL(reqUrl); return 'https://' + (env.PUBLIC_URL || u.host).replace(/^https?:\/\//, '').replace(/\/+$/, '') + '/account'; }
// Creates an account linked to a VPN user (by uuid). Returns {account, credentials} — password shown to caller only once.
export async function createAccount(env, vpnUser, reqUrl) {
  if (!env.KV) throw new Error('KV_NOT_BOUND');
  const idx = await getIndex(env);
  if (idx.items.some((a) => a.vpnUuid === vpnUser.uuid)) { const e = new Error('این کاربر VPN قبلاً حساب دارد'); e.code = 'dup'; throw e; }
  const username = genUsername(new Set(idx.items.map((a) => a.username)));
  const password = genPassword(16);
  const id = genId(); const now = Date.now();
  const rec = { id, username, vpnUuid: vpnUser.uuid, enabled: true, pw: await hashPassword(password, env), pwChangedAt: now };
  await kput(env, 'acct:' + id, rec);
  idx.items.push({ id, username, vpnUuid: vpnUser.uuid, vpnName: vpnUser.name, createdAt: now, enabled: true });
  await putIndex(env, idx);
  return { account: { id, username, createdAt: now, enabled: true, vpnName: vpnUser.name }, credentials: { username, password, loginUrl: loginUrl(env, reqUrl) } };
}

// ---------- sessions ----------
function cookieStr(token, ttl, secure) { return COOKIE + '=' + token + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + ttl + (secure ? '; Secure' : ''); }
const clearCookie = (secure) => COOKIE + '=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0' + (secure ? '; Secure' : '');
function getCookie(req, name) { const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([A-Za-z0-9_-]+)')); return m ? m[1] : ''; }
async function startSession(env, aid) {
  const token = b64(rndBytes(32)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const csrf = hex(rndBytes(16)); const c = cfg(env); const now = Date.now();
  await kput(env, 'sess:' + (await sha256hex(token)), { aid, csrf, iat: now, exp: now + c.sessionTtl * 1000 }, c.sessionTtl);
  return { token, csrf, ttl: c.sessionTtl };
}
// Returns {sess, rec} or null. Validates expiry, account existence/enabled, and password-change revocation.
async function loadSession(req, env) {
  const t = getCookie(req, COOKIE); if (!t || !env.KV) return null;
  const key = 'sess:' + (await sha256hex(t)); const s = await kget(env, key);
  if (!s || s.exp < Date.now()) return null;
  const rec = await kget(env, 'acct:' + s.aid);
  if (!rec || !rec.enabled || s.iat < (rec.pwChangedAt || 0)) return null;
  return { sess: s, rec, key };
}
function sameOrigin(req) {
  const o = req.headers.get('origin'); if (!o) return (req.headers.get('sec-fetch-site') || 'same-origin') !== 'cross-site';
  try { return new URL(o).host === new URL(req.url).host; } catch (e) { return false; }
}
const isJson = (req) => (req.headers.get('content-type') || '').toLowerCase().includes('application/json');

// ---------- login throttling ----------
async function throttleState(env, keys) {
  for (const k of keys) { const r = await kget(env, k.key); if (r && r.until > Date.now() && r.n >= k.max) return Math.ceil((r.until - Date.now()) / 1000); }
  return 0;
}
async function bumpFail(env, keys, lockSec) {
  for (const k of keys) { const r = (await kget(env, k.key)) || { n: 0, until: 0 }; r.n = (r.until > Date.now() ? r.n : 0) + 1; r.until = Date.now() + lockSec * 1000; await kput(env, k.key, r, lockSec); }
}

// ---------- profile ----------
function vpnStatus(u, used) {
  const now = Date.now();
  if (u.enabled === false) return { code: 'disabled', label: 'غیرفعال' };
  if (u.expiry && now >= u.expiry) return { code: 'expired', label: 'منقضی‌شده' };
  if (u.quota > 0 && used >= u.quota) return { code: 'quota', label: 'حجم تمام شده' };
  return { code: 'active', label: 'فعال' };
}
async function vpnView(env, reqUrl, uuid) {
  const u = (await vpnUsers(env)).find((x) => x.uuid === uuid); if (!u) return null;
  const us = await vpnUsage(env, uuid); const used = us.up + us.down; const st = vpnStatus(u, used);
  return { name: u.name, quota: u.quota || 0, used, remaining: u.quota > 0 ? Math.max(0, u.quota - used) : null, expiry: u.expiry || 0, status: st, subToken: u.subToken,
    subUrl: 'https://' + (env.PUBLIC_URL || new URL(reqUrl).host).replace(/^https?:\/\//, '').replace(/\/+$/, '') + '/sub?token=' + u.subToken };
}

// ---------- router ----------
// ctx2.isAdmin(): async () => boolean (original panel admin session)
export async function handleAccountRoute(req, env, ctx, ctx2) {
  const url = new URL(req.url); const p = url.pathname; const m = req.method; const secure = isHttps(req.url);
  const isAcct = p.startsWith('/_my/api/account/'), isAccts = p === '/_my/api/accounts' || p.startsWith('/_my/api/accounts/');
  if (p === '/account' || p === '/account/') return m === 'GET' ? page(loginPageHTML) : err('method', 405);
  if (p === '/_my/accounts') return m === 'GET' ? page(adminPageHTML) : err('method', 405);
  if (!isAcct && !isAccts) return null;
  if (!env.KV) return err('KV به ورکر متصل نیست', 503);

  // ----- user API -----
  if (p === '/_my/api/account/login' && m === 'POST') {
    if (!isJson(req) || !sameOrigin(req)) return err('درخواست نامعتبر', 403);
    const b = await body(req); const un = String(b.username || '').trim().toLowerCase().slice(0, 64); const pw = String(b.password || '').slice(0, 256);
    if (!un || !pw) return err('نام کاربری و رمز عبور را وارد کنید', 400);
    const c = cfg(env); const ip = req.headers.get('cf-connecting-ip') || 'local';
    const keys = [{ key: 'rl:u:' + (await sha256hex(un + '|' + ip)), max: c.maxFails }, { key: 'rl:ip:' + (await sha256hex(ip)), max: c.maxFails * 4 }];
    const wait = await throttleState(env, keys);
    if (wait) return err('تلاش ناموفق زیاد؛ ' + Math.ceil(wait / 60) + ' دقیقه بعد دوباره امتحان کنید', 429, { 'retry-after': String(wait) });
    const idx = await getIndex(env); const item = idx.items.find((a) => a.username === un);
    const rec = item ? await kget(env, 'acct:' + item.id) : null;
    const ok = await verifyPassword(pw, rec ? rec.pw : DUMMY);
    if (!rec || !ok) { await bumpFail(env, keys, c.lockSec); return err('نام کاربری یا رمز عبور اشتباه است', 401); }
    if (!rec.enabled) return err('این حساب غیرفعال شده است؛ با پشتیبانی تماس بگیرید', 403);
    await env.KV.delete(keys[0].key);
    const s = await startSession(env, rec.id);
    return json({ ok: true, csrf: s.csrf }, 200, { 'set-cookie': cookieStr(s.token, s.ttl, secure) });
  }
  if (p === '/_my/api/account/session' && m === 'GET') {
    const s = await loadSession(req, env);
    return s ? json({ authed: true, username: s.rec.username, csrf: s.sess.csrf }) : json({ authed: false });
  }
  if (p === '/_my/api/account/logout' && m === 'POST') {
    const s = await loadSession(req, env);
    if (s) { if (!sameOrigin(req) || !safeEq(req.headers.get('x-csrf-token') || '', s.sess.csrf)) return err('درخواست نامعتبر', 403); await env.KV.delete(s.key); }
    return json({ ok: true }, 200, { 'set-cookie': clearCookie(secure) });
  }
  if (p === '/_my/api/account/profile' && m === 'GET') {
    const s = await loadSession(req, env); if (!s) return err('نشست معتبر نیست؛ دوباره وارد شوید', 401);
    const vpn = await vpnView(env, req.url, s.rec.vpnUuid);
    const idx = await getIndex(env); const it = idx.items.find((a) => a.id === s.rec.id) || {};
    return json({ username: s.rec.username, accountId: s.rec.id, enabled: s.rec.enabled, createdAt: it.createdAt || 0, vpn, vpnMissing: !vpn });
  }
  if (p === '/_my/api/account/qr' && m === 'GET') {
    const s = await loadSession(req, env); if (!s) return err('unauthorized', 401);
    const v = await vpnView(env, req.url, s.rec.vpnUuid); if (!v) return err('سرویس VPN یافت نشد', 404);
    const q = qrcode(0, 'M'); q.addData(v.subUrl); q.make();
    return new Response(q.createSvgTag({ cellSize: 6, margin: 3, scalable: true }), { headers: { 'content-type': 'image/svg+xml', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
  }
  if (p === '/_my/api/account/change-password' && m === 'POST') {
    const s = await loadSession(req, env); if (!s) return err('نشست معتبر نیست؛ دوباره وارد شوید', 401);
    if (!isJson(req) || !sameOrigin(req) || !safeEq(req.headers.get('x-csrf-token') || '', s.sess.csrf)) return err('درخواست نامعتبر', 403);
    const b = await body(req); const cur = String(b.currentPassword || ''), nw = String(b.newPassword || '');
    if (!(await verifyPassword(cur, s.rec.pw))) return err('رمز فعلی اشتباه است', 403);
    const bad = checkNewPassword(nw); if (bad) return err(bad, 400);
    if (nw === cur) return err('رمز جدید باید با رمز فعلی متفاوت باشد', 400);
    s.rec.pw = await hashPassword(nw, env); s.rec.pwChangedAt = Date.now() + 1;
    await kput(env, 'acct:' + s.rec.id, s.rec);
    await env.KV.delete(s.key);
    await new Promise((r) => setTimeout(r, 2)); // ensure new session iat > pwChangedAt
    const ns = await startSession(env, s.rec.id);
    return json({ ok: true, csrf: ns.csrf }, 200, { 'set-cookie': cookieStr(ns.token, ns.ttl, secure) });
  }

  // ----- admin API -----
  if (!(await ctx2.isAdmin())) return err('unauthorized', 401);
  if (m === 'POST' && (!isJson(req) || !sameOrigin(req))) return err('درخواست نامعتبر', 403);

  if (p === '/_my/api/accounts' && m === 'GET') {
    const q = (url.searchParams.get('q') || '').toLowerCase().trim();
    const idx = await getIndex(env); const users = await vpnUsers(env); const now = Date.now();
    const linked = new Set(idx.items.map((a) => a.vpnUuid));
    const items = [];
    for (const a of idx.items) {
      const u = users.find((x) => x.uuid === a.vpnUuid);
      if (q && !(a.username.includes(q) || (a.vpnName || '').toLowerCase().includes(q) || a.id.toLowerCase().includes(q))) continue;
      let vpn = null;
      if (u) { const us = await vpnUsage(env, u.uuid); const used = us.up + us.down; vpn = { name: u.name, quota: u.quota || 0, used, expiry: u.expiry || 0, status: vpnStatus(u, used) }; }
      items.push({ id: a.id, username: a.username, createdAt: a.createdAt, enabled: a.enabled, vpnName: a.vpnName, vpnMissing: !u, vpn });
    }
    const unlinked = users.filter((u) => !linked.has(u.uuid)).map((u) => ({ uuid: u.uuid, name: u.name }));
    return json({ accounts: items.sort((x, y) => y.createdAt - x.createdAt), unlinked, total: idx.items.length, serverTime: now });
  }
  if (p === '/_my/api/accounts/create' && m === 'POST') {
    const b = await body(req); const users = await vpnUsers(env);
    const u = users.find((x) => x.uuid === b.vpnUuid);
    if (!u) return err('کاربر VPN یافت نشد', 404);
    try { return json({ ok: true, ...(await createAccount(env, u, req.url)) }); }
    catch (e) { return err(e.code === 'dup' ? e.message : 'ساخت حساب ناموفق بود', e.code === 'dup' ? 409 : 500); }
  }
  const mut = p.match(/^\/_my\/api\/accounts\/(enable|disable|delete)$/);
  if (mut && m === 'POST') {
    const b = await body(req); const idx = await getIndex(env); const i = idx.items.findIndex((a) => a.id === b.id);
    if (i < 0) return err('حساب یافت نشد', 404);
    const it = idx.items[i];
    if (mut[1] === 'delete') {
      if (String(b.confirmUsername || '') !== it.username) return err('برای حذف، نام کاربری حساب را دقیقاً تأیید کنید', 400);
      await env.KV.delete('acct:' + it.id); idx.items.splice(i, 1); await putIndex(env, idx); // VPN user is NOT touched
      return json({ ok: true, deleted: it.id, vpnUserKept: true });
    }
    const rec = await kget(env, 'acct:' + it.id); if (!rec) return err('رکورد حساب یافت نشد', 404);
    rec.enabled = mut[1] === 'enable'; it.enabled = rec.enabled;
    await kput(env, 'acct:' + it.id, rec); await putIndex(env, idx);
    return json({ ok: true, id: it.id, enabled: rec.enabled });
  }
  if (p === '/_my/api/account/reset-password' && m === 'POST') {
    const b = await body(req); const idx = await getIndex(env); const it = idx.items.find((a) => a.id === b.id);
    if (!it) return err('حساب یافت نشد', 404);
    const rec = await kget(env, 'acct:' + it.id); if (!rec) return err('رکورد حساب یافت نشد', 404);
    const password = genPassword(16);
    rec.pw = await hashPassword(password, env); rec.pwChangedAt = Date.now();
    await kput(env, 'acct:' + it.id, rec);
    return json({ ok: true, credentials: { username: it.username, password, loginUrl: loginUrl(env, req.url) } });
  }
  return err('not found', 404);
}

function page(fn) {
  const nonce = b64(rndBytes(16));
  const csp = "default-src 'none'; img-src 'self' data:; style-src 'nonce-" + nonce + "' https://cdn.jsdelivr.net; font-src https://cdn.jsdelivr.net; script-src 'nonce-" + nonce + "'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
  return new Response(fn(nonce), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'content-security-policy': csp, 'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY', 'referrer-policy': 'no-referrer' } });
}
