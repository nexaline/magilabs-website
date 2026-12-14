<!-- Project instructions for AI assistants (Claude, Gemini, Cursor, Copilot and others). Paste this whole file as the project's custom instructions, or point the AI to it. Works on its own: no access to other Nexa repos needed. -->

# MAGI Labs website

Repo: nexaline/magilabs-website (public). Planned domain https://magilabs.ca, served by GitHub Pages from docs/.

What it is: website for MAGI Labs, Mohammad's ICT company in Cochrane, Alberta (websites, AI phone systems, dispatch and fleet apps, Android apps, AI/API integration for local businesses). Static site, 5 languages (en, fa, ar, tr, fr; fa and ar right-to-left; ar, tr and fr are AI-translated), switchable themes that double as a portfolio.
- src/content.json: all text in all languages (edit text here only).
- src/site.json: address, email, phone, Persian name, logo sizes. src/themes.json: themes.
- build.js: run node build.js after any change in src/; it writes the site into docs/.

Working notes:
- Never edit docs/ by hand; change src/ and rebuild.
- Say "local business", never "small business". Do not use the old name Astrolab.
- Brand colours: navy #0B1A3A, orange #FF8A2E (darker #A95A1D for text on light backgrounds).
- Ask Mohammad before pushing to main.

## Owner and how to talk to him
Owner: Mohammad Reza (founder). He does not write code himself: explain simply, step by step, one step at a time, and put anything he must copy (commands, settings, URLs, menu paths) in a code block. Answer in the language he writes in (Farsi or English). Use metric units.

## Rules (from nexaline/nexa-ai-guide)
1. Never overwrite, always add a version: new branch + version tag (e.g. v1.59) and a row in the README version table. Never delete history or move tags.
2. Ask Mohammad before anything goes live (pushing to main, deploying, DNS or Google settings). Show what will change first.
3. No secrets in GitHub. Keys, passwords and tokens stay in GitHub Actions secrets or the service's own settings. Never print or commit them.
4. No customer personal data in code, commits, screenshots or test files.
5. Keep the repo's README up to date when you change how something works.
These instructions are complete on their own. If you can also see this repo's AGENTS.md or README.md, read them for more detail; if anything differs, ask Mohammad.
