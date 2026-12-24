// MASTER YOUSEF — minimal probe v3 (no bindings, no Durable Objects).
export default {
  async fetch() {
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#070505;color:#f0d060;font-family:sans-serif;text-align:center;padding:60px 16px"><h1>MASTER YOUSEF</h1><p>PROBE OK v3 - minimal config works</p></body>', { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  }
};
