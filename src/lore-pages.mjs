import { characters } from './characters.mjs';
import { games } from './games.mjs';
import { locales } from './locales.mjs';
import { loreCopy } from './lore-copy.mjs';
import { timeline } from './timeline.mjs';
import { portraits } from './portraits.mjs';
import { escapeHtml as esc, languages, renderLayout } from './layout.mjs';

const peopleById = new Map(characters.map(person => [person.id, person]));
const gamesById = new Map(games.map(game => [game.id, game]));
const gameLink = (id, locale, home) =>
  `<a href="${home}games/${id}/">${esc(gamesById.get(id).title[locale])}</a>`;
const personLink = (id, locale, home) =>
  `<a href="${home}characters/${id}/">${esc(peopleById.get(id).names[locale])}</a>`;

function yearLabel(year, t) {
  if (year === null) return t.yearUnknown;
  return t.year.replace('{year}', String(year));
}

function eventDate(event, locale, t) {
  const year = yearLabel(event.year, t);
  if (!event.month) return year;
  const month = locale === 'en'
    ? new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' }).format(Date.UTC(2000, event.month - 1))
    : t.month.replace('{month}', String(event.month));
  return locale === 'en' ? `${month}, ${year}` : `${year} ${month}`;
}

function sourceLink([label, url]) {
  return `<a href="${esc(url)}">${esc(label)}</a>`;
}

function option(value, label) {
  return `<option value="${esc(value)}">${esc(label)}</option>`;
}

function intro(title, description) {
  return `
    <section class="catalog-intro">
      <div class="wrap">
        <h1>${esc(title)}</h1>
        <p>${esc(description)}</p>
      </div>
    </section>`;
}

function filterPanel(t, searchLabel, field, options) {
  const [name, label] = field;
  return `
    <form class="filters lore-filters" role="search" data-lore-filters hidden>
      <label>${esc(searchLabel)}<input type="search" name="q"></label>
      <label>${esc(label)}<select name="${name}">${option('', t.all)}${options.join('')}</select></label>
      <button type="reset" class="button secondary">${esc(t.reset)}</button>
    </form>
    <p class="game-count" role="status" data-lore-count data-format="${esc(t.results)}" hidden></p>
    <p class="panel" data-lore-empty hidden>${esc(t.noResults)}</p>`;
}

function personNames(person) {
  return [...Object.values(person.names), ...(person.aliases ?? []), ...(person.variants ?? []).map(([name]) => name)];
}

function peopleForLocale(people, locale) {
  const collator = new Intl.Collator(locale);
  return [...people].sort((a, b) => collator.compare(a.names[locale], b.names[locale]));
}

