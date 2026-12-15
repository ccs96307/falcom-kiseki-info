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
  spoiler: text('清單含隱藏條件與劇透。展開所玩的版本即可查閱。', '列表含隐藏条件与剧透。展开所玩版本即可查阅。', '隠し条件・ネタバレあり。プレイする版を開いて参照。', 'Lists contain hidden requirements and spoilers. Expand the edition you play.'),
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
  condition: text('解鎖條件', '解锁条件', '解除条件', 'Unlock requirement'),
  translation: text('本站譯文', '本站译文', 'サイト訳', 'Site translation'),
  tip: text('實作解法', '实作解法', '攻略の手順', 'How to unlock'),
  missingTip: text('逐步解法尚待核實。', '逐步解法尚待核实。', '個別の攻略手順は確認中。', 'An individual walkthrough is pending verification.'),
  guide: text('本作品的玩家攻略', '本作品的玩家攻略', '作品別のプレイヤー攻略', 'Player walkthrough for this game'),
  discussion: text('玩家攻略與討論', '玩家攻略与讨论', 'プレイヤー攻略と議論', 'Player walkthroughs and discussions'),
  forum: text('Steam 討論區', 'Steam 讨论区', 'Steam掲示板', 'Steam discussions'),
  extraSource: text('解法來源', '解法来源', '攻略の出典', 'Walkthrough source'),
  count: text('{n} 項', '{n} 项', '{n}件', '{n} entries'),
  platinum: text('白金', '白金', 'プラチナ', 'Platinum'),
};

const steamLanguages = { 'zh-Hant': 'tchinese', 'zh-Hans': 'schinese', ja: 'japanese', en: 'english' };

function link(url, label) {
  return `<a href="${esc(url)}">${esc(label)} ↗</a>`;
}

function renderEntry({ id, rank, name, condition, baseName, baseCondition, editorial }, gameId, locale, t, completion) {
  const method = trophyMethod(gameId, id, baseCondition ?? condition);
  const originalTitle = baseName && baseName !== name ? baseName : null;
  const chapter = method?.category && completionRoutes[gameId]?.sources?.find(([, , category]) => category === method.category);
  const rankLabel = rank && (t[rank] ?? completion[rank]);
  return `<li class="trophy-entry">
    <h4>${esc(name)}${originalTitle ? ` <small class="trophy-original-title">${esc(originalTitle)}</small>` : ''}${rankLabel ? ` <small class="trophy-rank ${esc(rank)}">${esc(rankLabel)}</small>` : ''}</h4>
    <dl>
      <div data-trophy-condition><dt>${esc(t.condition)}${editorial ? ` <small>${esc(t.translation)}</small>` : ''}</dt><dd>${esc(condition)}</dd></div>
      ${method ? `<div><dt>${esc(t.tip)}${method.label ? ` <small>${esc(method.label[locale])}</small>` : ''}</dt><dd>${esc(method.tip[locale])} ${method.source ? link(method.source, t.extraSource) : ''}${chapter ? ` · ${link(chapter[1], completion[method.category])}` : ''}${method.category === 'chapters' ? ` <a href="#chapters">${esc(completion.contents)} ↓</a>` : ''}</dd></div>` : `<div><dt>${esc(t.tip)}</dt><dd>${esc(t.missingTip)} ${trophyGuides[gameId] ? link(trophyGuides[gameId], t.guide) : ''}</dd></div>`}
    </dl>
  </li>`;
}

function renderEdition(title, rows, entryHtml, sources, count) {
  return `<details class="trophy-edition">
    <summary><strong>${esc(title)}</strong><span>${esc(count.replace('{n}', rows.length))}</span></summary>
    <p class="trophy-edition-source">${sources.join(' · ')}</p>
    <ul class="trophy-list">${entryHtml.join('')}</ul>
  </details>`;
}

