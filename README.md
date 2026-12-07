# Avanta website (static HTML)

Plain HTML, CSS and JS. No build step. Works as is on GitHub Pages.

## Deploy on GitHub Pages
1. Create a new repository on GitHub (for example `avanta-website`). Public repos work on the free plan.
2. Upload everything in this folder to the repository root (index.html must be at the top level, with the `css`, `js` and `assets` folders and the hidden `.nojekyll` file). On github.com: Add file > Upload files, drag the contents in, then Commit.
3. Open Settings > Pages. Under Build and deployment choose Source: Deploy from a branch, Branch: `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/avanta-website/`.

All links and file paths are relative, so the site works both at that address and on a custom domain.

## Custom domain
1. Buy the domain, then in Settings > Pages enter it under Custom domain and Save. GitHub adds a `CNAME` file for you.
2. At your registrar add DNS records: for `www`, a CNAME to `YOUR-USERNAME.github.io`; for the root domain, four A records to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153 (check GitHub's current docs).
3. Tick Enforce HTTPS once it becomes available.

## Before launch
- Contact details (phone, email) are set in index.html, about.html, contact.html, 404.html and `CONTACT_EMAIL` in js/main.js.
- Contact form: GitHub Pages has no server. To log leads in Google Sheets follow `google-sheets/SETUP.md` and paste the web app URL into `SHEETS_ENDPOINT` in `js/main.js`. (`FORM_ENDPOINT` and `CONTACT_EMAIL` are alternatives/fallbacks.)
- Canon, Brother, Ricoh, Crucial, D-Link and APC show as text names. Add their official SVG logos when available.
- Once the domain is final, add canonical and sitemap links, and an `og:image` for link previews.

## Files
index.html, about.html, contact.html, 404.html (shown by GitHub Pages for unknown URLs), robots.txt, css/style.css, js/main.js, assets/ (logos and icons).
