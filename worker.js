// MASTER YOUSEF — binding diagnostic v4 (full config, tiny code). Shows what each binding does.
const esc = (s) => String(s).replace(/[<>&]/g, '');
async function t(name, fn) {
  try { return name + ': OK ' + esc(await fn()); } catch (e) { return name + ': FAIL ' + esc(e && (e.message || e)); }
}
export default {
  async fetch(req, env) {
    const out = [];
    out.push('env keys: ' + esc(Object.keys(env || {}).join(', ')));
    out.push(await t('KV get', async () => { return String(await env.KV.get('probe_k')); }));
    out.push(await t('KV put', async () => { await env.KV.put('probe_k', String(Date.now())); return 'written'; }));
    out.push(await t('DO call', async () => {
      const id = env.LIVECTR.idFromName('probe');
      const r = await env.LIVECTR.get(id).fetch('https://do/ping');
      return await r.text();
    }));
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#070505;color:#f0d060;font-family:sans-serif;padding:30px 16px;direction:ltr"><h2>MASTER YOUSEF - PROBE v4</h2><pre style="white-space:pre-wrap;word-break:break-word;color:#f5ecd6">' + out.join('\n') + '</pre></body>', { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  }
};
export class LiveCounter {
  constructor(state, env) { this.state = state; }
  async fetch() { return new Response('pong'); }
}
