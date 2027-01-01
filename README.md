# Beyond Seoul (site3) — Busan · Jeju · Gangneung

English niche travel site about regional Korea beyond Seoul.
This folder is the repository root for GitHub Pages (static HTML/CSS/JS,
no build step).

**Current state: pre-launch.** Every page carries
`<meta name="robots" content="noindex, nofollow">`, `robots.txt` disallows
all crawlers, and all absolute URLs use the `https://example.com`
placeholder. Do not deploy publicly until the checklist below is done.

## Structure

```
index.html                              Home + category filter (Busan/Jeju/Gangneung)
articles/busan-2-day-itinerary.html     Guide: Busan in 2 days
articles/jeju-without-a-car.html        Guide: Jeju without a rental car
privacy.html / about.html / contact.html / terms.html
css/style.css                           Sand-white / ocean theme
js/config.js                            SITE_URL, GA4, AdSense placeholders
js/main.js                              Category filter
images/*.webp                           Wikimedia Commons photos (see CREDITS.md)
sitemap.xml / rss.xml / robots.txt / ads.txt
CREDITS.md                              Photo sources and licenses
```

## Domain connection checklist

Work through this list in order when a real domain is connected.
Search-and-replace across the whole folder; do not edit page by page.

- [ ] **SITE_URL** — Replace every `https://example.com` with the real
      domain (e.g. `https://yourdomain.com`, no trailing slash) in:
      all `*.html` (canonical, Open Graph, Twitter Card, JSON-LD),
      `sitemap.xml`, `rss.xml`, and `js/config.js` (`SITE_URL`).
      Verify with: `grep -rn "example.com" .` — only the contact email
      `contact@example.com` may remain until the next step.
- [ ] **Contact email** — Replace `contact@example.com` with a real
      monitored address in `contact.html`, `privacy.html`, `terms.html`,
      and the article "keep planning" links if changed.
- [ ] **GA4** — Create the GA4 property, replace `G-XXXXXXXXXX` with the
      real measurement ID in `js/config.js` and in every HTML head, then
      uncomment the gtag snippet in each HTML file.
- [ ] **ads.txt / AdSense** — After AdSense approval, replace
      `pub-XXXXXXXXXXXXXXXX` with the real publisher ID in `ads.txt` and
      `js/config.js`, and remove the leading `# ` in `ads.txt` so the
      `google.com, pub-..., DIRECT, f08c47fec0942fa0` line is active.
      Only add ad code to pages after approval.
- [ ] **Remove noindex** — Delete
      `<meta name="robots" content="noindex, nofollow">` from every HTML
      file. Verify: `grep -rn "noindex" .` returns nothing.
- [ ] **Replace robots.txt** — Replace the current block-all file with an
      allow-all version, e.g.:
      ```
      User-agent: *
      Allow: /

      Sitemap: https://yourdomain.com/sitemap.xml
      ```
- [ ] **Add CNAME** — Only now create a `CNAME` file at the repository
      root containing just the domain (e.g. `yourdomain.com`), and set
      the matching DNS records / GitHub Pages custom domain. There is
      intentionally no CNAME file before launch.
- [ ] **Final checks** — Open every page on the live domain; confirm
      canonical/OG URLs, RSS feed, and sitemap resolve; submit the
      sitemap in Google Search Console; check image credits still
      resolve (CREDITS.md).

## Adding a guide

1. Copy an article in `articles/`, keep the head pattern (canonical, OG,
   Twitter Card, Article + FAQPage JSON-LD, RSS alternate link).
2. Add a card to `index.html` with the right `data-category`
   (`busan`, `jeju`, or `gangneung`) so the filter picks it up.
3. Add the URL to `sitemap.xml` and an item to `rss.xml`.
4. Use only commercially licensed photos, convert to WebP
   (max 1600px wide, ≤150KB), never reuse a photo within the site,
   and record the source in `CREDITS.md`.
5. Give prices as ranges with the month checked; link official sources.