function linkedList(items) {
  return `<ul class="lore-links">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
}

function renderEvent(event, locale, home, { showDate = false } = {}) {
  const t = loreCopy[locale];
  const details = `
        <h3>${esc(event.titles[locale])}</h3>
        <p>${esc(event.summary[locale])}</p>
        <dl class="event-meta">
          <div><dt>${esc(t.people)}</dt><dd>${linkedList(event.characters.map(id => personLink(id, locale, home)))}</dd></div>
          <div><dt>${esc(t.related)}</dt><dd>${linkedList([gameLink(event.game, locale, home)])}</dd></div>
          <div><dt>${esc(t.source)}</dt><dd>${linkedList(event.sources.map(sourceLink))}</dd></div>
        </dl>`;
  const search = [
    event.year ?? '', event.alternateYear ?? '', eventDate(event, locale, t),
    '塞姆利亞 賽姆利亞 塞姆利亚 赛姆利亚 ゼムリア Zemuria',
    ...Object.values(event.titles), ...event.characters.flatMap(id => personNames(peopleById.get(id))),
  ].join(' ');
  return `
      <li class="panel lore-event" id="${event.id}" data-lore-item data-search="${esc(search)}"
          data-facet="${esc(event.characters.join('|'))}">${showDate || event.month ? `
        <p class="event-date">${esc(eventDate(event, locale, t))}</p>` : ''}${event.alternateYear ? `
        <p class="event-date">${esc(t.altDate.replace('{year}', String(event.alternateYear)))}</p>` : ''}${event.spoiler ? `
        <details class="event-spoiler">
          <summary>${esc(t.spoilers)}</summary>${details}
        </details>` : details}
      </li>`;
}

export function renderTimeline(locale) {
  const t = loreCopy[locale];
  const options = peopleForLocale(characters, locale).map(person => option(person.id, person.names[locale]));
  const years = [...new Set(timeline.map(event => event.year))];
  const groups = years.map(year => `
    <section class="year-group" id="year-${year ?? 'unconfirmed'}" data-lore-group>
      <h2>${esc(yearLabel(year, t))}</h2>
      <ol class="event-list">${timeline.filter(event => event.year === year).map(event => renderEvent(event, locale, '../')).join('')}
      </ol>
    </section>`).join('');
  const content = intro(t.timelineTitle, t.timelineIntro) + `
    <div class="wrap catalog">
      <p class="lore-note">${esc(t.timelineNote)}</p>
      <p class="lore-note">${esc(t.spoilerIntro)} <a href="../characters/">${esc(t.characterTitle)}</a></p>${filterPanel(t, t.searchTimeline, ['character', t.filterCharacter], options)}${groups}
    </div>`;
  return renderLayout(locale, { route: 'timeline/', title: t.timelineTitle, description: t.timelineIntro, content, script: 'lore.js' });
}

export function renderCharacterIndex(locale) {
  const t = loreCopy[locale];
  const groups = Object.entries(t.groups).filter(([arc]) => characters.some(person => person.arc === arc));
  const options = groups.map(([arc, label]) => option(arc, label));
  const cards = groups.map(([arc, label]) => `
    <section class="game-group ${arc}" id="${arc}" data-lore-group>
      <h2>${esc(label)}</h2>
      <ul class="game-grid">${peopleForLocale(characters.filter(person => person.arc === arc), locale).map(person => `
        <li class="game-card" data-lore-item data-search="${esc(personNames(person).join(' '))}" data-facet="${arc}">
          <a href="${person.id}/">
            <strong>${esc(person.names[locale])}</strong>
            <span class="game-platforms" lang="${locale === 'en' ? 'ja' : 'en'}">${esc(person.names[locale === 'en' ? 'ja' : 'en'])}</span>
          </a>
        </li>`).join('')}
      </ul>
    </section>`).join('');
  const content = intro(t.characterTitle, t.characterIntro) + `
    <div class="wrap catalog">
      <p class="lore-note">${esc(t.catalogScope)} <a href="../timeline/">${esc(t.timelineTitle)}</a></p>${filterPanel(t, t.searchCharacters, ['arc', t.filterGroup], options)}${cards}
    </div>`;
  return renderLayout(locale, { route: 'characters/', title: t.characterTitle, description: t.characterIntro, content, script: 'lore.js' });
}

function officialPortraits(person) {
  return [...(portraits[person.id] ?? [])].sort((a, b) =>
    gamesById.get(b.game).date.localeCompare(gamesById.get(a.game).date));
}

function renderPortraits(records, locale, title) {
  const t = loreCopy[locale];
  const tabs = records.map(({ game }, i) => {
    const title = gamesById.get(game).title[locale];
    return `
            <button type="button" role="tab" id="art-tab-${game}" aria-controls="art-${game}"
              aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" aria-label="${esc(title)}">${esc(title.split(' — ')[0])}</button>`;
  }).join('');
  const figures = records.map(({ game, image, source }, i) => {
    const gameTitle = gamesById.get(game).title[locale];
    return `
          <figure class="portrait-panel" id="art-${game}"${records.length > 1
            ? ` role="tabpanel" aria-labelledby="art-tab-${game}" tabindex="0"` : ''}${i ? ' hidden' : ''}>
            <div class="portrait-frame">
              <img ${i ? 'data-src' : 'src'}="${esc(image)}" alt="${esc(`${title} · ${gameTitle}`)}"
                referrerpolicy="no-referrer" decoding="async"${i ? '' : ' fetchpriority="high"'}>
            </div>
            <figcaption>${esc(t.portraitSource)} · ${sourceLink(source)} · ${gameLink(game, locale, '../../')}</figcaption>
          </figure>`;
  }).join('');
  return `
        <section class="character-art" aria-labelledby="portrait-heading" data-portrait-gallery>
          <h2 id="portrait-heading">${esc(t.portrait)}</h2>${records.length > 1 ? `
          <div class="portrait-tabs" role="tablist" aria-labelledby="portrait-heading" hidden>${tabs}
          </div>` : ''}${figures}
        </section>`;
}

