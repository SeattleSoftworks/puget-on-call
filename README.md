# Puget On-Call website

Website for Puget On-Call, an on-call, on-site IT break/fix and instruction
business for small and mid-size businesses in Greater Seattle and Puget Sound.

Static HTML/CSS. No build step.

## Files

- `index.html` - main one-page website
- `iphone-screen-repair-seattle.html` - iPhone & Android screen repair page
- `laptop-screen-repair-seattle.html` - laptop screen repair page
- `virus-removal-seattle.html` - virus removal page
- `styles.css` - all styles, including light and dark themes
- `site.js` - day/night switch, saved in the browser, plus footer year
- `fonts/` - self-hosted web fonts (Inter and Source Serif 4, open licenses)
- `logo.svg` - header/footer logo mark (from the old site)
- `favicon.svg` - browser tab icon (from the old site)
- `robots.txt`, `sitemap.xml`, `llms.txt` - search engine helpers

## Phone features

- Sticky bottom bar on phones and tablets: Call and Request help buttons.
- Large tap targets (46px+), 16px form fields (stops iPhone zoom), no side scroll.
- Day/night switch in the header on every page. Follows the phone system setting at
  first visit, then remembers the user's choice.

## Business details on the site

- Name: Puget On-Call
- Phone: 206-476-9181 (`tel:+12064769181`)
- Email: personspork@proton.me
- Request form: sends through formsubmit.co to personspork@proton.me
- Analytics: Google Analytics `G-58202ZL57N` (same tag as the old site)

## Domain

Suggested domain: `pugetoncall.com` (was free to register at build time).
The free placeholder link is `https://seattlesoftworks.github.io/puget-on-call/`.
When the real domain is bought, replace `https://seattlesoftworks.github.io/puget-on-call/`
in the canonical/og tags, `sitemap.xml`, and `robots.txt`.

## How it is served

The live copy is the `site/` folder on this server. Nginx serves it on port 80.
The GitHub repo is `SeattleSoftworks/puget-on-call`.
