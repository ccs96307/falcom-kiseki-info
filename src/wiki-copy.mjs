import { text } from './lore-sources.mjs';

const labels = {
  search: text('搜尋百科', '搜索百科', 'Wiki検索', 'Search the wiki'),
  placeholder: text('作品、角色或事件', '作品、角色或事件', '作品・人物・出来事', 'Games, characters, or events'),
  empty: text('找不到符合的條目。', '找不到符合的条目。', '一致する項目がありません。', 'No matching articles.'),
  results: text('顯示 {shown} 筆，共 {total} 筆', '显示 {shown} 条，共 {total} 条', '{total}件中{shown}件を表示', 'Showing {shown} of {total} results'),
  contents: text('頁面目錄', '页面目录', '目次', 'Contents'),
  storyIndex: text('劇情索引', '剧情索引', '物語索引', 'Story index'),
  storyIntro: text('按作品篇章查閱故事背景、主要衝突與事件。摘要可能涉及情節。', '按作品篇章查阅故事背景、主要冲突与事件。摘要可能涉及情节。', '作品を編ごとに整理。舞台、物語の軸、関連事件を参照できる。あらすじは一部ネタバレを含む。', 'Browse settings, conflicts, and events by story arc. Summaries can contain plot details.'),
  story: text('劇情概要', '剧情概要', 'あらすじ', 'Story overview'),
  spoilers: text('含劇情線索。年譜中的劇透條目預設收合。', '含剧情线索。年谱中的剧透条目默认折叠。', '物語の内容を含む。年表のネタバレ項目は初期状態では閉じている。', 'Includes plot details. Spoiler entries in the chronology are collapsed by default.'),
  guides: text('攻略與成就', '攻略与成就', '攻略・実績', 'Guides and achievements'),
  guidesIntro: text('查詢各作的任務、戰鬥、收集要點及對應版本的成就清單。', '查询各作的任务、战斗、收集要点及对应版本的成就列表。', '作品別に依頼、戦闘、収集の要点と、版ごとの実績を確認できる。', 'Find quest, combat, and collection notes alongside achievement lists for specific releases.'),
  guide: text('攻略要點', '攻略要点', '攻略の要点', 'Walkthrough notes'),
  achievements: text('成就', '成就', '実績', 'Achievements'),
  steam: text('Steam · {count} 項成就', 'Steam · {count} 项成就', 'Steam · 実績{count}件', 'Steam · {count} achievements'),
  steamNotice: text('上列目標以主要 Steam 清單所列版本為準。完整清單可能有劇透。', '上列目标以主要 Steam 列表对应的版本为准。完整列表可能有剧透。', '上記の目標はメインのSteam一覧の版に対応。全一覧にはネタバレを含む場合がある。', 'The targets above refer to the primary Steam list. Full lists may contain spoilers.'),
  achievementList: text('完整 Steam 成就清單', '完整 Steam 成就列表', 'Steamの全実績一覧', 'Full Steam achievement list'),
  communityGuides: text('Steam 社群攻略', 'Steam 社区攻略', 'Steamコミュニティの攻略', 'Steam community guides'),
  cloudedLeopard: text('雲豹娛樂', '云豹娱乐', 'クラウディッドレパード', 'Clouded Leopard Entertainment'),
  steamStore: text('Steam 版本資料', 'Steam 版本资料', 'Steam版の製品情報', 'Steam edition details'),
  noAchievements: text('尚無本站核實的公開成就清單。', '本站尚未核实该版本的公开成就列表。', '公開実績一覧は未確認。', 'A public achievement list has yet to be verified.'),
  pending: text('待官方公布遊戲細節後整理。', '待官方公布游戏细节后整理。', 'ゲームの詳細公開後に掲載。', 'Coverage will follow public gameplay details.'),
  book: text('官方完全攻略本', '官方完全攻略本', '公式コンプリートガイド', 'Official complete guidebook'),
  manual: text('官方說明書', '官方说明书', '公式マニュアル', 'Official manual'),
  system: text('官方系統說明', '官方系统说明', '公式システム解説', 'Official system reference'),
  service: text('日本版營運公告', '日本版运营公告', '日本版のサービス告知', 'Japanese service notice'),
  reference: text('劇情參考', '剧情参考', '物語の参考資料', 'Story reference'),
  map: text('塞姆利亞大陸地圖', '塞姆利亚大陆地图', 'ゼムリア大陸地図', 'Map of Zemuria'),
  game: text('作品', '作品', '作品', 'Game'),
  character: text('角色', '角色', '人物', 'Character'),
  event: text('事件', '事件', '出来事', 'Event'),
};
const steamLanguages = { 'zh-Hant': 'tchinese', 'zh-Hans': 'schinese', ja: 'japanese', en: 'english' };

export function wikiCopy(locale) {
  return {
    ...Object.fromEntries(Object.entries(labels).map(([key, values]) => [key, values[locale]])),
    steamLanguage: steamLanguages[locale],
  };
}
