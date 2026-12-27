# Mukoto

Shops, errands and maps in one web app. `index.html` is the whole app. `crm.html` is the admin page. `server/` is the API.

Opened on its own (as on a static host), the app keeps everything on one phone. When `/api/health` answers, it switches to shared accounts, shops, orders, errands and billing.

## Put it live on Cloudflare

1. Create a Postgres database (Neon works) and copy its connection string.
2. In the `server` folder: `npm install`, then `DATABASE_URL=... npm run migrate`
3. In Cloudflare, make a Worker from this repository, with `server` as its root directory. Build command `npm run build`, deploy command `npx wrangler deploy`.
4. Add these secrets to the Worker:

| Name | Needed | What it is |
|---|---|---|
| `DATABASE_URL` | Yes | The Postgres connection string |
| `DATA_KEY` | For runners | Long random text. Encrypts ID documents. If it is lost, they cannot be read again |
| `ADMIN_SETUP_KEY` | Once | Lets the first person at `/crm` become administrator |
| `PAYNOW_ID`, `PAYNOW_KEY` | For online payment | From your Paynow account. Without them, shops send a payment reference and staff confirm it |
| `TIKTOK_KEY`, `TIKTOK_SECRET` | For automatic TikTok videos | From an approved TikTok developer app |

## Tests

`TEST_DATABASE_URL=postgres://... npm test` (in `server`) runs the billing, order, errand and identity tests. It erases that database first, so never point it at a real one.