function renderSteam(versions, gameId, locale, t, completion) {
  return versions.map(([key, [app, base, translations]]) => {
    const translated = translations[locale] ?? {};
    const title = key.endsWith('-cle') ? `Steam · ${t.cle} · ${app}` : `Steam · ${app}`;
    const sources = [link(`https://steamcommunity.com/achievements/${app}/?l=${steamLanguages[locale]}`, 'Steam'),
      link(`https://store.steampowered.com/app/${app}/`, t.release)];
    const items = base.map(([id, baseName, baseCondition]) => {
      const [name, condition] = translated[id] ?? [baseName, baseCondition];
      const editorial = !translated[id] && (gameId === 'sky-fc'
        ? fcCondition(id, locale) : originalSkyCondition(gameId, id, locale));
      return renderEntry({ id, name, condition: editorial || condition, baseName, baseCondition, editorial },
        gameId, locale, t, completion);
    });
    return renderEdition(title, base, items, sources, t.count);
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
    const title = `${first.platform}${first.platform === 'PS Vita' && /^sky-/.test(gameId) ? ' Evolution' : ''} · ${languages.of(first.language)}`;
    const sources = group.records.map(record => link(`https://psray.net/trophies/${record.id}`, `PSRay · ${record.psn}`));
    const rows = psnLists[group.dataset];
    if (!rows || rows.length !== first.tiers.reduce((sum, count) => sum + count, 0)) {
      throw new Error(`Mismatched PSN trophy count for ${first.psn}`);
    }
    const localized = group.records.map(record => psnLocalizations[record.id]?.[locale]).find(Boolean) ?? {};
    const items = rows.map(([id, rank, baseName, baseCondition]) => {
      const [name, condition] = localized[id] ?? [baseName, baseCondition];
      return renderEntry({ id: `psn-${first.id}-${id}`, rank, name, condition, baseName, baseCondition },
        gameId, locale, t, completion);
    });
    return renderEdition(title, rows, items, sources, t.count);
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
    const items = reference.map(([id, , baseName, baseCondition]) => {
      const [name, condition] = localized[id] ?? [baseName, baseCondition];
      return renderEntry({ id: `psn-2059-${id}`, name, condition, baseName: rows[id][2] }, gameId, locale, t, completion);
    });
    return renderEdition(t.coldSteelRecords, rows, items, [
      link(coldSteelSwitchScreenshot, t.coldSteelRecordImage),
      link('https://psray.net/trophies/2059', 'PSRay · NPWR04672_00'),
      locale === 'en' && link('https://psray.net/trophies/4157', 'PSRay · NPWR09815_00'),
    ].filter(Boolean), t.count) + '\n      ';
  }
  if (gameId === 'cold-steel-2') {
    const english = locale === 'en';
    const set = english ? 5082 : 2690;
    const rows = psnLists[set].filter(([id]) => id === 1 || id === 2);
    const localized = psnLocalizations[set]?.[locale] ?? {};
    const items = rows.map(([id, , baseName, baseCondition]) => {
      const [name, condition] = localized[id] ?? [baseName, baseCondition];
      return renderEntry({ id: `psn-${set}-${id}`, name, condition, baseName: psnLists[2690][id][2] }, gameId, locale, t, completion);
    });
    return renderEdition(t.coldSteel2Records, rows, items, [
      link(coldSteel2SwitchRecords, t.coldSteel2RecordSource),
      link(`https://psray.net/trophies/${set}`, english ? 'PSRay · NPWR11597_00' : 'PSRay · NPWR06494_00'),
    ], t.count) + '\n      ';
  }
  const references = crossbellRecordReferences[gameId];
  if (!references) return '';
  // The original game records exclude the platform-only completion achievement.
  const rows = steamLists[gameId][1].filter(([id]) => id !== 'ALL_ACHIEVEMENTS');
  const items = rows.map(([id, name, condition]) =>
    renderEntry({ id, name, condition }, gameId, locale, t, completion));
  return renderEdition(t.crossbellRecords, rows, items,
    references.map(source => link(source, t.records)), t.count) + '\n      ';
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
  return `<section class="panel trophy-catalog" id="trophies" aria-labelledby="trophy-catalog-title">
    <h2 id="trophy-catalog-title">${esc(t.title)}</h2>
    <p class="wiki-note">${esc(t.spoiler)}</p>
    <nav class="wiki-toc" aria-label="${esc(t.title)}">
      ${versions.length ? `<a href="#trophies-steam">Steam</a>` : ''}
      <a href="#trophies-playstation">PlayStation</a>
      <a href="#trophies-switch">Switch / Switch 2</a>
      ${versions.length || discussions.length || guide ? `<a href="#trophy-discussions">${esc(t.discussion)}</a>` : ''}
    </nav>
    ${versions.length || records.length ? `<div class="trophy-search" data-trophy-search hidden>
      <label for="trophy-search">${esc(t.search)}</label>
      <input type="search" id="trophy-search" placeholder="${esc(t.searchHint)}" autocomplete="off">
      <span role="status" data-trophy-results data-label="${esc(t.found)}"></span>
    </div>` : ''}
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
      <ul class="trophy-discussions">${guide ? `<li>${link(guide, t.guide)}</li>` : ''}
        ${discussions.map(([url, note]) => `<li>${link(url, note[locale])}</li>`).join('')}
        ${versions.map(([, [app]]) => `<li>${link(`https://steamcommunity.com/app/${app}/discussions/`, `${t.forum} · ${app}`)}</li>`).join('')}
      </ul>
    </section>` : ''}
  </section>`.replace(/[ \t]+$/gm, '');
}

export function trophyCatalogTitle(locale) {
  return words.title[locale];
}
