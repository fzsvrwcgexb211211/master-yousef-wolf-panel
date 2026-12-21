#!/usr/bin/env bash
# Local dev/test server (Miniflare local KV; nothing touches Cloudflare). Usage: ./scripts-dev.sh <persist-dir>
exec npx wrangler dev --local --port 8799 --persist-to "${1:-.wrangler/state}" \
  --var PANEL_PASS:Test-Admin-Pass-2026 --var PUBLIC_URL:panel.example.test \
  --var SESSION_TTL_SECONDS:10 --var LOGIN_MAX_FAILS:5 --var LOGIN_LOCK_SECONDS:60
