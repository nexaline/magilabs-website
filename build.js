// MAGI Labs static site builder. No dependencies. Run: node build.js
// Reads src/*.json and writes static HTML, sitemap.xml and robots.txt into docs/.
const fs = require('fs');
const path = require('path');

const root = __dirname;
const read = f => JSON.parse(fs.readFileSync(path.join(root, 'src', f), 'utf8'));
const site = read('site.json');
const content = read('content.json');
const themes = read('themes.json');
const out = path.join(root, 'docs');
const base = site.url.replace(/\/$/, '');
const themeIds = themes.map(t => t.id);
const today = new Date().toISOString().slice(0, 10);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pageUrl = l => `${base}/${l}/`;

function hreflangs() {
  return site.languages.map(l => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l)}">`).join('\n  ')
    + `\n  <link rel="alternate" hreflang="x-default" href="${pageUrl('en')}">`;
}

function schema(lang, c) {
  const name = lang === 'fa' && site.persianName ? site.persianName : 'MAGI Labs';
  const biz = {
    '@type': 'LocalBusiness',
    '@id': `${base}/#business`,
    name,
    alternateName: 'MAGI Labs',
    description: c.meta.description,
    url: pageUrl(lang),
    image: `${base}/${site.ogImage}`,
    logo: `${base}/${site.appleIcon}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Cochrane', addressRegion: 'AB', addressCountry: 'CA' },
    areaServed: c.schema.serviceArea.map(n => ({ '@type': n === 'Alberta' ? 'AdministrativeArea' : 'City', name: n })),
    knowsLanguage: ['en', 'fa', 'ar', 'tr', 'fr']
  };
  if (site.email) biz.email = site.email;
  if (site.phone) biz.telephone = site.phone;
  const services = c.services.items.map(s => ({
    '@type': 'Service',
    name: s.title,
    description: s.text,
    serviceType: s.title,
    provider: { '@id': `${base}/#business` },
    areaServed: { '@type': 'AdministrativeArea', name: 'Alberta' }
  }));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [biz, ...services] });
}

function langSwitcher(lang, c) {
  const items = site.languages.map(l =>
    `<li><a href="../${l}/" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${esc(content[l].langName)}</a></li>`).join('');
  return `<details class="menu menu-lang"><summary aria-label="${esc(c.ui.language)}"><span class="menu-icon" aria-hidden="true">文</span><span>${esc(c.langName)}</span></summary><ul class="menu-list">${items}</ul></details>`;
}

function themeSwitcher(lang, c) {
  const items = themes.map(t =>
    `<li><button type="button" data-set-theme="${t.id}" aria-pressed="${t.id === site.defaultTheme}"><span class="dot" style="--d1:${t.swatch.bg};--d2:${t.swatch.accent}" aria-hidden="true"></span>${esc(t.name[lang])}</button></li>`).join('');
  return `<details class="menu menu-theme"><summary><span class="menu-icon" aria-hidden="true">◐</span><span><span class="theme-prefix">${esc(c.ui.theme)}: </span><b data-theme-label>${esc(themes.find(t => t.id === site.defaultTheme).name[lang])}</b></span></summary><ul class="menu-list">${items}</ul></details>`;
}

