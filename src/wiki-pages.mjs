import { completionCopy } from './completion-copy.mjs';
import { guardSpoiler, trophyCatalogTitle } from './trophy-catalog.mjs';
import { characters } from './characters.mjs';
import { gameCopy } from './game-copy.mjs';
import { gameGroups, games } from './games.mjs';
import { escapeHtml as esc, pageRoot, renderLayout } from './layout.mjs';
import { loreSources } from './lore-sources.mjs';
import { timeline } from './timeline.mjs';
import { cloudedLeopardAchievements, steamAchievements, wikiArticles } from './wiki-content.mjs';
import { wikiCopy } from './wiki-copy.mjs';

const falcom = 'https://www.falcom.co.jp';
const storyReferences = {
  'sky-fc': loreSources.skyStory[1],
  'sky-sc': falcom + '/sorasc_psp/story.html',
  'sky-3rd': loreSources.skyThird[1],
  'sky-1st': loreSources.skyStory[1],
  'sky-2nd': falcom + '/sora2/story/',
  zero: loreSources.crossbellJa[1],
  azure: loreSources.crossbellJa[1],
  'cold-steel': loreSources.classSevenJa[1],
  'cold-steel-2': loreSources.classSeven[1],
  'cold-steel-3': loreSources.branchCampus[1],
  'cold-steel-4': loreSources.branchCampusZh[1],
  reverie: loreSources.crossbellResolution[1],
  daybreak: loreSources.daybreakStory[1],
  'daybreak-2': loreSources.daybreak2Story[1],
  horizon: falcom + '/kai/story/',
  'horizon-sequel': falcom + '/kai2/',
  nayuta: 'https://www.nisamerica.com/games/legend-nayuta-boundless-trails',
  'ys-vs-trails': falcom + '/ys_vs_sora/top.html',
  akatsuki: falcom + '/license-data/userjoy',
  'akatsuki-mobile': falcom + '/archives/13457',
};
const officialGuides = {
  'sky-sc': { system: falcom + '/ed6_sc/system/03/system_03.html' },
  'sky-1st': {
    book: falcom + '/book-data/bk-0170-00',
    manual: falcom + '/manual/sora/',
  },
  'sky-2nd': {
    book: falcom + '/archives/245314',
    manual: falcom + '/manual/sora2/page/03/03.html',
  },
  zero: { book: [falcom + '/book-data/b054', 'PSP'] },
  azure: { book: [falcom + '/book-data/bk-0064-00', 'PSP'] },
  'cold-steel': { book: [falcom + '/sen/product/book.html', 'PS3 / PS Vita'] },
  'cold-steel-2': { book: [falcom + '/sen2/product/book.html', 'PS3 / PS Vita'] },
  'cold-steel-3': { book: [falcom + '/book-data/bk-0140-00-2', 'PS4'] },
  'cold-steel-4': { book: [falcom + '/book-data/bk-0146-00', 'PS4'] },
  reverie: { book: ['https://www.kadokawa.co.jp/product/322006000583/', 'PS4'] },
  daybreak: { book: [falcom + '/book-data/bk-0158-00', 'PS4'] },
  'daybreak-2': { book: [falcom + '/book-data/bk-0163-00', 'PS4 / PS5'] },
  horizon: { book: [falcom + '/book-data/bk-0167-00', 'PS4 / PS5'], system: falcom + '/kai/system/' },
  nayuta: { book: ['https://www.kadokawa.co.jp/product/311731800010/', 'PSP'] },
  akatsuki: { service: falcom + '/archives/89' },
  'akatsuki-mobile': { service: falcom + '/archives/13457' },
};

function steamLinks(record, t) {
  const language = '?l=' + t.steamLanguage;
  return {
    store: `https://store.steampowered.com/app/${record.app}/${language}`,
    achievements: `https://steamcommunity.com/achievements/${record.app}${language}`,
    guides: `https://steamcommunity.com/app/${record.app}/guides/${language}`,
  };
}

