import { storyCheckpoint } from './trophy-chapters.mjs';
import { isTrophySpoiler } from './trophy-spoilers.mjs';
import { readFileSync } from 'node:fs';
import { completionCopy } from './completion-copy.mjs';
import { originalSkyCondition } from './sky-original-trophies.mjs';
import { fcCondition } from './fc-achievement-translations.mjs';
import { completionRoutes } from './completion-routes.mjs';
import { escapeHtml as esc } from './layout.mjs';
import { text } from './lore-sources.mjs';
import { trophyDiscussions, trophyGuides, trophyMethod } from './trophy-guidance.mjs';
import { switchRewardGroups } from './switch-rewards.mjs';
import { coldSteel2SwitchRecords, coldSteelSwitchScreenshot, crossbellRecordReferences, editionWarnings, switchEditions, switchNotes } from './trophy-platforms.mjs';

const steamLists = JSON.parse(readFileSync(new URL('./steam-achievement-lists.json', import.meta.url), 'utf8'));
const psnLists = JSON.parse(readFileSync(new URL('./psn-trophy-lists.json', import.meta.url), 'utf8'));
const psnLocalizations = JSON.parse(readFileSync(new URL('./psn-trophy-localizations.json', import.meta.url), 'utf8'));

const words = {
  title: text('全獎盃與平台成就', '全奖杯与平台成就', 'トロフィー・実績一覧', 'Trophies and achievements'),
  spoiler: text('劇透已遮住，點開單項才會顯示。搜尋不會比對未揭開的內容。', '剧透已遮住，点开单项才会显示。搜索不会匹配未揭开的内容。', 'ネタバレは項目ごとに表示できます。閉じた内容は検索対象外です。', 'Reveal spoilers one at a time. Search skips concealed text.'),
  reveal: text('含劇透，點開查看', '含剧透，点开查看', 'ネタバレを表示', 'Reveal spoiler'),
  conceal: text('重新遮住', '重新遮住', '再び隠す', 'Hide spoiler'),
  progress: text('已取得', '已获得', '取得済み', 'Earned'),
  local: text('勾選進度只存在此瀏覽器。', '勾选进度只存在此浏览器。', 'チェックはこのブラウザーにのみ保存。', 'Checkmarks are saved only in this browser.'),
  unsaved: text('瀏覽器無法儲存勾選進度。', '浏览器无法保存勾选进度。', 'チェックを保存できません。', 'This browser cannot save checkmarks.'),
  remaining: text('只看未取得', '只看未获得', '未取得のみ', 'Unearned only'),
  clear: text('清除篩選', '清除筛选', '絞り込み解除', 'Reset filters'),
  allEditions: text('全部版本', '全部版本', '全バージョン', 'All editions'),
  general: text('通用提示', '通用提示', '共通のヒント', 'General tip'),
  evidence: text('條件出處', '条件出处', '条件の出典', 'Requirement source'),
  steam: text('Steam 成就', 'Steam 成就', 'Steam実績', 'Steam achievements'),
  cle: text('雲豹娛樂版', '云豹娱乐版', 'Clouded Leopard版', 'Clouded Leopard edition'),
  listedLanguage: text('未提供所選語言的條目沿用發行版原文。', '未提供所选语言的条目沿用发行版原文。', '選択言語が提供されない実績は配信版の原文を表示。', 'Entries unavailable in the selected language use the release’s published text.'),
  ps: text('PlayStation 獎盃', 'PlayStation 奖杯', 'PlayStationトロフィー', 'PlayStation trophies'),
  noPsn: text('此作品尚無已核實的 PSN 獎盃清單。', '此作品暂无已核实的 PSN 奖杯列表。', '確認できたPSNトロフィーセットは未掲載。', 'A verified PSN trophy set is currently unavailable here.'),
  olderPsn: text('下列是原生平台的清單。若以 PS5 執行相容的 PS4 版，仍看 PS4 的獎盃組。', '以下是原生平台的列表。若在 PS5 运行兼容的 PS4 版，仍看 PS4 的奖杯组。', '表示はネイティブ版の一覧。PS5で互換対応のPS4版を遊ぶ際はPS4版のセットを参照。', 'These are native platform sets. If you run a compatible PS4 edition on PS5, use its PS4 set.'),
  switch: text('Switch／Switch 2 遊戲內紀錄', 'Switch／Switch 2 游戏内记录', 'Switch／Switch 2のゲーム内記録', 'Switch / Switch 2 in-game records'),
  switchIntro: text('Nintendo 版本的成就與獎勵依各作品的遊戲內紀錄計算。', 'Nintendo 版本的成就与奖励按各作品的游戏内记录计算。', 'Nintendo版の実績・報酬は、各タイトルのゲーム内記録を参照。', 'Nintendo releases track achievements and rewards in each game.'),
  manual: text('官方操作手冊', '官方操作手册', '公式マニュアル', 'Official manual'),
  release: text('發行資料', '发行资料', '製品情報', 'Release information'),
  coldSteelRecords: text('Switch · 日本版紀錄對照', 'Switch · 日本版记录对照', 'Switch · 日本版のレコード対照表', 'Switch · Japanese record reference'),
  coldSteel2Records: text('Switch · 官方已確認紀錄', 'Switch · 官方已确认记录', 'Switch · 公式資料で確認できた記録', 'Switch · Records confirmed by the publisher'),
  coldSteel2RecordSource: text('官方存檔連動資料', '官方存档联动资料', '公式セーブデータ連動情報', 'Official save-data bonuses'),
  coldSteelRecordImage: text('實機 RECORD 畫面', '实机 RECORD 画面', '実機RECORD画面', 'In-game RECORD screenshot'),
  crossbellRecords: text('Switch · NIS 英文版遊戲內紀錄對照', 'Switch · NIS 英文版游戏内记录对照', 'Switch · NIS英語版のゲーム内レコード対応表', 'Switch · NIS English in-game record reference'),
  rewards: text('遊戲內獎勵門檻', '游戏内奖励门槛', 'ゲーム内リワードの達成条件', 'In-game reward milestones'),
  records: text('玩家整理的紀錄', '玩家整理的记录', 'プレイヤーの記録一覧', 'Player record lists'),
  noSwitch: text('此作品目前無已核實的 Switch／Switch 2 清單。', '此作品目前无已核实的 Switch／Switch 2 列表。', '確認できたSwitch／Switch 2の一覧は未掲載。', 'A verified Switch / Switch 2 list is currently unavailable here.'),
  awaiting: text('該版的遊戲內逐項條件尚待核實。', '该版的游戏内逐项条件尚待核实。', 'ゲーム内の個別条件は確認中。', 'The in-game conditions for this edition are pending verification.'),
  search: text('搜尋成就／獎盃', '搜索成就／奖杯', '実績・トロフィーを検索', 'Search achievements and trophies'),
  searchHint: text('依名稱、條件或版本搜尋', '按名称、条件或版本搜索', '名称・条件・版で検索', 'Search by title, requirement or edition'),
  found: text('找到 {n} 項', '找到 {n} 项', '{n}件が見つかりました', '{n} matching entries'),
  optional: text('本章順手收集（非必要）', '本章顺手收集（非必要）', '章内の寄り道（任意）', 'Optional chapter pickup'),
  compare: text('版本對照', '版本对照', 'バージョン比較', 'Edition comparison'),
  condition: text('解鎖條件', '解锁条件', '解除条件', 'Unlock requirement'),
  translation: text('本站譯文', '本站译文', 'サイト訳', 'Site translation'),
  tip: text('實作解法', '实作解法', '攻略の手順', 'How to unlock'),
  missingTip: text('逐步解法尚待核實。', '逐步解法尚待核实。', '個別の攻略手順は確認中。', 'An individual walkthrough is pending verification.'),
  guide: text('本作品的玩家攻略', '本作品的玩家攻略', '作品別のプレイヤー攻略', 'Player walkthrough for this game'),
  discussion: text('玩家攻略與討論', '玩家攻略与讨论', 'プレイヤー攻略と議論', 'Player walkthroughs and discussions'),
  forum: text('Steam 討論區', 'Steam 讨论区', 'Steam掲示板', 'Steam discussions'),
  extraSource: text('攻略參考', '攻略参考', '攻略参考', 'Guide reference'),
  count: text('{n} 項', '{n} 项', '{n}件', '{n} entries'),
  platinum: text('白金', '白金', 'プラチナ', 'Platinum'),
};