function renderAppearances(person, records, locale) {
  const t = loreCopy[locale];
  const verified = new Map([
    ...records.map(({ game, source }) => [game, source]),
    ...(person.appearances ?? []),
  ]);
  const related = person.games.filter(game => !verified.has(game));
  return `${verified.size ? `
      <section class="panel">
        <h2>${esc(t.appearances)}</h2>
        ${linkedList([...verified].map(([game, source]) =>
          `${gameLink(game, locale, '../../')} <a class="appearance-source" href="${esc(source[1])}" title="${esc(source[0])}">${esc(t.basis)}</a>`))}
      </section>` : ''}${related.length ? `
      <section class="panel">
        <h2>${esc(t.otherGames)}</h2>
        ${linkedList(related.map(game => gameLink(game, locale, '../../')))}
      </section>` : ''}`;
}

export function renderCharacter(locale, person) {
  const t = loreCopy[locale];
  const title = person.names[locale];
  const description = person.summary[locale];
  const entries = timeline.filter(event => event.characters.includes(person.id));
  const artwork = officialPortraits(person);
  const nameRows = languages.map(lang => {
    const rowSource = person.sources[lang] ?? (lang === 'zh-Hans' ? person.sources['zh-Hant'] : null);
    let status = t.official;
    if (person.provisional?.includes(lang)) status = t.provisional;
    else if (lang === 'zh-Hans' && !person.sources[lang]) status = t.transcription;
    return `
          <div class="name-row">
            <dt lang="${lang}">${esc(locales[lang].language)}</dt>
            <dd><strong lang="${lang}">${esc(person.names[lang])}</strong>
              <span>${esc(status)}${rowSource ? ` · <a href="${esc(rowSource[1])}" title="${esc(rowSource[0])}">${esc(t.basis)}</a>` : ''}</span>
            </dd>
          </div>`;
  }).join('');
  const content = `
    <section class="${artwork.length ? `game-cover character-cover ${person.arc}` : 'catalog-intro'}">
      <div class="wrap${artwork.length ? ' game-cover-inner' : ''}">
        <div class="cover-copy">
          <p class="breadcrumbs"><a href="../">${esc(t.characterTitle)}</a> <span aria-hidden="true">/</span> <a href="../#${person.arc}">${esc(t.groups[person.arc])}</a></p>
          <h1>${esc(title)}</h1>
          <p class="cover-description">${esc(description)}</p>${artwork.length ? '' : `
          <p class="portrait-missing">${esc(t.portraitMissing)}</p>`}
        </div>${artwork.length ? renderPortraits(artwork, locale, title) : ''}
      </div>
    </section>
    <div class="wrap game-detail character-detail">
      <div class="character-facts">
      <section class="panel">
        <h2>${esc(t.named)}</h2>
        <dl class="name-list">${nameRows}
        </dl>${(person.variants ?? []).map(([name, lang, source]) => `
        <p class="name-variant">${esc(t.storeVariant)} <strong lang="${lang}">${esc(name)}</strong> · ${sourceLink(source)}</p>`).join('')}
      </section>${renderAppearances(person, artwork, locale)}
      </div>
      <section class="profile-events">
        <h2>${esc(t.events)}</h2>
        <p class="lore-note">${esc(t.spoilerIntro)}</p>
        <p class="lore-note"><a href="../../timeline/?character=${person.id}">${esc(t.goTimeline)}</a></p>
        ${entries.length ? `<ol class="event-list">${entries.map(event => renderEvent(event, locale, '../../', { showDate: true })).join('')}</ol>` : `<p>${esc(t.none)}</p>`}
      </section>
    </div>`;
  return renderLayout(locale, {
    route: `characters/${person.id}/`, title, description, content,
    script: artwork.length > 1 ? 'portraits.js' : undefined,
  });
}

export function renderGameLore(locale, id) {
  const t = loreCopy[locale];
  const people = characters.filter(person =>
    person.games.includes(id) || portraits[person.id]?.some(art => art.game === id) ||
    person.appearances?.some(([game]) => game === id));
  const events = timeline.filter(event => event.game === id);
  if (!people.length && !events.length) return '';
  return `
      <section class="panel game-lore" id="lore">
        <h2>${esc(t.gameLore)}</h2>${people.length ? `
        <div class="game-lore-group">
          <h3>${esc(t.characters)}</h3>
          <ul class="cast-grid">${people.map(person => `<li>${personLink(person.id, locale, '../../')}</li>`).join('')}</ul>
        </div>` : ''}${events.length ? `
        <div class="game-lore-group">
          <h3>${esc(t.timeline)}</h3>
          <ol class="game-event-list">${events.map(event => `
            <li><a href="../../timeline/#${event.id}">
              <span class="game-event-date">${esc(eventDate(event, locale, t))}</span>
              <span>${esc(event.spoiler ? t.spoilers : event.titles[locale])}</span>
            </a></li>`).join('')}
          </ol>
        </div>` : ''}
      </section>`;
}
