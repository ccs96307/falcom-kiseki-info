import { characters } from './characters.mjs';
import { games } from './games.mjs';
import { locales } from './locales.mjs';
import { loreCopy } from './lore-copy.mjs';
import { timeline } from './timeline.mjs';
import { escapeHtml as esc, languages, renderLayout } from './layout.mjs';

const peopleById = new Map(characters.map(person => [person.id, person]));
const gamesById = new Map(games.map(game => [game.id, game]));
const gameLink = (id, locale, home) =>
  `<a href="${home}games/${id}/">${esc(gamesById.get(id).title[locale])}</a>`;
const personLink = (id, locale, home) =>
  `<a href="${home}characters/${id}/">${esc(peopleById.get(id).names[locale])}</a>`;

function yearLabel(year, t) {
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
    event.year, event.alternateYear ?? '', eventDate(event, locale, t),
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
    <section class="year-group" id="year-${year}" data-lore-group>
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
  const groups = Object.entries(t.groups);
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

export function renderCharacter(locale, person) {
  const t = loreCopy[locale];
  const title = person.names[locale];
  const description = person.summary[locale];
  const entries = timeline.filter(event => event.characters.includes(person.id));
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
    <section class="catalog-intro">
      <div class="wrap">
        <p class="breadcrumbs"><a href="../">${esc(t.characterTitle)}</a> <span aria-hidden="true">/</span> <a href="../#${person.arc}">${esc(t.groups[person.arc])}</a></p>
        <h1>${esc(title)}</h1>
        <p>${esc(description)}</p>
      </div>
    </section>
    <div class="wrap game-detail">
      <section class="panel">
        <h2>${esc(t.named)}</h2>
        <dl class="name-list">${nameRows}
        </dl>${(person.variants ?? []).map(([name, lang, source]) => `
        <p class="name-variant">${esc(t.storeVariant)} <strong lang="${lang}">${esc(name)}</strong> · ${sourceLink(source)}</p>`).join('')}
      </section>
      <section class="panel">
        <h2>${esc(t.related)}</h2>
        ${linkedList(person.games.map(id => gameLink(id, locale, '../../')))}
      </section>
      <section class="profile-events">
        <h2>${esc(t.events)}</h2>
        <p class="lore-note">${esc(t.spoilerIntro)}</p>
        <p class="lore-note"><a href="../../timeline/?character=${person.id}">${esc(t.goTimeline)}</a></p>
        ${entries.length ? `<ol class="event-list">${entries.map(event => renderEvent(event, locale, '../../', { showDate: true })).join('')}</ol>` : `<p>${esc(t.none)}</p>`}
      </section>
    </div>`;
  return renderLayout(locale, { route: `characters/${person.id}/`, title, description, content });
}

export function renderGameLore(locale, id) {
  const t = loreCopy[locale];
  const people = characters.filter(person => person.games.includes(id));
  const events = timeline.filter(event => event.game === id);
  if (!people.length && !events.length) return '';
  return `
      <section class="panel" id="lore">
        <h2>${esc(t.gameLore)}</h2>
        ${linkedList([
          ...people.map(person => personLink(person.id, locale, '../../')),
          ...events.map(event => `<a href="../../timeline/#${event.id}">${esc(eventDate(event, locale, t))} · ${esc(event.spoiler ? t.spoilers : event.titles[locale])}</a>`),
        ])}
      </section>`;
}