const steamLanguages = { 'zh-Hant': 'tchinese', 'zh-Hans': 'schinese', ja: 'japanese', en: 'english' };

function link(url, label) {
  return `<a href="${esc(url)}">${esc(label)} ↗</a>`;
}

export function guardSpoiler(locale, html) {
  return `<details class="spoiler-mask">
    <summary><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l18 18M10 5.3a10.5 10.5 0 0 1 12 6.7 19 19 0 0 1-3 4M6 6.7A15 15 0 0 0 2 12q4 7 10 7 3 0 5-1.5M9 9a4 4 0 0 0 6 6"/></svg><span>${words.reveal[locale]}</span><span>${words.conceal[locale]}</span></summary>
    <div class="spoiler-content">${html}</div>
  </details>`;
}

function renderEntry({ id, rank, name, condition, baseName = name, baseCondition = condition, editorial, source, number }, gameId, locale, t, completion) {
  const method = trophyMethod(gameId, id, baseCondition);
  const checkpoint = storyCheckpoint(gameId, id, steamLists[gameId]?.[1]);
  const spoiler = Boolean(checkpoint) || isTrophySpoiler({ gameId, id, baseName, baseCondition, method });
  const originalTitle = baseName && baseName !== name ? baseName : null;
  const chapter = method?.category && completionRoutes[gameId]?.sources?.find(([, , category]) => category === method.category);
  const rankLabel = rank && (t[rank] ?? completion[rank]);
  const refs = [link(source, t.evidence)];
  const guide = method?.source ?? trophyGuides[gameId];
  const conditionOnly = guide && /^https:\/\/(?:psray\.net\/trophies|steamcommunity\.com\/achievements)/.test(guide);
  if (guide && guide !== source) {
    const label = conditionOnly ? t.compare : method?.source && !method.general ? t.extraSource : t.guide;
    refs.push(link(guide, label));
  }
  // Some tips reconcile regional platform descriptions, which are evidence
  // for the condition, not a second walkthrough. Offer the game guide too.
  if (guide && (conditionOnly ||
      /\.(?:gamespot|playstationtrophies|neoseeker)\.|noisypixel\.net/.test(guide))) {
    const fallback = trophyGuides[gameId];
    if (fallback && fallback !== guide) refs.push(link(fallback, t.guide));
  }
  if (chapter && chapter[1] !== guide && !checkpoint) refs.push(link(chapter[1], completion[method.category]));
  if (checkpoint) refs.push(`<a href="#${checkpoint.chapter}">${esc(completion.contents)} ↓</a>`);
  else if (method?.category === 'chapters') refs.push(`<a href="#chapters">${esc(completion.contents)} ↓</a>`);
  const body = `<div class="trophy-body">
    <h4>${esc(name)}${originalTitle ? ` <small class="trophy-original-title">${esc(originalTitle)}</small>` : ''}</h4>
    <dl>
      <div data-trophy-condition><dt>${esc(t.condition)}${editorial ? ` <small>${esc(t.translation)}</small>` : ''}</dt><dd>${esc(condition)}</dd></div>
      <div data-trophy-method><dt>${esc(method?.general ? t.general : t.tip)}${method?.label ? ` <small>${esc(method.label[locale])}</small>` : ''}</dt><dd>${esc(method?.tip[locale] ?? t.missingTip)}</dd></div>${checkpoint?.note ? `
      <div class="trophy-optional"><dt>${esc(t.optional)}</dt><dd>${esc(checkpoint.note[locale])}</dd></div>` : ''}
    </dl>
    <div class="trophy-refs">${refs.join(' ')}</div>
  </div>`;
  return `<li class="trophy-entry" data-guidance="${!method ? 'pending' : method.general ? 'general' : 'specific'}" data-record="${esc(id)}">
    <div class="trophy-meta"><span class="trophy-number">#${String(number + 1).padStart(2, '0')}</span>${rankLabel ? `<small class="trophy-rank ${esc(rank)}">${esc(rankLabel)}</small>` : ''}</div>
    ${spoiler ? guardSpoiler(locale, body) : body}
  </li>`;
}

