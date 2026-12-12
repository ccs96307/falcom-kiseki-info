import { mkdir, writeFile } from 'node:fs/promises';
import { locales } from './locales.mjs';

const siteUrl = 'https://ccs96307.github.io/falcom-kiseki-info/';
const repository = 'https://github.com/ccs96307/falcom-kiseki-info';
const falcom = 'https://www.falcom.co.jp';
const sections = ['games', 'story', 'guides', 'news', 'merch'];
const arcs = ['liberl', 'crossbell', 'erebonia', 'calvard'];
const news = [
  ['2026-11-26', falcom + '/archives/245314'],
  ['2026-10-30', falcom + '/archives/248212'],
];
const languages = Object.keys(locales);
const paths = { 'zh-Hant': '', 'zh-Hans': 'zh-hans/', ja: 'ja/', en: 'en/' };

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function render(locale) {
  const t = locales[locale];
  const root = paths[locale] ? '../' : './';
  const [storyTitle, storyText, storyLink] = t.story.map(escapeHtml);
  const [guideTitle, guideText, guideLink] = t.guide.map(escapeHtml);
  const [merchTitle, merchText, merchLink, merchExample] = t.merch.map(escapeHtml);
  const home = root + paths[locale];
  const mark = '<span class="mark" aria-hidden="true">✦</span>';

  const languageLinks = languages.map(lang => `
        <a href="${root + paths[lang]}" lang="${lang}" hreflang="${lang}"${lang === locale ? ' aria-current="page"' : ''}>${escapeHtml(locales[lang].language)}</a>`).join('');
  const alternateLinks = [...languages, 'x-default'].map(lang =>
    `<link rel="alternate" hreflang="${lang}" href="${siteUrl + (paths[lang] ?? '')}">`).join('\n  ');
  const nav = sections.map((section, i) => `<a href="#${section}">${escapeHtml(t.nav[i])}</a>`).join('');
  const arcCards = t.arcs.map(([region, title, description, games], i) => `
      <details class="arc ${arcs[i]}" id="${arcs[i]}">
        <summary>
          <span class="arc-region">${escapeHtml(region)}</span>
          <span class="arc-title">${escapeHtml(title)}</span>
          <span class="arc-description">${escapeHtml(description)}</span>
        </summary>
        <p class="arc-games">${escapeHtml(games)}</p>
      </details>`).join('');
  const headlines = news.map(([date, url], i) => `
          <li><time datetime="${date}">${date}</time><a href="${url}">${escapeHtml(t.news[i])}</a></li>`).join('');

  return `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(t.intro)}">
  <meta name="theme-color" content="#0b1522">
  <title>${escapeHtml(t.site)} | ${escapeHtml(t.series)}</title>
  <link rel="canonical" href="${siteUrl + paths[locale]}">
  ${alternateLinks}
  <link rel="stylesheet" href="${root}assets/site.css">
</head>
<body>
  <a class="skip" href="#main">${escapeHtml(t.skip)}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${home}">${mark}<span>${escapeHtml(t.site)}</span></a>
      <nav class="sections" aria-label="${escapeHtml(t.site)}">${nav}</nav>
      <nav class="languages" aria-label="${escapeHtml(t.languageLabel)}">${languageLinks}
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1">
    <section class="hero" aria-labelledby="hero-title">
      <div class="wrap hero-inner">
        <p class="eyebrow">${escapeHtml(t.series)}</p>
        <h1 id="hero-title">${escapeHtml(t.headline[0])}<br><span>${escapeHtml(t.headline[1])}</span></h1>
        <p class="hero-description">${escapeHtml(t.intro)}</p>
        <div class="hero-actions">
          <a class="button primary" href="#games">${escapeHtml(t.browse)}</a>
          <a class="button secondary" href="#story">${escapeHtml(t.start)}</a>
        </div>
      </div>
    </section>
    <section id="games" class="wrap section" aria-labelledby="games-title">
      <h2 id="games-title">${escapeHtml(t.arcsHeading)}</h2>
      <p class="section-description">${escapeHtml(t.arcsIntro)}</p>
      <div class="arc-grid">${arcCards}
      </div>
      <p class="source"><a href="${falcom}/kiseki">${escapeHtml(t.official)}</a></p>
    </section>
    <div class="wrap resource-grid">
      <section id="story" class="panel">
        <p class="eyebrow">${escapeHtml(t.nav[1])}</p>
        <h2>${storyTitle}</h2>
        <p>${storyText}</p>
        <a href="#liberl" data-open-arc>${storyLink}</a>
      </section>
      <section id="guides" class="panel">
        <p class="eyebrow">${escapeHtml(t.nav[2])}</p>
        <h2>${guideTitle}</h2>
        <p>${guideText}</p>
        <a href="${news[0][1]}">${guideLink}</a>
      </section>
    </div>
    <div class="wrap resource-grid updates">
      <section id="news" class="panel">
        <h2>${escapeHtml(t.newsHeading)}</h2>
        <ul class="headlines">${headlines}
        </ul>
      </section>
      <section id="merch" class="panel">
        <h2>${merchTitle}</h2>
        <p>${merchText}</p>
        <ul class="merch-links">
          <li><a href="${falcom}/goods-data/goodsmile_2026_estelle_nendroid">${merchExample}</a></li>
          <li><a href="${falcom}/goods">${merchLink}</a></li>
        </ul>
      </section>
    </div>
  </main>
  <footer>
    <div class="wrap footer-inner">
      <span>${mark} ${escapeHtml(t.site)} <span class="footer-note">${escapeHtml(t.footer)}</span></span>
      <a href="${repository}">GitHub</a>
    </div>
  </footer>
  <script src="${root}assets/site.js" defer></script>
</body>
</html>
`;
}

for (const locale of languages) {
  const folder = new URL(`../docs/${paths[locale]}`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), render(locale), 'utf8');
}
