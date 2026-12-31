import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { locales } from './locales.mjs';
import { loreCopy } from './lore-copy.mjs';
import { wikiCopy } from './wiki-copy.mjs';
import { backgroundMusic, musicCopy } from './game-music.mjs';

const siteUrl = 'https://ccs96307.github.io/falcom-kiseki-info/';
const repository = 'https://github.com/ccs96307/falcom-kiseki-info';
const defaultLocale = 'zh-Hant';
const paths = { 'zh-Hant': '', 'zh-Hans': 'zh-hans/', ja: 'ja/', en: 'en/' };
function versionedAsset(name) {
  const asset = readFileSync(new URL(`../docs/assets/${name}`, import.meta.url));
  const version = createHash('sha256').update(asset).digest('hex').slice(0, 12);
  return `assets/${name}?v=${version}`;
}
const stylesheet = versionedAsset('site.css');
const newsStylesheet = versionedAsset('news.css');
const newsWallStylesheet = versionedAsset('news-wall.css');
const siteScript = versionedAsset('site.js');
const musicScript = versionedAsset('game-music.js');
const enhancers = Object.fromEntries(['games.js', 'lore.js', 'news-wall.js', 'portraits.js', 'trophies.js']
  .map(name => [name, versionedAsset(name)]));
export const languages = Object.keys(locales);

export function pagePath(locale, route = '') {
  return paths[locale] + route;
}

export function pageUrl(locale, route) {
  return siteUrl + pagePath(locale, route);
}

export function alternatePageUrls(route) {
  return [...languages, 'x-default'].map(lang =>
    [lang, pageUrl(lang === 'x-default' ? defaultLocale : lang, route)]);
}

export function pageRoot(locale, route) {
  const depth = pagePath(locale, route).split('/').filter(Boolean).length;
  return depth ? '../'.repeat(depth) : './';
}

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function renderLayout(locale, { route = '', title, description, content, script, floating = '', gameId }) {
  const t = locales[locale];
  const root = pageRoot(locale, route);
  const home = root + paths[locale];
  const bodyClass = gameId ? `game-page game-${escapeHtml(gameId)}` : route ? '' : 'archive-home';
  const mark = '<span class="mark" aria-hidden="true"></span>';
  const languageLinks = languages.map(lang => `
        <a href="${root + pagePath(lang, route)}" lang="${lang}" hreflang="${lang}"${lang === locale ? ' aria-current="page"' : ''}>${escapeHtml(locales[lang].language)}</a>`).join('');
  const alternateLinks = alternatePageUrls(route).map(([lang, url]) =>
    `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(url)}">`).join('\n  ');
  const lore = loreCopy[locale];
  const wiki = wikiCopy(locale);
  const music = musicCopy[locale];
  const navItems = [
    ['games/', t.nav[0]],
    ['timeline/', lore.timeline],
    ['characters/', lore.characters],
    ['story/', t.nav[1]],
    ['guides/', wiki.guides],
    ['news/', t.nav[3]],
    ['#merch', t.nav[4]],
  ];
  const nav = navItems.map(([destination, label]) => {
    const active = route === destination ? ' aria-current="page"'
      : route.startsWith(destination) ? ' aria-current="location"' : '';
    const href = destination.startsWith('#') && !route ? destination : home + destination;
    return `<a href="${href}"${active}>${escapeHtml(label)}</a>`;
  }).join('');

  return `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-67JMWDEXKD"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-67JMWDEXKD');
  </script>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#121e2b">
  <title>${escapeHtml(title)} | ${escapeHtml(t.site)}</title>
  <link rel="icon" href="${root}assets/rose.svg" type="image/svg+xml">
  <link rel="canonical" href="${escapeHtml(pageUrl(locale, route))}">
  ${alternateLinks}
  <link rel="stylesheet" href="${root + stylesheet}">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
  <a class="skip" href="#main">${escapeHtml(t.skip)}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${home}">${mark}<span>${escapeHtml(t.site)}</span></a>
      <nav class="sections" aria-label="${escapeHtml(t.site)}">${nav}</nav>
      <nav class="languages" aria-label="${escapeHtml(t.languageLabel)}">${languageLinks}
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1"${script ? ` data-enhancer="${root + enhancers[script]}"` : ''}
    data-bgm-title="${escapeHtml(music.background)}" data-bgm-mute="${escapeHtml(music.mute)}" data-bgm-enable="${escapeHtml(music.enable)}">
${route.startsWith('news/') ? `    <link rel="stylesheet" href="${root + newsStylesheet}">\n` : ''}${script === 'news-wall.js' ? `    <link rel="stylesheet" href="${root + newsWallStylesheet}">\n` : ''}${content}${floating}
  </main>
  <footer>
    <div class="wrap footer-inner">
      <span>${mark} ${escapeHtml(t.site)} <span class="footer-note">${escapeHtml(t.footer)}</span></span>
      <a href="${repository}">GitHub</a>
    </div>
  </footer>
  <div class="sound-stage">
    <aside id="bgm-panel" class="sound-dock bgm-dock" data-bgm-panel data-embed="${escapeHtml(backgroundMusic.embed)}" aria-label="${escapeHtml(music.background)}" hidden>
      <div class="sound-video" data-bgm-slot></div>
      <div class="bgm-credit">
        <a href="${backgroundMusic.source}" data-bgm-title>${escapeHtml(music.background)}</a>
        <a href="${backgroundMusic.album}">${backgroundMusic.credit} ↗</a>
      </div>
    </aside>
    <aside id="sound-dock" class="sound-dock" data-game-sound hidden></aside>
    <button type="button" class="bgm-speaker" data-bgm-speaker aria-label="${escapeHtml(music.enable)}" aria-controls="bgm-panel" aria-expanded="false" hidden>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z"/>
        <path data-speaker-on d="M16 9a4 4 0 0 1 0 6m2.8-8.4a7 7 0 0 1 0 10.8"/>
        <path data-speaker-off d="m16 10 5 5m0-5-5 5"/>
      </svg>
    </button>
  </div>
  <script src="${root + musicScript}" defer></script>
  <script type="module" data-wiki-script src="${root + siteScript}"></script>
</body>
</html>
`;
}
