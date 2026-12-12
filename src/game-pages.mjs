import { gameCovers } from './game-covers.mjs';
import { gameCopy } from './game-copy.mjs';
import { gameMusic, musicCopy } from './game-music.mjs';
import { editions, gameGroups, gameReferences, games } from './games.mjs';
import { escapeHtml as esc, pageRoot, renderLayout } from './layout.mjs';
import { loreCopy } from './lore-copy.mjs';
import { renderGameLore } from './lore-pages.mjs';
import { renderGameWiki } from './wiki-pages.mjs';
import { wikiCopy } from './wiki-copy.mjs';

const allPlatforms = [...new Set(games.flatMap(game => game.platforms))].sort();

function dateLabel(date, t) {
  return date ? `<time datetime="${date}">${date}</time>` : esc(t.undated);
}

function option(value, label) {
  return `<option value="${esc(value)}">${esc(label)}</option>`;
}

function coverImage(game, cover, assets) {
  return `src="${assets}covers/${game.id}.webp" width="${cover.width}" height="${cover.height}"`;
}

function renderCoverTile(game, locale, link, assets, filterAttributes = '') {
  const t = gameCopy[locale];
  const cover = gameCovers[game.id];
  return `
        <li class="game-card cover-card ${game.arc}${cover ? '' : ' cover-unannounced'}"${filterAttributes}>
          <a href="${link}">
            <div class="cover-tile">${cover
              ? `<img ${coverImage(game, cover, assets)} alt="" loading="lazy" decoding="async">`
              : `<span>${esc(t.coverPending)}</span>`}</div>
            <div class="cover-card-copy">
              <strong>${esc(game.title[locale])}</strong>
              <span class="game-meta">${esc(t.types[game.type])} · ${dateLabel(game.date, t)}</span>
              <span class="game-platforms">${esc(game.platforms.join(' · '))}</span>
            </div>
          </a>
        </li>`;
}

export function renderCatalog(locale) {
  const t = gameCopy[locale];
  const assets = pageRoot(locale, 'games/') + 'assets/';
  const groups = gameGroups.map((arc, i) => `
    <section id="${arc}" class="game-group ${arc}" data-game-group>
      <h2>${esc(t.groups[i])}</h2>
      <ul class="game-grid cover-grid">${games.filter(game => game.arc === arc).map(game =>
        renderCoverTile(game, locale, `${game.id}/`, assets,
          ` data-game data-titles="${esc(Object.values(game.title).join(' '))}" data-arc="${arc}" data-type="${game.type}" data-platforms="${esc(game.platforms.join('|'))}"`)).join('')}
      </ul>
    </section>`).join('');
  const content = `
    <section class="catalog-intro">
      <div class="wrap">
        <h1>${esc(t.heading)}</h1>
        <p>${esc(t.intro)}</p>
      </div>
    </section>
    <div class="wrap catalog">
      <form class="filters" role="search" data-game-filters hidden>
        <label class="filter-search">${esc(t.search)}
          <input type="search" name="query">
        </label>
        <label>${esc(t.arc)}
          <select name="arc">
            ${option('', t.all)}${gameGroups.map((arc, i) => option(arc, t.groups[i])).join('')}
          </select>
        </label>
        <label>${esc(t.type)}
          <select name="type">
            ${option('', t.all)}${Object.entries(t.types).map(([type, label]) => option(type, label)).join('')}
          </select>
        </label>
        <label>${esc(t.platform)}
          <select name="platform">
            ${option('', t.all)}${allPlatforms.map(platform => option(platform, platform)).join('')}
          </select>
        </label>
        <button type="reset" class="button secondary">${esc(t.clear)}</button>
      </form>
      <p class="game-count" role="status" data-game-count data-format="${esc(t.count)}" hidden></p>
      <p class="panel" data-game-empty hidden>${esc(t.empty)}</p>${groups}
    </div>`;
  return renderLayout(locale, {
    route: 'games/', title: t.heading, description: t.intro, content, script: 'games.js',
  });
}

function renderEditions(locale, t, entries) {
  const names = new Intl.DisplayNames(locale, { type: 'language' });
  const rows = entries.map(edition => `
          <tr>
            <th scope="row"><a href="${esc(edition.url)}">${esc(edition.label[locale])}</a></th>
            <td>${esc(t[edition.region])}</td>
            <td>${dateLabel(edition.date, t)}</td>
            <td>${esc(edition.platforms.join(' · '))}</td>
            <td>${esc(edition.languages.map(code => names.of(code)).join(' · '))}</td>
          </tr>`).join('');
  return `
      <section class="panel" id="editions" aria-labelledby="editions-title">
        <h2 id="editions-title">${esc(t.editions)}</h2>
        <div class="edition-table" tabindex="0" role="region" aria-labelledby="editions-title">
          <table>
            <thead><tr>
              ${[t.edition, t.region, t.editionDate, t.editionPlatform, t.languages].map(label => `<th scope="col">${esc(label)}</th>`).join('')}
            </tr></thead>
            <tbody>${rows}
            </tbody>
          </table>
        </div>
      </section>`;
}

function renderCover(game, title, t, assets, musicPending) {
  const cover = gameCovers[game.id];
  if (!cover) {
    return `
        <div class="cover-announcement">
          <p>${esc(t.coverPending)}</p>
          <a href="${esc(game.source)}">${esc(t.announcement)}</a>${musicPending ? `
          <p>${esc(musicPending)}</p>` : ''}
        </div>`;
  }
  return `
        <figure class="cover-art ${cover.width < cover.height ? 'portrait' : 'landscape'}">
          <img ${coverImage(game, cover, assets)} alt="${esc(t.coverAlt.replace('{title}', title))}"
            fetchpriority="high" decoding="async">
          <figcaption><a href="${esc(cover.source)}">${esc(t.coverSource)} · ${esc(cover.credit)}</a></figcaption>
        </figure>`;
}

