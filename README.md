# AZ's Mobile Cafe – Website (frontend)

Customer website and staff portal for **AZ's Mobile Cafe**, Shop No. 55, Chandralok Complex, near Paradise Circle, Secunderabad.

Built with React 18, Vite 5 and Tailwind CSS 3.

## Pages

| Route | What it is |
|---|---|
| `/` | Home (customer reviews appear above the footer once customers rate completed repairs) |
| `/about` | About us |
| `/services` | Services (anchors: `#mobile`, `#tablets`, `#ipads`, `#macbooks`, `#smartwatch`, `#accessories`) |
| `/contact` | Contact form: saved to the backend (`POST /api/contacts`), shown in the portal and emailed to the shop |
| `/createrequest` | Book a repair (`?tab=track` opens tracking, `?track=AZM-XXXXXXXX` looks up an ID; a completed repair asks for a 5-star rating) |
| `/portalmanagement` | Staff portal: password sign-in gives an 8-hour session token (`?session=` in the URL); two tabs, Service Requests (repairs: status, reviews) and Contact Requests (Contact page messages: New / Contacted / Closed); refreshes live every 30 s |
| `/privacypolicy`, `/termsconditions` | Legal pages |

## SEO

All SEO settings live in `seo.config.js`: page titles and descriptions, the business details Google reads (address, phone, hours, logo) and the alternate names people search for.
At build time `vite.config.js` writes one HTML file per page (`about.html`, `services.html`, ...) with that page's tags, plus `sitemap.xml`, `robots.txt` and `site.webmanifest`. nginx serves `/about` from `about.html`; unknown addresses get a real 404.
To add a page: add its route in `src/App.jsx` and an entry in `ROUTES` in `seo.config.js`.

## Run locally

```bash
npm install
cp .env.example .env.local   # VITE_API_BASE=http://localhost:2585
npm run dev                  # http://localhost:5180
```

The backend (`mobilecafebackend`) must be running on the URL in `VITE_API_BASE`.

## Build

```bash
VITE_API_BASE=https://api.azmobilecafe.com npm run build   # output in dist/
```

`VITE_API_BASE` is baked in at build time.

## Where to change things

- Shop phone numbers, WhatsApp, email, address, hours: `src/config.js`
- Colours and fonts: `tailwind.config.js` (`ink` = black, `gold` = brand gold)
- Images: `src/assets/img/` (all WebP)