function renderEdition(title, rows, entryHtml, sources, count, set) {
  return `<details class="trophy-edition" data-edition="${set}">
    <summary><strong>${esc(title)}</strong><span>${esc(count.replace('{n}', rows.length))}</span></summary>
    <p class="trophy-edition-source">${sources.join(' · ')}</p>
    <ul class="trophy-list">${entryHtml.join('')}</ul>
  </details>`;
}

// These are discrepancies in *published text*, not tested engine thresholds.
const differences = {
  'daybreak-2': [
    text('雲豹 Steam 版的送禮條件，英文寫 20 次，繁中與 PS5 寫 30 次。建議送滿 30 件普通禮物，寶石卡不計。',
      '云豹 Steam 版的送礼条件，英文写 20 次，繁中与 PS5 写 30 次。建议送满 30 件普通礼物，宝石卡不计。',
      'Clouded Leopard版Steamでは英語表記が20回、繁体字とPS5は30回。ジェムカードを除くギフトを30回贈るのが安全です。',
      'The CLE Steam list says 20 gifts in English but 30 in Traditional Chinese and on PS5. For safety, send 30 ordinary gifts, excluding Gem Cards.'),
    ['Steam · EN','https://steamcommunity.com/achievements/2113920/?l=english'],
    ['Steam · 繁中','https://steamcommunity.com/achievements/2113920/?l=tchinese'],
    ['PS5','https://psray.net/trophies/31361'],
  ],
  reverie: [
    text('英勇治療的 PS5 英文獎盃表寫 100 次，日文表寫 50 次。先在第 50 次查看是否解鎖，再決定是否繼續。',
      '英勇治疗的 PS5 英文奖杯表写 100 次，日文表写 50 次。先在第 50 次查看是否解锁，再决定是否继续。',
      'ヴァリアントヒールのPS5英語版の記述は100回、日本語版は50回。まず50回で解除状況を確認してください。',
      'For United Front Heals, the English PS5 list states 100 and the Japanese list states 50. Check for the unlock at 50 before doing more.'),
    ['PS5 · EN','https://psray.net/trophies/22028'], ['PS5 · JP','https://psray.net/trophies/35379'],
  ],
  'ys-vs-trails': [
    text('Steam 的 58 項包含 16 組指定搭檔勝利。PS4 與 PS5 各列 42 項，不必為白金補這 16 組。',
      'Steam 的 58 项包含 16 组指定搭档胜利。PS4 和 PS5 各列 42 项，不必为白金补这 16 组。',
      'Steamの58件には指定ペアでの勝利16件が含まれます。PS4・PS5は各42件で、プラチナにこの16件は不要です。',
      'Steam lists 58 achievements, including 16 support-pair wins. PS4 and PS5 list 42 trophies each; those 16 pairings are not needed for platinum.'),
    ['Steam','https://steamcommunity.com/achievements/1794880/'], ['PS4','https://psray.net/trophies/36724'], ['PS5','https://psray.net/trophies/36814'],
  ],
};

