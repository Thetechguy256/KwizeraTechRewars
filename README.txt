KWIZERATECH REWARDS — STARTER WEBSITE

Files:
- index.html: page structure
- style.css: mobile-first styling
- app.js: demo interactions and X URL format check
- config.js: campaign X post URL

IMPORTANT BEFORE PUBLISHING
1. Open config.js and replace campaignPostUrl with the exact X promotional post you want users to repost.
2. The current page is a front-end demo. "I followed" and "I joined" are self-confirmations only.
3. The repost URL is format-checked in the browser but is NOT verified against X.
4. Do not put a Telegram bot token, X API secret, database password, or other secret in these files.
5. For real verification, add a server-side API:
   - Telegram: use your bot token on the server to check channel membership (bot must be an administrator in the channel).
   - X: use an authorized X API integration where available, or use manual review. Do not promise automatic repost verification without confirming the API access and permissions.
   - Save submissions securely, rate-limit requests, and add privacy/terms pages.
6. The demo unlock button opens https://aifreeforever.com/ after the three front-end tasks are marked complete. This does not verify the third-party offer or guarantee eligibility. Check the provider's terms before promoting it.

DEPLOY TO VERCEL
1. Create a GitHub repository and upload these four files to its root.
2. In Vercel, choose Add New > Project and import that GitHub repository.
3. For this static site, leave framework preset as Other and build/output settings blank; deploy.
4. Vercel will provide a .vercel.app address.

This starter does not collect passwords, one-time codes, or payment-card details.


Repost task update: the repost URL field has been removed. Visitors open the campaign post and tap 'I reposted' to self-confirm. This does not independently verify an X repost.
