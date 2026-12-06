# Small-business demo sites

A tiny static portfolio of sample small-business websites, served by a **Cloudflare Workers static-assets** project (no Worker script, no build step, no dependencies). Every business shown is fictional.

Run it locally with the instructions below. Screenshots of the index and the Quillstone demo:

| Index | Quillstone (desktop) | Quillstone (mobile) |
|---|---|---|
| ![Index](docs/index.png) | ![Quillstone](docs/quillstone-desktop.png) | ![Mobile](docs/quillstone-mobile.png) |

## What's inside
- `public/index.html`: a small index page with one card per demo.
- `public/quillstone/`: **Quillstone Home Services**, a fictional trades business: click-to-call, services grid, how-it-works steps, project gallery with lightbox, live open/closed badge from posted hours, quote form with validation (nothing is sent), FAQ and service-area chips. Mobile-first, accessible, no frameworks.
- `public/quillstone/config.js`: **all content in one object** (name, phone, services, gallery, hours, colours, FAQ, studio banner). Re-brand the demo for another industry by editing this file and swapping the images.
- `public/_headers`: strict security headers (CSP with no inline scripts/styles, `noindex`), `robots.txt` with `Disallow: /`.

## Stack
Plain HTML, CSS and vanilla JS; self-hosted fonts (Inter, Sora); Cloudflare Workers static assets for hosting.

## Run locally
```bash
python3 -m http.server 8798 --bind 127.0.0.1 -d public
# open http://127.0.0.1:8798/   (the _headers file only applies on Cloudflare)
# or, with headers applied: npx wrangler dev
```

## Deploy
```bash
npx wrangler deploy
```
`wrangler.toml` has no account id; Wrangler uses the account you are logged in to. To use your own domain, add a `routes` entry as shown in the file.

## Adding another demo
Create `public/<slug>/` with relative asset paths, add a card to `public/index.html` (640x360 WebP thumbnail in `public/img/`), and deploy.

## Credits and licence
Code: MIT. Photos: Pexels (see `PHOTO-CREDITS.md`).
