# AGENTS.md: magilabs-website

Guide for AI coding assistants. Main guide: `nexaline/nexa-ai-guide`. Details: `README.md`.

## What this is
Website for MAGI Labs (Mohammad's ICT company in Cochrane, Alberta: websites, AI phone systems,
dispatch and fleet apps, Android apps, AI/API integration for local businesses). Static site, no framework,
5 languages (en, fa, ar, tr, fr; fa and ar right-to-left; ar, tr and fr are AI-translated), switchable themes
that double as a portfolio. Planned domain: magilabs.ca, served by GitHub Pages from `docs/`.

## Where things are
- `src/content.json`: all text in all languages (edit text here only).
- `src/site.json`: address, email, phone, Persian name, logo sizes. `src/themes.json`: themes.
- `build.js`: run `node build.js` after any change in `src/`; it writes the finished site into `docs/`.
- `docs/`: the live site (`css/base.css`, `themes/*.css`, `js/site.js`, `assets/`).

## How to work here
- Never edit `docs/` pages by hand; change `src/` and rebuild.
- Say "local business", never "small business". Do not use the old name Astrolab.
- Brand colours: navy #0B1A3A, orange #FF8A2E (darker #A95A1D for text on light backgrounds).
- Ask Mohammad before pushing to `main`.
