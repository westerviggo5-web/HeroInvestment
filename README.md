# Heroinvestment — Cloudflare Pages starter

A responsive Swedish-language educational market dashboard with TradingView embeds, a browser-local watchlist, and an optional Gemini AI endpoint.

## Included

- `index.html` — dashboard, technical analysis, discovery, stock/fund research, watchlist, company overview, AI chat UI.
- `functions/api/ai.js` — optional Cloudflare Pages Function that calls Gemini server-side.
- `_routes.json` — routes only `/api/*` to the Function so ordinary static files remain static assets.

## Important deployment choice

To use the Gemini endpoint, deploy with **Git integration** (GitHub) or Wrangler. Cloudflare's dashboard drag-and-drop Direct Upload does not compile a `/functions` directory. Also, Cloudflare says a Direct Upload project cannot later be switched to Git integration. Since this project includes an API route, choose Git integration from the start.

## Deploy with GitHub + Cloudflare Pages

1. Create a GitHub repository named `heroinvestment`.
2. Upload the contents of this folder to the repository root. Make sure `index.html`, `_routes.json`, and the `functions` folder are at the root.
3. In Cloudflare, open **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
4. Select the repository. For a plain HTML site, leave the build command empty and set the build output directory to `/` (or `.` if the dashboard requires a relative path).
5. Deploy. Your free address will look like `https://PROJECT-NAME.pages.dev` if the name is available.

## Enable Gemini later

The AI screen is included, but the API route is deliberately **disabled by default**. Do not enable it or add a Gemini key until request protection (for example, Turnstile plus server-side rate limiting) has been configured. Otherwise, other visitors could repeatedly call the public endpoint and use your API quota.

After protection is configured:

1. Create/use a Gemini API key only if permitted by the relevant account terms. Check current Google AI Studio terms and quota; API usage may have separate limits or charges.
2. In Cloudflare, open your Pages project settings and add `GEMINI_API_KEY` as an encrypted **secret**.
3. Set `AI_ENDPOINT_ENABLED` to `true` only after the request-protection checks are in place.
4. Redeploy. The browser calls `/api/ai`; the API key remains on the server and is never placed in `index.html`.

Do not paste an API key into the website code, GitHub repository, browser console, or chat.

## Notes

- TradingView widgets require an internet connection and are subject to TradingView's availability, exchange coverage, data delays, and terms.
- The watchlist is stored in the visitor's browser using `localStorage`; it is not an account or brokerage portfolio and does not sync across devices.
- The AI endpoint provides general educational explanations only. It does not have a live market-data feed and must not invent current prices or news.
- No brokerage, order execution, payment, user account, or portfolio synchronization is included.
