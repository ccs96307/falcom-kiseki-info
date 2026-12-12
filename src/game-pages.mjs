import { gameCovers } from './game-covers.mjs';
import { gameCopy } from './game-copy.mjs';
import { gameMusic, musicCopy } from './game-music.mjs';
import { editions, gameGroups, gameReferences, games } from './games.mjs';
import { escapeHtml as esc, pageRoot, renderLayout } from './layout.mjs';
import { renderGameLore } from './lore-pages.mjs';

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
        <li class="game-card cover-card ${game.arc}"${filterAttributes}>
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
      <section class="panel" aria-labelledby="editions-title">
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

function renderCover(game, title, t, assets) {
  const cover = gameCovers[game.id];
  if (!cover) {
    return `
        <div class="cover-announcement">
          <p>${esc(t.coverPending)}</p>
          <a href="${esc(game.source)}">${esc(t.announcement)}</a>
        </div>`;
  }
  return `
        <figure class="cover-art ${cover.width < cover.height ? 'portrait' : 'landscape'}">
          <img ${coverImage(game, cover, assets)} alt="${esc(t.coverAlt.replace('{title}', title))}"
            fetchpriority="high" decoding="async">
          <figcaption><a href="${esc(cover.source)}">${esc(t.coverSource)} · ${esc(cover.credit)}</a></figcaption>
        </figure>`;
}

function renderMusic(game, locale, gameTitle) {
  const t = musicCopy[locale];
  const track = gameMusic[game.id];
  if (!track) {
    return `
      <section class="panel game-music" aria-labelledby="game-music-title">
        <h2 id="game-music-title">${esc(t.heading)}</h2>
        <p>${esc(t.pending)}</p>
      </section>`;
  }

  const title = track.title ?? gameTitle;
  return `
      <section class="panel game-music" aria-labelledby="game-music-title" data-game-music
        data-embed="${esc(track.embed)}" data-track="${esc(title)}">
        <div class="music-strip">
          <span class="music-symbol" aria-hidden="true">♫</span>
          <div class="music-title">
            <h2 id="game-music-title">${esc(t.heading)}</h2>
            <strong>${esc(title)}</strong>
            <p>${esc(t[track.kind])} · ${esc(track.credit)}</p>
          </div>
          <div class="music-actions">
            <button type="button" class="button secondary music-toggle" data-music-toggle data-music-controls hidden
              data-open="${esc(t.open)}" data-close="${esc(t.close)}" aria-expanded="false" aria-controls="music-slot"><span>${esc(t.open)}</span></button>
            <a href="${esc(track.source)}">${esc(t.source)} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="music-slot" id="music-slot" data-music-slot hidden></div>
        <div class="music-preferences" data-music-preference hidden>
          <label><input type="checkbox" data-music-auto> ${esc(t.auto)}</label>
          <p data-music-hint hidden>${esc(t.hint)}</p>
        </div>${track.soundtrack ? `
        <p class="music-track-source">${esc(t.soundtrack)} · <a href="${esc(track.soundtrack.url)}">${esc(track.soundtrack.title)}</a></p>` : ''}
      </section>`;
}

export function renderGame(locale, game) {
  const t = gameCopy[locale];
  const title = game.title[locale];
  const description = game.summary[locale];
  const route = `games/${game.id}/`;
  const entries = editions[game.id] ?? [];
  const related = games.filter(other => other.id === game.relation || other.relation === game.id);
  const content = `
    <section class="game-cover ${game.arc}" aria-labelledby="game-title">
      <div class="wrap game-cover-inner">
        <div class="cover-copy">
          <p class="breadcrumbs"><a href="../">${esc(t.heading)}</a> <span aria-hidden="true">/</span>
            <a href="../#${game.arc}">${esc(t.groups[gameGroups.indexOf(game.arc)])}</a></p>
          <h1 id="game-title">${esc(title)}</h1>
          <p class="cover-description">${esc(description)}</p>
        </div>${renderCover(game, title, t, pageRoot(locale, route) + 'assets/')}
      </div>
    </section>
    <div class="wrap game-detail">${renderMusic(game, locale, title)}
      <dl class="game-facts">
        <div><dt>${esc(t.type)}</dt><dd>${esc(t.types[game.type])}</dd></div>
        <div><dt>${esc(t.date)}</dt><dd>${dateLabel(game.date, t)}</dd></div>
        <div><dt>${esc(t.platform)}</dt><dd>${esc(game.platforms.join(' · ') || t.undated)}</dd></div>
      </dl>${renderGameLore(locale, game.id)}${entries.length ? renderEditions(locale, t, entries) : ''}${related.length ? `
      <section class="panel">
        <h2>${esc(t.related)}</h2>
        <ul class="detail-links">${related.map(other => `<li><a href="../${other.id}/">${esc(other.title[locale])}</a></li>`).join('')}</ul>
      </section>` : ''}
      <section class="panel">
        <h2>${esc(t.sources)}</h2>
        <ul class="detail-links">
          <li><a href="${esc(game.source)}">${esc(t.primary)}</a></li>
          ${Object.entries(gameReferences).map(([name, url]) => `<li><a href="${url}">${esc(t[name])}</a></li>`).join('')}
        </ul>
      </section>
    </div>`;
  return renderLayout(locale, { route, title, description, content, script: gameMusic[game.id] ? 'game-music.js' : undefined });
}
