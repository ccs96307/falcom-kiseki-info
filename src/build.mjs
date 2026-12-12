import { mkdir, writeFile } from 'node:fs/promises';
import { locales } from './locales.mjs';
import { gameCopy } from './game-copy.mjs';
import { games } from './games.mjs';
import { characters } from './characters.mjs';
import { loreCopy } from './lore-copy.mjs';
import { renderCharacter, renderCharacterIndex, renderTimeline } from './lore-pages.mjs';
import { renderCatalog, renderGame } from './game-pages.mjs';
import { escapeHtml, languages, pagePath, pageRoot, renderLayout } from './layout.mjs';

const falcom = 'https://www.falcom.co.jp';
const mapPublication = 'https://m.ruliweb.com/ps/board/300001/read/2310449';
const arcs = [
  { id: 'liberl', cover: 'sky-1st', x: 28.9, y: 70.5 },
  { id: 'crossbell', cover: 'zero', x: 41.8, y: 46.2 },
  { id: 'erebonia', cover: 'cold-steel', x: 27.2, y: 40.5 },
  { id: 'calvard', cover: 'daybreak', x: 55.7, y: 52.7 },
];
const news = [
  ['2026-11-26', falcom + '/archives/245314'],
  ['2026-10-30', falcom + '/archives/248212'],
];
function renderHome(locale) {
  const t = locales[locale];
  const gameText = gameCopy[locale];
  const lore = loreCopy[locale];
  const assets = `${pageRoot(locale, '')}assets/`;
  const map = `${assets}zemuria-map.webp`;
  const regions = arcs.map((arc, i) => {
    const [region, title, description] = t.arcs[i].map(escapeHtml);
    return { ...arc, region, title, description };
  });
  const [storyTitle, storyText, storyLink] = t.story.map(escapeHtml);
  const [guideTitle, guideText, guideLink] = t.guide.map(escapeHtml);
  const [merchTitle, merchText, merchLink, merchExample] = t.merch.map(escapeHtml);
  const arcCards = regions.map(({ id, cover, region, title, description }) => `
      <details class="arc arc-feature ${id}" id="${id}">
        <summary>
          <img class="arc-art" src="${assets}covers/${cover}.webp" alt="" width="300" height="450" loading="lazy" decoding="async">
          <span class="arc-region">${region}</span>
          <span class="arc-title">${title}</span>
        </summary>
        <p class="arc-description">${description}</p>
        <ul class="arc-games">
          ${games.filter(game => game.arc === id).map(game =>
            `<li><a href="games/${game.id}/">${escapeHtml(game.title[locale])}</a></li>`).join('')}
        </ul>
      </details>`).join('');
  const mapMarkers = regions.map(({ id, x, y, region }, i) => `
              <a class="map-marker ${id}" href="#${id}" data-region="${id}" style="--x:${x}%;--y:${y}%"
                aria-label="${region}" title="${region}"${i === 0 ? ' aria-current="true"' : ''}><span aria-hidden="true"></span></a>`).join('');
  const regionLinks = regions.map(({ id, region }, i) => `
            <a href="#${id}" data-region="${id}"${i === 0 ? ' aria-current="true"' : ''}>${region}</a>`).join('');
  const mapReadouts = regions.map(({ id, cover, region, title, description }, i) => `
            <article class="atlas-readout ${id}" data-region-panel="${id}"${i ? ' hidden' : ''}>
              <a class="atlas-readout-art" href="games/${cover}/" aria-label="${title}"><img src="${assets}covers/${cover}.webp" alt="" width="300" height="450" decoding="async"${i ? ' loading="lazy"' : ''}></a>
              <div class="atlas-region-copy"><p>${region}</p><strong>${title}</strong><p>${description}</p></div>
              <a class="atlas-readout-link" href="#${id}">${escapeHtml(t.arcOpen)} <span aria-hidden="true">↗</span></a>
            </article>`).join('');
  const headlines = news.map(([date, url], i) => `
          <li><time datetime="${date}">${date}</time><a href="${url}">${escapeHtml(t.news[i])}</a></li>`).join('');

  const content = `
    <section class="hero" aria-labelledby="hero-title">
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">${escapeHtml(t.series)}</p>
          <h1 id="hero-title">${escapeHtml(t.headline[0])}<br><span>${escapeHtml(t.headline[1])}</span></h1>
          <p class="hero-description">${escapeHtml(t.intro)}</p>
          <div class="hero-actions">
            <a class="button primary" href="games/">${escapeHtml(t.browse)}</a>
            <a class="button secondary" href="#story">${escapeHtml(t.start)}</a>
          </div>
        </div>
        <div class="hero-map" data-atlas>
          <figure class="atlas-figure">
            <div class="hero-map-image">
              <a href="${map}" aria-label="${escapeHtml(t.mapOpen)}"><img src="${map}" width="1600" height="947" alt="${escapeHtml(t.mapAlt)}" fetchpriority="high"></a>${mapMarkers}
            </div>
            <figcaption>
              <a href="${map}">${escapeHtml(t.mapOpen)} <span aria-hidden="true">↗</span></a>
              <a href="${mapPublication}">${escapeHtml(t.mapSource)}</a>
            </figcaption>
          </figure>
          <nav class="atlas-regions" aria-label="${escapeHtml(t.atlasLabel)}">${regionLinks}</nav>
          <div class="atlas-readouts">${mapReadouts}</div>
          <span class="visually-hidden" role="status" data-atlas-status></span>
        </div>
      </div>
    </section>
    <section id="games" class="wrap section" aria-labelledby="games-title">
      <div class="section-heading">
        <h2 id="games-title">${escapeHtml(t.arcsHeading)}</h2>
        <a href="games/">${escapeHtml(gameText.allGames)} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="arc-grid">${arcCards}
      </div>
      <p class="source"><a href="${falcom}/kiseki">${escapeHtml(t.official)}</a></p>
    </section>
    <div class="wrap resource-grid">
      <section id="story" class="panel">
        <p class="eyebrow">${escapeHtml(t.nav[1])}</p>
        <h2>${storyTitle}</h2>
        <p>${storyText}</p>
        <ul class="lore-links">
          <li><a href="timeline/">${escapeHtml(lore.timelineTitle)}</a></li>
          <li><a href="characters/">${escapeHtml(lore.characterTitle)}</a></li>
          <li><a href="#liberl" data-open-arc>${storyLink}</a></li>
        </ul>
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
`;
  return renderLayout(locale, { title: t.series, description: t.intro, content });
}

async function writePage(locale, route, html) {
  const folder = new URL(`../docs/${pagePath(locale, route)}`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), html, 'utf8');
}

for (const locale of languages) {
  await writePage(locale, '', renderHome(locale));
  await writePage(locale, 'games/', renderCatalog(locale));
  await writePage(locale, 'timeline/', renderTimeline(locale));
  await writePage(locale, 'characters/', renderCharacterIndex(locale));
  for (const person of characters) {
    await writePage(locale, `characters/${person.id}/`, renderCharacter(locale, person));
  }
  for (const game of games) {
    await writePage(locale, `games/${game.id}/`, renderGame(locale, game));
  }
}