function renderSteam(versions, gameId, locale, t, completion) {
  return versions.map(([key, [app, base, translations]]) => {
    const translated = translations[locale] ?? {};
    const title = key.endsWith('-cle') ? `Steam · ${t.cle} · ${app}` : `Steam · ${app}`;
    const source = `https://steamcommunity.com/achievements/${app}/?l=${steamLanguages[locale]}`;
    const sources = [link(source, 'Steam'),
      link(`https://store.steampowered.com/app/${app}/`, t.release)];
    const items = base.map(([id, baseName, baseCondition], number) => {
      const [name, condition] = translated[id] ?? [baseName, baseCondition];
      const editorial = !translated[id] && (gameId === 'sky-fc'
        ? fcCondition(id, locale) : originalSkyCondition(gameId, id, locale));
      return renderEntry({ id, number, source, name, condition: editorial || condition, baseName, baseCondition, editorial },
        gameId, locale, t, completion);
    });
    return renderEdition(title, base, items, sources, t.count, 'steam-' + app);
  }).join('');
}

function renderPsn(records, gameId, locale, t, completion) {
  const groups = new Map();
  const languages = new Intl.DisplayNames(locale, { type: 'language', languageDisplay: 'standard' });
  for (const record of records) {
    const value = psnLists[record.id];
    const dataset = Array.isArray(value) ? record.id : value;
    const key = `${record.platform}:${dataset}`;
    if (!groups.has(key)) groups.set(key, { dataset, records: [] });
    groups.get(key).records.push(record);
  }
  const localePriority = ['zh-Hans', 'zh-Hant', 'ja'].includes(locale) ? [locale, 'zh-Hant', 'ja', 'en'] : ['en', 'ja'];
  const preference = language => {
    const index = localePriority.findIndex(lang => language === lang || language.startsWith(lang + '-'));
    return index < 0 ? localePriority.length : index;
  };
  return [...groups.values()].sort((a, b) => {
    const nativeFirst = Number(b.records[0].platform === 'PS5') - Number(a.records[0].platform === 'PS5');
    return nativeFirst || preference(a.records[0].language) - preference(b.records[0].language);
  }).map(group => {
    const first = group.records[0];
    const title = `${first.platform}${first.platform === 'PS Vita' && /^sky-/.test(gameId) ? ' Evolution' : ''} · ${languages.of(first.language)} · ${first.psn}`;
    const sources = group.records.map(record => link(`https://psray.net/trophies/${record.id}`, `PSRay · ${record.psn}`));
    const rows = psnLists[group.dataset];
    if (!rows || rows.length !== first.tiers.reduce((sum, count) => sum + count, 0)) {
      throw new Error(`Mismatched PSN trophy count for ${first.psn}`);
    }
    const localized = group.records.map(record => psnLocalizations[record.id]?.[locale]).find(Boolean) ?? {};
    const items = rows.map(([id, rank, baseName, baseCondition], number) => {
      const [name, condition] = localized[id] ?? [baseName, baseCondition];
      return renderEntry({ id: `psn-${first.id}-${id}`, number, source: `https://psray.net/trophies/${first.id}`, rank, name, condition, baseName, baseCondition },
        gameId, locale, t, completion);
    });
    return renderEdition(title, rows, items, sources, t.count, 'psn-' + first.id);
  }).join('');
}

