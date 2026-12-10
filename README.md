# Brilliance Analytics: live website and back end

Private. Cloudflare publishes from this repo.

- worker/ : the back end (Cloudflare Worker brillianceanalytics-mail). Same file as BRILLIANCE-ANALYTICS-WORKER.txt.
- site/public/ : the website (Cloudflare Worker brillianceanalytics-site). Same files as BRILLIANCE-ANALYTICS-SITE.zip.

Branches
- main = LIVE. Cloudflare deploys main automatically.
- preview = a build waiting for Krisstael's check. Cloudflare uploads it as a preview version only; it does not go live.

Rule (W-136): nothing reaches main without Krisstael's explicit go for that build.
The build kit (tests, translations, tools) stays in BRILLIANCE-ANALYTICS-BUILD-KIT.zip, not here.
No passwords or keys in this repo: they live in the Cloudflare dashboard.

Linked to Cloudflare Workers Builds on Dec 10 2026 (root directories: worker, site).
