import { completionCopy } from './completion-copy.mjs';
import { chapterNotes } from './completion-notes.mjs';
import { completionRoutes } from './completion-routes.mjs';
import { consoleTrophies } from './console-trophies.mjs';
import { escapeHtml as esc, pageRoot, renderLayout } from './layout.mjs';
import { storyTrophies, versionNotes } from './completion-versions.mjs';
import { guardSpoiler, renderTrophyCatalog, trophyCatalogTitle } from './trophy-catalog.mjs';

const categories = ['quest', 'item', 'goal'];

function heading(t, tokens) {
  return tokens.map(token => {
    const [key, n] = token.split(':');
    return t[key].replace('{n}', n ?? '');
  }).join(' · ');
}

function renderChapterFields(t, locale, notes, trophy, id, records) {
  const [source, ...tiers] = trophy ?? [];
  const rank = ['bronze', 'silver', 'gold'].find((_, i) => tiers[i]?.split(' ').includes(id));
  const entry = rank && records?.find(record => record.id === source);
  return categories.map(kind => {
    const note = notes?.[kind]?.[locale];
    const milestone = kind === 'goal' && entry;
    return `
              <div><dt>${esc(t[kind])}</dt><dd>${note ? esc(note) : milestone ? '' : esc(t.notePending)}${milestone ? `
                <p class="completion-milestone">${esc(t.clearTrophy)}
                  <a href="https://psray.net/trophies/${entry.id}">${esc(t[rank])} · ${esc(entry.psn)} ↗</a>
                </p>` : ''}</dd></div>`;
  }).join('');
}

function references(sources, t) {
  return `<ul class="wiki-links">${sources.map(([kind, url, label]) =>
    `<li><a href="${esc(url)}">${esc(t[kind])}${label ? ` · ${esc(t[label])}` : ''} ↗</a></li>`).join('')}</ul>`;
}

export function renderCompletionPage(locale, game) {
  const t = completionCopy(locale);
  const route = `guides/${game.id}/`;
  const title = game.title[locale];
  const guide = completionRoutes[game.id];
  const chapters = guide?.chapters ?? [];
  const notes = chapterNotes[game.id] ?? {};
  const records = consoleTrophies[game.id];
  const version = versionNotes[game.id];
  const trophy = storyTrophies[game.id];
  const guideLinks = [
    ['../', t.guideIndex],
    [`../../games/${game.id}/`, t.overview],
    ['#trophies', trophyCatalogTitle(locale)],
    ...(chapters.length ? [['#chapters', t.contents]] : []),
  ];
  const chapterLinks = chapters.map(([id, tokens]) => `<a href="#${id}">${esc(heading(t, tokens))}</a>`).join('');
  const content = `
    <section class="catalog-intro completion-intro">
      <div class="wrap guide-banner">
        <a class="guide-cover" href="../../games/${game.id}/"><img src="${pageRoot(locale, route)}assets/covers/${game.id}.webp" alt="${esc(t.overview)}"></a>
        <div><p class="breadcrumbs"><a href="../">${esc(t.guideIndex)}</a></p>
        <h1>${esc(title)}</h1>
        <p>${esc(trophyCatalogTitle(locale))} · ${esc(t.contents)}</p></div>
      </div>
    </section>
    <div class="wrap completion-layout">
      <nav class="wiki-toc" aria-label="${esc(t.title)}">${guideLinks.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join('')}</nav>
${renderTrophyCatalog(locale, game, records)}
      <section class="completion-chapters" id="chapters">
        <h2>${esc(t.contents)}</h2>${guide ? `
        <p><strong>${esc(t.titles)}</strong> · ${esc(guide.edition[locale])}</p>${guide.sources?.length ? references(guide.sources, t) : ''}
        <p class="wiki-note">${esc(t.content)} ${esc(t.status)}</p>${version ? `
        <p class="completion-version">${esc(version.note[locale])} <a href="${esc(version.source)}">${esc(t.reference)} ↗</a></p>` : ''}` : `
        <p>${esc(t.pending)}</p>
        <a href="${esc(game.source)}">${esc(t.primary)} ↗</a>`}${chapters.length ? `
        <nav class="wiki-toc" aria-label="${esc(t.contents)}">${chapterLinks}</nav>
        <div class="completion-cards">${chapters.map(([id, tokens, ...sources]) => `
          <article class="panel completion-chapter" id="${id}">
            <h3>${esc(heading(t, tokens))}</h3>
            ${guardSpoiler(locale, `<dl>${renderChapterFields(t, locale, notes[id], trophy, id, records)}</dl>`)}
            ${references(sources, t)}
          </article>`).join('')}
        </div>` : ''}
      </section>
    </div>`;
  return renderLayout(locale, { route, title: `${title} · ${t.title}`, description: t.intro, content, gameId: game.id, script: 'trophies.js' });
}