function page(lang) {
  const c = content[lang];
  const dir = site.rtl.includes(lang) ? 'rtl' : 'ltr';
  const ai = site.aiTranslated.includes(lang);
  const themeNames = Object.fromEntries(themes.map(t => [t.id, t.name[lang]]));
  const companyName = lang === 'fa' && site.persianName ? site.persianName : 'MAGI Labs';

  const serviceCards = c.services.items.map((s, i) => `
        <article class="card service" id="service-${s.id}">
          <span class="service-num" aria-hidden="true">0${i + 1}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
          ${s.points.length ? `<ul class="points">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
          <a class="btn btn-ghost" href="#contact" data-service="${esc(s.title)}">${esc(c.services.cta)}</a>
        </article>`).join('');

  const themeCards = themes.map(t => `
        <button type="button" class="theme-card" data-set-theme="${t.id}" aria-pressed="${t.id === site.defaultTheme}">
          <span class="preview" style="--p-bg:${t.swatch.bg};--p-surface:${t.swatch.surface};--p-accent:${t.swatch.accent};--p-text:${t.swatch.text}" aria-hidden="true">
            <span class="pv-bar"></span><span class="pv-line"></span><span class="pv-line short"></span><span class="pv-blocks"><span></span><span></span><span></span></span><span class="pv-btn"></span>
          </span>
          <span class="theme-card-name">${esc(t.name[lang])}</span>
          <span class="theme-card-desc">${esc(t.desc[lang])}</span>
          <span class="theme-card-action"><span class="when-off">${esc(c.themes.apply)}</span><span class="when-on">${esc(c.themes.active)}</span></span>
        </button>`).join('');

  const steps = c.how.steps.map((s, i) => `
        <li class="step"><span class="step-num" aria-hidden="true">${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('');

  const langOptions = site.languages.map(l => `<option value="${esc(content[l].langName)}"${l === lang ? ' selected' : ''}>${esc(content[l].langName)}</option>`).join('');

  const contactDirect = (site.email || site.phone)
    ? `<ul class="contact-direct">${site.phone ? `<li><span>${esc(c.contact.phone)}</span> <a href="tel:${esc(site.phone.replace(/[^+\d]/g, ''))}" dir="ltr">${esc(site.phone)}</a></li>` : ''}${site.email ? `<li><span>${esc(c.contact.email)}</span> <a href="mailto:${esc(site.email)}" dir="ltr">${esc(site.email)}</a></li>` : ''}</ul>`
    : `<p class="contact-pending">${esc(c.contact.pending)}</p>`;

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}" data-theme="${site.defaultTheme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(c.meta.title)}</title>
  <meta name="description" content="${esc(c.meta.description)}">
  <link rel="canonical" href="${pageUrl(lang)}">
  ${hreflangs()}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="MAGI Labs">
  <meta property="og:title" content="${esc(c.meta.title)}">
  <meta property="og:description" content="${esc(c.meta.description)}">
  <meta property="og:url" content="${pageUrl(lang)}">
  <meta property="og:image" content="${base}/${site.ogImage}">
  <meta property="og:locale" content="${c.meta.ogLocale}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="../${site.favicon}">
  <link rel="apple-touch-icon" href="../${site.appleIcon}">
  <link rel="stylesheet" href="../css/base.css">
  <link rel="stylesheet" id="theme-css" href="../themes/${site.defaultTheme}.css">
  <script>(function(){try{var t=localStorage.getItem('magi-theme'),ok=${JSON.stringify(themeIds)};if(t&&t!=='${site.defaultTheme}'&&ok.indexOf(t)>-1){document.documentElement.setAttribute('data-theme',t);document.getElementById('theme-css').href='../themes/'+t+'.css';}}catch(e){}})();</script>
  <script type="application/ld+json">${schema(lang, c)}</script>
  <script src="../js/site.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">${esc(c.ui.skip)}</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../${lang}/" aria-label="${esc(companyName)}">
        <img class="logo-ondark" src="../${site.logoHeaderOnDark.src}" width="${site.logoHeaderOnDark.width}" height="${site.logoHeaderOnDark.height}" alt="${esc(c.ui.headerLogoAlt)}">
        <img class="logo-onlight" src="../${site.logoHeaderOnLight.src}" width="${site.logoHeaderOnLight.width}" height="${site.logoHeaderOnLight.height}" alt="${esc(c.ui.headerLogoAlt)}">
      </a>
      <div class="header-tools">
        ${langSwitcher(lang, c)}
        ${themeSwitcher(lang, c)}
        <a class="btn btn-primary btn-sm" href="#contact">${esc(c.ui.quote)}</a>
      </div>
    </div>
  </header>
${ai ? `  <div class="ai-note" role="note"><div class="container">${esc(c.ui.aiNote)} <a href="#contact">${esc(c.ui.aiNoteLink)}</a></div></div>\n` : ''}
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-inner">
        <div class="hero-logo">
          <img class="logo-ondark" src="../${site.logoFullOnDark.src}" width="${site.logoFullOnDark.width}" height="${site.logoFullOnDark.height}" alt="${esc(c.ui.logoAlt)}" fetchpriority="high">
          <img class="logo-onlight" src="../${site.logoFullOnLight.src}" width="${site.logoFullOnLight.width}" height="${site.logoFullOnLight.height}" alt="${esc(c.ui.logoAlt)}" loading="lazy">
        </div>
        <div class="hero-text">
          <p class="eyebrow">${esc(c.hero.eyebrow)}</p>
          <h1 id="hero-title">${esc(c.hero.h1)}</h1>
          <p class="lead">${esc(c.hero.sub)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#contact">${esc(c.hero.primary)}</a>
            <a class="btn btn-secondary" href="#services">${esc(c.hero.secondary)}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="services" aria-labelledby="services-title">
      <div class="container">
        <h2 id="services-title">${esc(c.services.title)}</h2>
        <p class="section-intro">${esc(c.services.intro)}</p>
        <div class="grid services-grid">${serviceCards}
        </div>
        <p class="later">${esc(c.services.later)}</p>
      </div>
    </section>

    <section class="section section-alt" id="themes" aria-labelledby="themes-title">
      <div class="container">
        <h2 id="themes-title">${esc(c.themes.title)}</h2>
        <p class="section-intro">${esc(c.themes.text)}</p>
        <div class="grid themes-grid">${themeCards}
        </div>
      </div>
    </section>

    <section class="section" id="how" aria-labelledby="how-title">
      <div class="container">
        <h2 id="how-title">${esc(c.how.title)}</h2>
        <ol class="steps">${steps}
        </ol>
      </div>
    </section>

    <section class="section section-alt" id="about" aria-labelledby="about-title">
      <div class="container about">
        <h2 id="about-title">${esc(c.about.title)}</h2>
        <div class="about-text">${c.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      </div>
    </section>

    <section class="section" id="contact" aria-labelledby="contact-title">
      <div class="container contact">
        <div>
          <h2 id="contact-title">${esc(c.contact.title)}</h2>
          <p class="section-intro">${esc(c.contact.text)}</p>
          ${contactDirect}
        </div>
        <form class="card contact-form" action="${site.email ? 'mailto:' + esc(site.email) : '#contact'}" method="post" enctype="text/plain" data-email="${esc(site.email)}">
          <label>${esc(c.contact.name)}<input name="name" autocomplete="name" required></label>
          <label>${esc(c.contact.business)}<input name="business" autocomplete="organization"></label>
          <label>${esc(c.contact.langPref)}<select name="language">${langOptions}</select></label>
          <label>${esc(c.contact.message)}<textarea name="message" rows="4" required></textarea></label>
          <button class="btn btn-primary" type="submit">${esc(c.contact.send)}</button>
          <p class="form-note" data-form-note hidden>${esc(c.contact.pending)}</p>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <img class="logo-ondark" src="../${site.logoHeaderOnDark.src}" width="${site.logoHeaderOnDark.width}" height="${site.logoHeaderOnDark.height}" alt="" loading="lazy">
      <img class="logo-onlight" src="../${site.logoHeaderOnLight.src}" width="${site.logoHeaderOnLight.width}" height="${site.logoHeaderOnLight.height}" alt="" loading="lazy">
      <p>${esc(c.footer.line)} © ${new Date().getFullYear()} MAGI Labs</p>
    </div>
  </footer>
  <script type="application/json" id="theme-names">${JSON.stringify(themeNames)}</script>
</body>
</html>
`;
}

// Write language pages
for (const lang of site.languages) {
  fs.mkdirSync(path.join(out, lang), { recursive: true });
  fs.writeFileSync(path.join(out, lang, 'index.html'), page(lang));
}

// Root: send visitors to /en/ (not indexed; /en/ is x-default)
fs.writeFileSync(path.join(out, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>MAGI Labs</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${pageUrl('en')}">
  ${hreflangs()}
  <meta http-equiv="refresh" content="0; url=en/">
</head>
<body><p><a href="en/">MAGI Labs</a></p></body>
</html>
`);

// Sitemap with hreflang alternates
const alt = site.languages.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(l)}"/>`).join('\n')
  + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('en')}"/>`;
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${site.languages.map(l => `  <url>\n    <loc>${pageUrl(l)}</loc>\n    <lastmod>${today}</lastmod>\n${alt}\n  </url>`).join('\n')}
</urlset>
`);

fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);

// Custom domain file for GitHub Pages
fs.writeFileSync(path.join(out, 'CNAME'), base.replace(/^https?:\/\//, '') + '\n');

console.log('Built', site.languages.length, 'language pages,', themes.length, 'themes ->', out);
