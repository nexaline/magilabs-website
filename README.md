# MAGI Labs website

Static site: HTML, CSS and a little JavaScript. No framework. Deploys on GitHub Pages from the `docs/` folder.

## Folder layout
- `src/content.json`: all text, in all 5 languages (edit text here only)
- `src/site.json`: website address, email, phone, Persian company name, logo sizes
- `src/themes.json`: the list of themes (names, descriptions, preview colours)
- `build.js`: turns `src/` into the finished pages in `docs/`
- `docs/`: the live website (pages, `css/base.css` for layout, `themes/*.css`, `js/site.js`, `assets/`)

## After any change in `src/`
Install Node.js once, then in this folder run:
```
node build.js
```

## Logo images (in `docs/assets/`, made from the V12 logo files)
Keep the same file names:
- `logo-full-ondark.webp` and `logo-full-onlight.webp`: full logo with the scholar (hero only)
- `logo-header-ondark.webp`: cuneiform line + wordmark, light colours (dark themes)
- `logo-header-onlight.webp`: same, dark text and darker orange (light themes)
- `og-image.jpg`: 1200 x 630 image shown when the link is shared
- `favicon.png`: the ring alone, square
If a logo's size differs, update its width/height in `src/site.json` and run `node build.js`.
Brand colours from the logo: navy #0B1A3A, orange #FF8A2E (darker orange #A95A1D for text on light backgrounds).

## Add phone, email, Persian name, domain
Fill in `email`, `phone`, `persianName` and `url` in `src/site.json`, then run `node build.js`.
The quote form opens the visitor's email app once `email` is filled in.

## Add a new theme
1. Copy `docs/themes/light.css` to `docs/themes/<id>.css` and change the token values.
2. Add an entry with the same `<id>` to `src/themes.json` (name, description, preview colours for all languages).
3. Run `node build.js`. Content and layout are not touched.

## Deploy on GitHub Pages
1. Create a GitHub repository and upload this whole folder.
2. Settings > Pages > Source: "Deploy from a branch", Branch: `main`, Folder: `/docs`.
3. Custom domain: `docs/CNAME` is generated from `url` in `src/site.json`. Point the domain's DNS to GitHub Pages and tick "Enforce HTTPS".

## After launch (SEO checklist)
- [ ] Set the real domain in `src/site.json` > `url`, rebuild, redeploy (canonical, hreflang and sitemap use it)
- [ ] Google Business Profile: create it for MAGI Labs, Cochrane, Alberta; category "Website designer"; add the website, phone and service area (Cochrane, Calgary, Alberta)
- [ ] Google Search Console: add the domain, verify it, submit `https://<domain>/sitemap.xml`
- [ ] Bing Webmaster Tools: import from Search Console
- [ ] Test one page in Google's Rich Results Test (LocalBusiness + Service schema)
- [ ] Run PageSpeed Insights on `/en/` and `/fa/` (mobile)
- [ ] Ask the first clients for Google reviews
