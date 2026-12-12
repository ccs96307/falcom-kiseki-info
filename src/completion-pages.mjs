import { completionCopy } from './completion-copy.mjs';
import { chapterNotes } from './completion-notes.mjs';
import { completionRoutes } from './completion-routes.mjs';
import { consoleTrophies } from './console-trophies.mjs';
import { escapeHtml as esc, renderLayout } from './layout.mjs';
import { storyTrophies, versionNotes } from './completion-versions.mjs';

const categories = ['quest', 'item', 'goal'];

function heading(t, tokens) {
  return tokens.map(token => {
    const [key, n] = token.split(':');
    return t[key].replace('{n}', n ?? '');
  }).join(' · ');
}

function renderTrophies(t, locale, records, source) {
  const languages = new Intl.DisplayNames(locale, { type: 'language', languageDisplay: 'standard' });
  const regions = new Intl.DisplayNames(locale, { type: 'region' });
  const rows = records?.map(({ id, psn, platform, language, region, tiers }) => {
    const [p, g, s, b] = tiers;
    const types = t.tiers.replace('{p}', p).replace('{g}', g).replace('{s}', s).replace('{b}', b);
    return `
      <tr>
        <th scope="row">${esc(platform)}</th>
        <td><code>${esc(psn)}</code></td>
        <td>${esc(languages.of(language))}${region ? ` · ${esc(regions.of(region === 'AS' ? '142' : region))}` : ''}</td>
        <td><strong>${esc(t.count.replace('{n}', String(p + g + s + b)))}</strong><small>${esc(types)}</small></td>
        <td><a href="https://psray.net/trophies/${id}" aria-label="${esc(t.list + ' · ' + psn)}">PSRay ↗</a></td>
      </tr>`;
  }).join('');
  return `
    <section class="panel completion-trophies" id="trophies" aria-labelledby="trophy-title">
      <h2 id="trophy-title">${esc(t.trophy)}</h2>${rows ? `
      <p>${esc(t.trophyIntro)}</p>
      <div class="edition-table" tabindex="0" role="region" aria-labelledby="trophy-title">
        <table>
          <thead><tr>${['platform', 'psn', 'language', 'counts', 'list'].map(key => `<th scope="col">${esc(t[key])}</th>`).join('')}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="wiki-note">${esc(t.switch)}</p>` : `
      <p>${esc(t.pending)}</p>
      <a href="${esc(source)}">${esc(t.primary)} ↗</a>`}
    </section>`;
}

function renderChapterFields(t, locale, notes, trophy, id, records) {
  const [source, ...tiers] = trophy ?? [];
  const rank = ['bronze', 'silver', 'gold'].find((_, i) => tiers[i]?.split(' ').includes(id));
  const entry = rank && records.find(record => record.id === source);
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
    ['#trophies', t.trophy],
    ...(chapters.length ? [['#chapters', t.contents]] : []),
  ];
  const chapterLinks = chapters.map(([id, tokens]) => `<a href="#${id}">${esc(heading(t, tokens))}</a>`).join('');
  const content = `
    <section class="catalog-intro completion-intro">
      <div class="wrap">
        <p class="breadcrumbs"><a href="../">${esc(t.guideIndex)}</a></p>
        <h1>${esc(title)}</h1>
        <p>${esc(t.title)}</p>
      </div>
    </section>
    <div class="wrap completion-layout">
      <nav class="wiki-toc" aria-label="${esc(t.title)}">${guideLinks.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join('')}</nav>
${renderTrophies(t, locale, records, game.source)}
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
            <dl>${renderChapterFields(t, locale, notes[id], trophy, id, records)}
            </dl>
            ${references(sources, t)}
          </article>`).join('')}
        </div>` : ''}
      </section>
    </div>`;
  return renderLayout(locale, { route, title: `${title} · ${t.title}`, description: t.intro, content });
}