function musicLauncher(track, t) {
  if (!track) return '';
  return `
          <button type="button" class="sound-launch" data-music-toggle hidden
            aria-expanded="false" aria-controls="sound-dock">
            <span aria-hidden="true">♫</span> ${esc(t.heading)}
          </button>
          <noscript><a class="sound-launch" href="${esc(track.source)}">${esc(t.source)} ↗</a></noscript>`;
}

function renderMusic(track, t, gameTitle) {
  if (!track) return '';
  const title = track.title ?? gameTitle;
  return `
    <aside id="sound-dock" class="sound-dock" aria-label="${esc(t.heading)}" data-game-music
      data-embed="${esc(track.embed)}" data-track="${esc(title)}" hidden>
      <div class="sound-header">
        <span class="sound-icon" aria-hidden="true">♫</span>
        <div class="sound-title">
          <strong title="${esc(title)}">${esc(title)}</strong>
          <small title="${esc(t[track.kind])} · ${esc(track.credit)}">${esc(t[track.kind])} · ${esc(track.credit)}</small>
        </div>
        <button type="button" class="sound-close" data-music-close title="${esc(t.close)}"
          aria-label="${esc(t.close)}"><span aria-hidden="true">×</span></button>
      </div>
      <div class="sound-video" data-music-slot></div>
      <div class="sound-settings">
        <label><input type="checkbox" data-music-auto aria-label="${esc(t.autoLabel)}"> ${esc(t.auto)}</label>
        <a href="${esc(track.source)}" aria-label="${esc(t.source)}">YouTube <span aria-hidden="true">↗</span></a>
      </div>${track.soundtrack ? `
      <p class="sound-source">${esc(t.soundtrack)} · <a href="${esc(track.soundtrack.url)}">${esc(track.soundtrack.title)}</a></p>` : ''}
    </aside>`;
}

export function renderGame(locale, game) {
  const t = gameCopy[locale];
  const title = game.title[locale];
  const description = game.summary[locale];
  const [mainTitle, subtitle] = title.split(' — ');
  const route = `games/${game.id}/`;
  const entries = editions[game.id] ?? [];
  const related = games.filter(other => other.id === game.relation || other.relation === game.id);
  const assets = pageRoot(locale, route) + 'assets/';
  const cover = gameCovers[game.id];
  const track = gameMusic[game.id];
  const music = musicCopy[locale];
  const lore = renderGameLore(locale, game.id);
  const wiki = wikiCopy(locale);
  const article = renderGameWiki(locale, game);
  const content = `
    <section class="game-cover game-feature ${game.arc}" aria-labelledby="game-title">
${cover ? `<div class="game-feature-backdrop" aria-hidden="true"><img ${coverImage(game, cover, assets)} alt="" decoding="async"></div>` : ''}
      <div class="wrap game-cover-inner">
        <div class="cover-copy">
          <p class="breadcrumbs"><a href="../">${esc(t.heading)}</a> <span aria-hidden="true">/</span>
            <a href="../#${game.arc}">${esc(t.groups[gameGroups.indexOf(game.arc)])}</a></p>
          <h1 id="game-title">${esc(mainTitle)}${subtitle ? ` <span class="game-subtitle">— ${esc(subtitle)}</span>` : ''}</h1>
          <p class="cover-description">${esc(description)}</p>
          <dl class="game-facts">
            <div><dt>${esc(t.type)}</dt><dd>${esc(t.types[game.type])}</dd></div>
            <div><dt>${esc(t.date)}</dt><dd>${dateLabel(game.date, t)}</dd></div>
            <div><dt>${esc(t.platform)}</dt><dd>${esc(game.platforms.join(' · ') || t.undated)}</dd></div>
          </dl>
          <div class="game-actions">${musicLauncher(track, music)}
            <a class="game-official" href="${esc(game.source)}">${esc(t.primary)} <span aria-hidden="true">↗</span></a>
          </div>
        </div>${renderCover(game, title, t, assets, track ? null : music.pending)}
      </div>
    </section>
    <div class="wrap wiki-game-nav">
      <nav class="wiki-toc" aria-label="${esc(wiki.contents)}">
        <a href="#story">${esc(wiki.story)}</a>${lore ? `
        <a href="#lore">${esc(loreCopy[locale].gameLore)}</a>` : ''}
        <a href="#guide">${esc(wiki.guide)}</a>
        <a href="#achievements">${esc(wiki.achievements)}</a>${entries.length ? `
        <a href="#editions">${esc(t.editions)}</a>` : ''}
        <a href="#sources">${esc(t.sources)}</a>
      </nav>
    </div>
    <div class="wrap game-detail game-article">
      <div class="game-reading">${article.story}${lore}${article.guide}${entries.length ? renderEditions(locale, t, entries) : ''}</div>
      <div class="game-rail">${related.length ? `
        <section class="panel">
          <h2>${esc(t.related)}</h2>
          <ul class="related-grid">${related.map(other => renderCoverTile(other, locale, `../${other.id}/`, assets)).join('')}</ul>
        </section>` : ''}
        <section class="panel" id="sources">
          <h2>${esc(t.sources)}</h2>
          <ul class="game-source-list">
            <li><a href="${esc(game.source)}">${esc(t.primary)}</a></li>
            ${Object.entries(gameReferences).map(([name, url]) => `<li><a href="${url}">${esc(t[name])}</a></li>`).join('')}
          </ul>
        </section>
      </div>
    </div>`;
  return renderLayout(locale, {
    route, title, description, content, floating: renderMusic(track, music, title),
    script: track ? 'game-music.js' : undefined,
  });
}
