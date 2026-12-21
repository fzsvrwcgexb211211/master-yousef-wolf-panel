# API

All bodies are JSON (`Content-Type: application/json`). Errors: `{"error":"<Persian message>"}`.
POSTs require a same-origin `Origin` header (browsers send it). Responses are `Cache-Control: no-store`.

## User session APIs (cookie `my_sess`)
| Method & path | Auth | Description |
|---|---|---|
| `POST /_my/api/account/login` `{username,password}` | – | 200 `{ok,csrf}` + cookie; 401 wrong; 403 disabled; 429 locked (`Retry-After`) |
| `GET /_my/api/account/session` | – | `{authed,username,csrf}` |
| `POST /_my/api/account/logout` | session + `X-CSRF-Token` | destroys server-side session |
| `GET /_my/api/account/profile` | session | own account + VPN data (quota/used/remaining/expiry/status/subUrl) |
| `GET /_my/api/account/qr` | session | SVG QR of the subscription link |
| `POST /_my/api/account/change-password` `{currentPassword,newPassword}` | session + `X-CSRF-Token` | min 10 chars, letter+digit; revokes other sessions, issues a new one |

## Admin APIs (original panel admin cookie `pauth`)
| Method & path | Description |
|---|---|
| `GET /_my/api/accounts?q=` | accounts (no secrets) + VPN users without account (`unlinked`) |
| `POST /_my/api/accounts/create` `{vpnUuid}` | creates account; returns `credentials` once |
| `POST /_my/api/accounts/disable` / `enable` `{id}` | toggles account |
| `POST /_my/api/accounts/delete` `{id,confirmUsername}` | deletes the account only; VPN user kept |
| `POST /_my/api/account/reset-password` `{id}` | new random password returned once; sessions revoked |

Auto-creation: `POST /api/users` (panel) and `POST /_my/api/newproxy` add an `account` object (`username,password,loginUrl`) to their response.

## KV keys
`accounts_index` (no secrets) · `acct:<id>` (hash record) · `sess:<sha256>` · `rl:*` (throttle). Existing keys `panel_users`, `panel_settings`, `usage_<uuid>` are only read.