function renderSwitchRewards(gameId, locale, t) {
  const records = switchRewardGroups(gameId, locale);
  if (!records) return '';
  return `<details class="trophy-edition switch-rewards">
    <summary><strong>${esc(t.rewards)}</strong></summary>
    <p class="trophy-edition-source">${link(records.source, t.records)}</p>
    ${records.groups.map(([group, entries]) => `<section class="trophy-reward-group">
      <h4>${esc(group)}</h4>
      <dl>${entries.map(([label, milestones]) => `<div><dt>${esc(label)}</dt><dd>${esc(milestones)}</dd></div>`).join('')}</dl>
    </section>`).join('')}
  </details>`;
}

function renderSwitchRecordReference(gameId, locale, t, completion) {
  if (gameId === 'cold-steel') {
    const rows = psnLists[2059];
    const reference = locale === 'en' ? psnLists[4157] : rows;
    const localized = psnLocalizations[2059]?.[locale] ?? {};
    const items = reference.map(([id, , baseName, baseCondition], number) => {
      const [name, condition] = localized[id] ?? [baseName, baseCondition];
      return renderEntry({ id: `psn-2059-${id}`, number, name, condition, source: `https://psray.net/trophies/2059`, baseName: rows[id][2], baseCondition: rows[id][3] }, gameId, locale, t, completion);
    });
    return renderEdition(t.coldSteelRecords, rows, items, [
      link(coldSteelSwitchScreenshot, t.coldSteelRecordImage),
      link('https://psray.net/trophies/2059', 'PSRay · NPWR04672_00'),
      locale === 'en' && link('https://psray.net/trophies/4157', 'PSRay · NPWR09815_00'),
    ].filter(Boolean), t.count, 'switch') + '\n      ';
  }
  if (gameId === 'cold-steel-2') {
    const english = locale === 'en';
    const set = english ? 5082 : 2690;
    const rows = psnLists[set].filter(([id]) => id === 1 || id === 2);
    const localized = psnLocalizations[set]?.[locale] ?? {};
    const items = rows.map(([id, , baseName, baseCondition], number) => {
      const [name, condition] = localized[id] ?? [baseName, baseCondition];
      return renderEntry({ id: `psn-2690-${id}`, number, name, condition, source: coldSteel2SwitchRecords, baseName: psnLists[2690][id][2], baseCondition: psnLists[2690][id][3] }, gameId, locale, t, completion);
    });
    return renderEdition(t.coldSteel2Records, rows, items, [
      link(coldSteel2SwitchRecords, t.coldSteel2RecordSource),
      link(`https://psray.net/trophies/${set}`, english ? 'PSRay · NPWR11597_00' : 'PSRay · NPWR06494_00'),
    ], t.count, 'switch') + '\n      ';
  }
  const references = crossbellRecordReferences[gameId];
  if (!references) return '';
  // The original game records exclude the platform-only completion achievement.
  const rows = steamLists[gameId][1].filter(([id]) => id !== 'ALL_ACHIEVEMENTS');
  const items = rows.map(([id, name, condition], number) =>
    renderEntry({ id, number, name, condition, source: references[0] }, gameId, locale, t, completion));
  return renderEdition(t.crossbellRecords, rows, items,
    references.map(source => link(source, t.records)), t.count, 'switch') + '\n      ';
}

