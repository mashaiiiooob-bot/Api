# Api

Gemini API Proxy using Cloudflare Workers and GitHub Actions.

## Cloudflare setup

1. Create a Cloudflare account.
2. Install Wrangler and login.
3. Deploy the Worker:

   npm install -g wrangler
   wrangler login
   wrangler deploy

4. Add Worker secrets:

   wrangler secret put GEMINI_API_KEY
   wrangler secret put PROXY_TOKEN

5. Enter a strong random token for PROXY_TOKEN.

## GitHub Secrets

Add these repository secrets:

- GEMINI_PROXY_URL: deployed Worker URL
- GEMINI_PROXY_TOKEN: same token configured in Cloudflare

## Test

Go to Actions → Gemini API Test → Run workflow.

Choose prompt and model.

The actual Gemini API key stays inside Cloudflare Worker secrets.
