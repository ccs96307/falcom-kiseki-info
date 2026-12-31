import { mkdir, writeFile } from 'node:fs/promises';
import { renderCompletionPage } from './completion-pages.mjs';
import { locales } from './locales.mjs';
import { gameCopy } from './game-copy.mjs';
import { gameGroups, games } from './games.mjs';
import { characters } from './characters.mjs';
import { loreCopy } from './lore-copy.mjs';
import { renderCharacter, renderCharacterIndex, renderTimeline } from './lore-pages.mjs';
import { renderCatalog, renderGame } from './game-pages.mjs';
import { alternatePageUrls, escapeHtml as esc, languages, pagePath, pageRoot, pageUrl, renderLayout } from './layout.mjs';
import { news } from './news.mjs';
import { renderNews, renderNewsArticle, renderNewsPreview } from './news-pages.mjs';
import { wikiCopy } from './wiki-copy.mjs';
import { renderWikiIndex, renderWikiSearch } from './wiki-pages.mjs';

const falcom = 'https://www.falcom.co.jp';
const mapPublication = 'https://m.ruliweb.com/ps/board/300001/read/2310449';
const arcs = [
  { id: 'liberl', x: 28.9, y: 70.5 },
  { id: 'crossbell', x: 41.8, y: 46.2 },
  { id: 'erebonia', x: 27.2, y: 40.5 },
  { id: 'calvard', x: 55.7, y: 52.7 },
];
function renderHome(locale) {
  const t = locales[locale];
  const gameText = gameCopy[locale];
  const lore = loreCopy[locale];
  const wiki = wikiCopy(locale);
  const assets = `${pageRoot(locale, '')}assets/`;
  const map = `${assets}zemuria-map.webp`;
  const regions = arcs.map((arc, i) => ({ ...arc, region: t.arcs[i][0] }));
  const mapMarkers = regions.map(({ id, x, y, region }, i) => `
            <a class="map-marker ${id}" href="#${id}" data-region="${id}" style="--x:${x}%;--y:${y}%"
              aria-label="${esc(region)}" title="${esc(region)}"${i === 0 ? ' aria-current="true"' : ''}><span aria-hidden="true"></span></a>`).join('');
  const regionLinks = regions.map(({ id, region }, i) => `
          <a href="#${id}" data-region="${id}"${i === 0 ? ' aria-current="true"' : ''}>${esc(region)}</a>`).join('');
  const mapReadouts = regions.map(({ id }, i) => `
          <div class="wiki-map-links" data-region-panel="${id}"${i ? ' hidden' : ''}>
            <a href="story/#${id}">${esc(t.arcs[i][1])} ↗</a><p>${esc(t.arcs[i][2])}</p>
          </div>`).join('');
  const arcIndex = gameGroups.map((id, i) => `
          <section class="wiki-arc ${id}" id="${id}">
            <h3><a href="story/#${id}">${esc(gameText.groups[i])}</a></h3>
            <ul>${games.filter(game => game.arc === id).map(game =>
              `<li><a href="games/${game.id}/">${esc(game.title[locale])}</a></li>`).join('')}</ul>
          </section>`).join('');
  const icons = [
    'M3 5h5v15H3zM9 5h4v15H9zM14 6l4-1 4 14-4 1zM4 9h3M10 15h2',
    'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9h4m6 0h4',
    'M7 3h10v5c0 9-10 9-10 0zM7 5H2c0 5 2 7 6 7m9-7h5q0 7-6 7M12 15v5m-5 1h10',
    'M3 12a9 9 0 1 0 3-6L3 9m0-5v5h5m4-2v6l4 2',
    'M16 20v-1a6 6 0 0 0-12 0v1m12-7q5 0 5 7M14 7.5a4 4 0 1 0-8 0 4 4 0 1 0 8 0M17 4a3.5 3.5 0 0 1 0 7',
    'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
  ];
  const shortcuts = [
    ['games', 'games/', gameText.heading],
    ['story', 'story/', wiki.storyIndex],
    ['guides', 'guides/', wiki.guides],
    ['chronology', 'timeline/', lore.timelineTitle],
    ['characters', 'characters/', lore.characterTitle],
    ['map-link', '#zemuria-map', wiki.map],
  ];
  const [merchTitle, merchText, merchLink, merchExample] = t.merch.map(esc);
  const content = `
    <section class="wiki-masthead">
      <div class="wrap">
        <div class="masthead-lead">
          <div class="masthead-title">
            <p>${esc(t.series)}</p>
            <h1>${esc(t.site)}</h1>${renderWikiSearch(locale)}
          </div>
          <a class="astrolabe" href="#zemuria-map" aria-label="${esc(wiki.map)}"><span></span></a>
        </div>
        <nav class="wiki-directory" aria-label="${esc(wiki.contents)}">${shortcuts.map(([id, href, label], i) =>
          `<a id="${id}" href="${href}"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[i]}"/></svg>${esc(label)}</a>`).join('')}</nav>
      </div>
    </section>