function renderSwitch(gameId, locale, t) {
  const editions = switchEditions[gameId];
  return editions ? `<ul class="trophy-platform-list">${editions.map(([platform, release, manual, note, records]) => `<li>
    <strong>${esc(platform)}</strong>
    <p>${esc(switchNotes[note]?.[locale] ?? t.awaiting)}</p>
    <p class="trophy-edition-source">${[link(release, t.release), manual && link(manual, t.manual), records && link(records, t.records)].filter(Boolean).join(' · ')}</p>
  </li>`).join('')}</ul>` : `<p>${esc(t.noSwitch)}</p>`;
}

export function renderTrophyCatalog(locale, game, records = []) {
  const t = Object.fromEntries(Object.entries(words).map(([key, value]) => [key, value[locale]]));
  const completion = completionCopy(locale);
  const gameId = game.id;
  const versions = Object.entries(steamLists).filter(([key]) => key === gameId || key === gameId + '-cle');
  const guide = trophyGuides[gameId];
  const discussions = trophyDiscussions[gameId] ?? [];
  const warnings = editionWarnings[gameId] ?? [];
  const [difference, ...comparisonSources] = differences[gameId] ?? [];
  return `<section class="panel trophy-catalog" data-game="${gameId}" id="trophies" aria-labelledby="trophy-catalog-title">
    <h2 id="trophy-catalog-title">${esc(t.title)}</h2>
    ${versions.length || records.length ? `<p class="wiki-note">${esc(t.spoiler)}</p>` : ''}
    <nav class="wiki-toc" aria-label="${esc(t.title)}">
      ${versions.length ? `<a href="#trophies-steam">Steam</a>` : ''}
      <a href="#trophies-playstation">PlayStation</a>
      <a href="#trophies-switch">Switch / Switch 2</a>
      ${versions.length || discussions.length || guide ? `<a href="#trophy-discussions">${esc(t.discussion)}</a>` : ''}
    </nav>
    ${versions.length || records.length ? `<div class="trophy-search" data-trophy-search data-earned="${esc(t.progress)}" hidden>
      <select aria-label="${esc(t.allEditions)}"><option value="">${esc(t.allEditions)}</option></select>
      <label for="trophy-search">${esc(t.search)}</label>
      <input type="search" id="trophy-search" placeholder="${esc(t.searchHint)}" autocomplete="off">
      <label class="trophy-filter"><input type="checkbox"> ${esc(t.remaining)}</label>
      <button type="button">${esc(t.clear)}</button>
      <small class="save-note" data-error="${esc(t.unsaved)}">${esc(t.local)}</small>
      <span role="status" data-trophy-results data-label="${esc(t.found)}"></span>
    </div>` : ''}
    ${difference ? `<aside class="trophy-comparison"><strong>${t.compare}</strong><p>${esc(difference[locale])}</p>
      <div class="trophy-refs">${comparisonSources.map(([label, url]) => link(url, label)).join(' ')}</div></aside>` : ''}
    ${warnings.length ? `<ul class="trophy-warnings">${warnings.map(([url, note]) => `<li>${esc(note[locale])} ${link(url, t.release)}</li>`).join('')}</ul>` : ''}
    ${versions.length ? `<section id="trophies-steam" class="trophy-platform">
      <h3>${esc(t.steam)}</h3>
      <p>${esc(t.listedLanguage)}</p>
      ${renderSteam(versions, gameId, locale, t, completion)}
    </section>` : ''}
    <section id="trophies-playstation" class="trophy-platform">
      <h3>${esc(t.ps)}</h3>
      ${records.some(record => record.platform.includes('PS4')) ? `<p>${esc(t.olderPsn)}</p>` : ''}
      ${records.length ? renderPsn(records, gameId, locale, t, completion) : `<p>${esc(t.noPsn)}</p>`}
    </section>
    <section id="trophies-switch" class="trophy-platform">
      <h3>${esc(t.switch)}</h3>
      <p>${esc(t.switchIntro)}</p>
      ${renderSwitch(gameId, locale, t)}
      ${renderSwitchRecordReference(gameId, locale, t, completion)}${renderSwitchRewards(gameId, locale, t)}
    </section>
    ${versions.length || discussions.length || guide ? `<section id="trophy-discussions" class="trophy-platform">
      <h3>${esc(t.discussion)}</h3>
      ${guardSpoiler(locale, `<ul class="trophy-discussions">${guide ? `<li>${link(guide, t.guide)}</li>` : ''}
        ${discussions.map(([url, note]) => `<li>${link(url, note[locale])}</li>`).join('')}
        ${versions.map(([, [app]]) => `<li>${link(`https://steamcommunity.com/app/${app}/discussions/`, `${t.forum} · ${app}`)}</li>`).join('')}
      </ul>`)}
    </section>` : ''}
  </section>`.replace(/[ \t]+$/gm, '');
}

export function trophyCatalogTitle(locale) {
  return words.title[locale];
}
