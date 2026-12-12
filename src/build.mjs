import { mkdir, writeFile } from 'node:fs/promises';
import { locales } from './locales.mjs';
import { gameCopy } from './game-copy.mjs';
import { games } from './games.mjs';
import { characters } from './characters.mjs';
import { loreCopy } from './lore-copy.mjs';
import { renderCharacter, renderCharacterIndex, renderTimeline } from './lore-pages.mjs';
import { renderCatalog, renderFeaturedCovers, renderGame } from './game-pages.mjs';
import { escapeHtml, languages, pagePath, pageRoot, renderLayout } from './layout.mjs';

const falcom = 'https://www.falcom.co.jp';
const mapPublication = 'https://m.ruliweb.com/ps/board/300001/read/2310449';
const arcs = ['liberl', 'crossbell', 'erebonia', 'calvard'];
const news = [
  ['2026-11-26', falcom + '/archives/245314'],
  ['2026-10-30', falcom + '/archives/248212'],
];
function renderHome(locale) {
  const t = locales[locale];
  const gameText = gameCopy[locale];
  const lore = loreCopy[locale];
  const map = `${pageRoot(locale, '')}assets/zemuria-map.webp`;
  const [storyTitle, storyText, storyLink] = t.story.map(escapeHtml);
  const [guideTitle, guideText, guideLink] = t.guide.map(escapeHtml);
  const [merchTitle, merchText, merchLink, merchExample] = t.merch.map(escapeHtml);
  const arcCards = t.arcs.map(([region, title, description], i) => `
      <details class="arc ${arcs[i]}" id="${arcs[i]}">
        <summary>
          <span class="arc-region">${escapeHtml(region)}</span>
          <span class="arc-title">${escapeHtml(title)}</span>
          <span class="arc-description">${escapeHtml(description)}</span>
        </summary>
        <ul class="arc-games">
          ${games.filter(game => game.arc === arcs[i]).map(game =>
            `<li><a href="games/${game.id}/">${escapeHtml(game.title[locale])}</a></li>`).join('')}
        </ul>
      </details>`).join('');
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
        <figure class="hero-map">
          <a class="hero-map-image" href="${map}" aria-label="${escapeHtml(t.mapOpen)}">
            <img src="${map}" width="1600" height="947" alt="${escapeHtml(t.mapAlt)}" fetchpriority="high">
          </a>
          <figcaption><a href="${mapPublication}">${escapeHtml(t.mapSource)}</a></figcaption>
        </figure>
      </div>
    </section>
    <section id="games" class="wrap section" aria-labelledby="games-title">
      <div class="section-heading">
        <h2 id="games-title">${escapeHtml(t.arcsHeading)}</h2>
        <a href="games/">${escapeHtml(gameText.allGames)} <span aria-hidden="true">↗</span></a>
      </div>
      ${renderFeaturedCovers(locale, ['sky-1st', 'zero', 'cold-steel', 'daybreak'])}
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