${renderNewsPreview(locale)}
    <div class="wrap wiki-home">
      <section class="wiki-main" aria-labelledby="games-title">
        <div class="section-heading">
          <h2 id="games-title">${esc(t.arcsHeading)}</h2>
          <a href="games/">${esc(gameText.allGames)} ↗</a>
        </div>
        <div class="wiki-arc-grid">${arcIndex}</div>
        <p class="source"><a href="${falcom}/kiseki">${esc(t.official)}</a></p>
      </section>
      <aside class="wiki-sidebar">
        <section id="zemuria-map" class="panel wiki-atlas" data-atlas>
          <h2>${esc(wiki.map)}</h2>
          <figure class="atlas-figure">
            <div class="hero-map-image">
              <a href="${map}" aria-label="${esc(t.mapOpen)}"><img src="${map}" width="1600" height="947" alt="${esc(t.mapAlt)}" fetchpriority="high"></a>${mapMarkers}
            </div>
            <figcaption><a href="${mapPublication}">${esc(t.mapSource)}</a></figcaption>
          </figure>
          <nav class="atlas-regions" aria-label="${esc(t.atlasLabel)}">${regionLinks}</nav>${mapReadouts}
          <span class="visually-hidden" role="status" data-atlas-status></span>
        </section>
        <section id="merch" class="panel">
          <h2>${merchTitle}</h2>
          <p>${merchText}</p>
          <ul class="merch-links">
            <li><a href="${falcom}/goods-data/goodsmile_2026_estelle_nendroid">${merchExample}</a></li>
            <li><a href="${falcom}/goods">${merchLink}</a></li>
          </ul>
        </section>
      </aside>
    </div>`;
  return renderLayout(locale, { title: t.series, description: t.intro, content, script: 'news-wall.js' });
}

const sitemapEntries = [];

async function writePage(locale, route, html) {
  const folder = new URL(`../docs/${pagePath(locale, route)}`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), html, 'utf8');
  const alternates = alternatePageUrls(route).map(([lang, url]) =>
    `    <xhtml:link rel="alternate" hreflang="${lang}" href="${esc(url)}"/>`);
  sitemapEntries.push([
    '  <url>',
    `    <loc>${esc(pageUrl(locale, route))}</loc>`,
    ...alternates,
    '  </url>',
  ].join('\n'));
}

for (const locale of languages) {
  await writePage(locale, '', renderHome(locale));
  await writePage(locale, 'news/', renderNews(locale));
  for (const entry of news) {
    await writePage(locale, `news/${entry.id}/`, renderNewsArticle(locale, entry));
  }
  await writePage(locale, 'games/', renderCatalog(locale));
  await writePage(locale, 'story/', renderWikiIndex(locale, 'story'));
  await writePage(locale, 'guides/', renderWikiIndex(locale, 'guides'));
  await writePage(locale, 'timeline/', renderTimeline(locale));
  await writePage(locale, 'characters/', renderCharacterIndex(locale));
  for (const person of characters) {
    await writePage(locale, `characters/${person.id}/`, renderCharacter(locale, person));
  }
  for (const game of games) {
    await writePage(locale, `games/${game.id}/`, renderGame(locale, game));
    await writePage(locale, `guides/${game.id}/`, renderCompletionPage(locale, game));
  }
}

await writeFile(new URL('../docs/sitemap.xml', import.meta.url), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...sitemapEntries,
  '</urlset>',
  '',
].join('\n'), 'utf8');