export function renderGameWiki(locale, game) {
  const t = wikiCopy(locale);
  const article = wikiArticles[game.id];
  const steam = steamAchievements[game.id];
  const links = steam && steamLinks(steam, t);
  const cle = cloudedLeopardAchievements[game.id];
  const completion = completionCopy(locale);
  const completionLink = `../../guides/${game.id}/`;
  const references = [
    [t.reference, storyReferences[game.id] ?? game.source],
    ...(links ? [[t.steamStore, links.store]] : []),
    ...(game.id === 'horizon-sequel' ? [
      [{ 'zh-Hant': 'Falcom 正式發表', 'zh-Hans': 'Falcom 正式发表', ja: 'ファルコムの正式発表', en: 'Falcom’s announcement' }[locale], 'https://www.falcom.co.jp/ir-data/20271217_1'],
      [{ 'zh-Hant': 'Steam 商店', 'zh-Hans': 'Steam 商店', ja: 'Steamストア', en: 'Steam store' }[locale], 'https://store.steampowered.com/app/5705640/'],
      [{ 'zh-Hant': '近藤季洋電擊直播訪談', 'zh-Hans': '近藤季洋电击直播访谈', ja: '電撃ゲームライブの近藤社長コメント', en: 'Kondo’s Dengeki Game Live message' }[locale], 'https://dengekionline.com/article/202612/98513'],
      [{ 'zh-Hant': '股東大會與續作新聞整理', 'zh-Hans': '股东大会与续作新闻整理', ja: '株主総会・続編ニュース', en: 'Shareholders’ meeting and sequel coverage' }[locale], '../../news/falcom-shareholders-meeting-2026/'],
      [{ 'zh-Hant': '近藤季洋談角色回歸與重製', 'zh-Hans': '近藤季洋谈角色回归与重制', ja: '近藤社長の開発方針コメント', en: 'Kondo on returning characters and remakes' }[locale], '../../news/dengeki-game-live-trails-2026-12-24/'],
    ] : []),
  ];
  const story = `
      <section id="story" class="panel wiki-article">
        <h2>${esc(t.story)}</h2>${game.type === 'announced' ? '' : `
        <small class="wiki-spoiler">${esc(t.spoilers)}</small>`}
        ${article.story.map(paragraph => `<p>${esc(paragraph[locale])}</p>`).join('')}
        <ul class="wiki-links">${references.map(([label, href]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')}</ul>
      </section>`;
  const guide = `
      <section id="guide" class="panel wiki-article">
        <h2>${esc(t.guides)}</h2>
        <p><a class="completion-entry" href="${completionLink}">${esc(completion.title)} ↗</a></p>${article.guide ? `
        <h3>${esc(t.guide)}</h3>
        <ul class="wiki-checklist">${article.guide.map(entry => `<li>${esc(entry[locale])}</li>`).join('')}</ul>${links || officialGuides[game.id] ? `
        <ul class="wiki-links">${Object.entries(officialGuides[game.id] ?? {}).map(([key, resource]) => {
          const [url, platform] = Array.isArray(resource) ? resource : [resource];
          return `<li><a href="${esc(url)}">${esc(t[key])}${platform ? ` · ${esc(platform)}` : ''}</a></li>`;
        }).join('')}${links ? `
          <li><a href="${esc(links.guides)}">${esc(t.communityGuides)}</a></li>` : ''}</ul>` : ''}
        <div id="achievements" class="wiki-achievements">
          <h3>${esc(steam ? t.steam.replace('{count}', String(steam.count)) : t.achievements)}</h3>${steam ? `
          ${guardSpoiler(locale, `<p>${esc(steam.goals[locale])}</p>`)}
          <p><a class="completion-entry" href="${completionLink}#trophies">${esc(trophyCatalogTitle(locale))} ↗</a></p>
          <p class="wiki-note">${esc(t.steamNotice)}</p>
          <ul class="wiki-links">
            <li><a href="${esc(links.achievements)}">${esc(t.achievementList)} ↗</a></li>${cle ? `
            <li><a href="${esc(steamLinks(cle, t).achievements)}">${esc(t.cloudedLeopard)} · ${esc(t.steam.replace('{count}', String(cle.count)))} ↗</a></li>` : ''}
          </ul>` : `
          <p>${esc(t.noAchievements)}</p>`}
        </div>` : `
        <p id="achievements">${esc(t.pending)}</p>`}
      </section>`;
  return { story, guide };
}

