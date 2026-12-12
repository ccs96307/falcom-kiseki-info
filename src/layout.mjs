import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { locales } from './locales.mjs';
import { loreCopy } from './lore-copy.mjs';
import { wikiCopy } from './wiki-copy.mjs';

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
const siteScript = versionedAsset('site.js');
const musicScript = versionedAsset('game-music.js');
export const languages = Object.keys(locales);

export function pagePath(locale, route = '') {
  return paths[locale] + route;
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

export function renderLayout(locale, { route = '', title, description, content, script, floating = '' }) {
  const t = locales[locale];
  const path = pagePath(locale, route);
  const root = pageRoot(locale, route);
  const home = root + paths[locale];
  const mark = '<span class="mark" aria-hidden="true">✦</span>';
  const languageLinks = languages.map(lang => `
        <a href="${root + pagePath(lang, route)}" lang="${lang}" hreflang="${lang}"${lang === locale ? ' aria-current="page"' : ''}>${escapeHtml(locales[lang].language)}</a>`).join('');
  const alternateLinks = [...languages, 'x-default'].map(lang =>
    `<link rel="alternate" hreflang="${lang}" href="${siteUrl + pagePath(lang === 'x-default' ? defaultLocale : lang, route)}">`).join('\n  ');
  const lore = loreCopy[locale];
  const wiki = wikiCopy(locale);
  const navItems = [
    ['games/', t.nav[0]],
    ['timeline/', lore.timeline],
    ['characters/', lore.characters],
    ['story/', t.nav[1]],
    ['guides/', wiki.guides],
    ['#news', t.nav[3]],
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
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#121e2b">
  <title>${escapeHtml(title)} | ${escapeHtml(t.site)}</title>
  <link rel="canonical" href="${siteUrl + path}">
  ${alternateLinks}
  <link rel="stylesheet" href="${root + stylesheet}">
</head>
<body${route ? '' : ' class="archive-home"'}>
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
${content}
  </main>
  <footer>
    <div class="wrap footer-inner">
      <span>${mark} ${escapeHtml(t.site)} <span class="footer-note">${escapeHtml(t.footer)}</span></span>
      <a href="${repository}">GitHub</a>
    </div>
  </footer>${floating}
  <script src="${root + siteScript}" defer></script>${script ? `\n  <script src="${root + (script === 'game-music.js' ? musicScript : `assets/${script}`)}" defer></script>` : ''}
</body>
</html>
`;
}