export function renderWikiIndex(locale, mode) {
  const t = wikiCopy(locale);
  const captions = gameCopy[locale];
  const isStory = mode === 'story';
  const completion = completionCopy(locale);
  const [title, intro] = isStory ? [t.storyIndex, t.storyIntro] : [t.guides, t.guidesIntro];
  const groupLinks = gameGroups.map((arc, i) => `<a href="#${arc}">${esc(captions.groups[i])}</a>`).join('');
  const groups = gameGroups.map((arc, i) => `
      <section id="${arc}" class="wiki-index-group ${arc}">
        <h2>${esc(captions.groups[i])}</h2>
        <ul>${games.filter(game => game.arc === arc).map(game => {
          const article = wikiArticles[game.id];
          const route = `../games/${game.id}/`;
          return `
          <li class="wiki-index-item">
            <a class="index-cover" href="${route}#${isStory ? 'story' : 'guide'}" aria-hidden="true" tabindex="-1"><img loading="lazy" alt="" src="${pageRoot(locale, isStory ? 'story/' : 'guides/')}assets/covers/${game.id}.webp"></a>
            <div><h3><a href="${route}#${isStory ? 'story' : 'guide'}">${esc(game.title[locale])}</a></h3>
            <p>${esc(isStory ? article.story[0][locale] : article.guide?.[0][locale] ?? t.pending)}</p>${isStory ? '' : `
            <a class="wiki-index-meta" href="${game.id}/#trophies">${esc(trophyCatalogTitle(locale))}</a>
            <a class="wiki-index-meta" href="${game.id}/">${esc(completion.title)} ↗</a>`}
            </div>
          </li>`;
        }).join('')}
        </ul>
      </section>`).join('');
  const content = `
    <section class="catalog-intro wiki-index-intro">
      <div class="wrap"><h1>${esc(title)}</h1><p>${esc(intro)}</p></div>
    </section>
    <div class="wrap wiki-index">
      <nav class="wiki-toc" aria-label="${esc(t.contents)}">${groupLinks}</nav>${groups}
    </div>`;
  return renderLayout(locale, { route: isStory ? 'story/' : 'guides/', title, description: intro, content });
}

export function renderWikiSearch(locale) {
  const t = wikiCopy(locale);
  const records = [
    ...games.map(game => ({
      label: game.title[locale], category: t.game, href: `games/${game.id}/`,
      terms: [...Object.values(game.title), game.id],
    })),
    ...characters.map(person => ({
      label: person.names[locale], category: t.character, href: `characters/${person.id}/`,
      terms: [...Object.values(person.names), ...(person.aliases ?? []), ...(person.variants ?? []).map(([name]) => name)],
    })),
    ...timeline.filter(event => !event.spoiler).map(event => ({
      label: event.titles[locale], category: t.event, href: `timeline/#${event.id}`,
      terms: [...Object.values(event.titles), String(event.year ?? '')],
    })),
  ];
  return `
          <section id="wiki-search" class="wiki-search" data-wiki-search hidden>
            <form role="search">
              <label for="wiki-query">${esc(t.search)}</label>
              <div><input id="wiki-query" type="search" name="q" placeholder="${esc(t.placeholder)}" autocomplete="off" required>
                <button type="submit" class="button primary" aria-label="${esc(t.search)}"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button></div>
            </form>
            <p class="wiki-search-status" role="status" data-count="${esc(t.results)}" data-empty="${esc(t.empty)}"></p>
            <ul class="wiki-search-results" hidden></ul>
            <script type="application/json">${JSON.stringify(records).replaceAll('<', '\\u003c')}</script>
          </section>`;
}
