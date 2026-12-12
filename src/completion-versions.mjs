import { text } from './lore-sources.mjs';

const evolution = 'https://promo.kadokawa.co.jp/game/kiseki/support.html';
const sky = { note: text(
  'PSP 逐章路線和 Vita Evolution 獎盃分開查。Vita 上的遊戲資料繼承也有作品組合限制，詳見發行商說明。',
  'PSP 逐章路线和 Vita Evolution 奖杯分开查。Vita 上的游戏数据继承也有作品组合限制，详见发行商说明。',
  'PSPの攻略チャートとVita Evolutionのトロフィーは別々に確認。Vitaのセーブ引き継ぎは組み合わせに制限がある。',
  'Use the PSP chapter route and Vita Evolution trophy list separately. The publisher documents which Vita saves can carry over.'
), source: evolution };

export const versionNotes = {
  'sky-fc': sky,
  'sky-sc': sky,
  'sky-3rd': sky,
  'sky-1st': { note: text(
    'PS5 日文及亞洲發行和英語發行有獨立 PSN 清單。追 BP 時，短期委託會隨情節失效，完成後記得回報。',
    'PS5 日文及亚洲发行和英语发行有独立 PSN 列表。追 BP 时，短期委托会随情节失效，完成后记得报告。',
    'PS5の日本・アジア版と英語版は別のPSNセット。短期依頼は進行で失効するため報告まで済ませる。',
    'The Japanese/Asian and English PS5 releases have separate PSN sets. Report short-term requests before story progression expires them.'
  ), source: 'https://www.falcom.co.jp/manual/sora/page/03/03.html' },
  'sky-2nd': { note: text(
    '重製版的委託期限以重製版說明書為準。第 1 章以後請用 the 2nd 的房間與寶箱配置核對。',
    '重制版的委托期限以重制版说明书为准。第 1 章以后请用 the 2nd 的房间与宝箱配置核对。',
    '依頼の期限はリメイク版マニュアルを参照。部屋と宝箱はthe 2ndの配置で確認する。',
    'Follow the remake manual for quest deadlines. Use the 2nd Chapter layout for rooms and chests.'
  ), source: 'https://www.falcom.co.jp/manual/sora2/page/03/03.html' },
  zero: { note: text(
    'PSP 原版流程與 PS Vita Evolution 的追加支援請求分開。英文 PS5 和 Switch 2 是另一次移植，PS5 另有自己的 PSN 清單。',
    'PSP 原版流程与 PS Vita Evolution 的追加支援请求分开。英文 PS5 和 Switch 2 是另一次移植，PS5 另有自己的 PSN 列表。',
    'PSP版のチャートとVita Evolutionの追加支援要請は別。英語版PS5・Switch 2は別の移植で、PS5に専用セットがある。',
    'Keep the original PSP route and additional Vita Evolution requests separate. The English PS5 and Switch 2 ports are later releases, with a separate PS5 set.'
  ), source: 'https://www.falcom.co.jp/page/wp-content/uploads/2026/06/260612_IR_ZeroAzure_NISA.pdf' },
  azure: { note: text(
    'PS Vita Evolution 有追加支援請求；PSP 路線只用於原版。另查你使用的改版或英語移植獎盃。',
    'PS Vita Evolution 有追加支援请求。PSP 路线只用于原版。另查你使用的改版或英语移植奖杯。',
    'Vita Evolutionは支援要請を追加。PSPのチャートは原版用で、改や英語版の実績は版別に確認する。',
    'Vita Evolution adds support requests. The PSP route covers the original; check the trophy set for Kai or the English ports separately.'
  ), source: 'https://www.falcom.co.jp/games-data/aoevo' },
  'cold-steel-2': { note: text(
    'PS3／Vita 的更新為二周目外傳新增簡易攻略，其中包含可選的升級或跳過戰鬥與探索。',
    'PS3／Vita 的更新为二周目外传新增简易攻略，其中包含可选的升级或跳过战斗与探索。',
    'PS3・Vitaのアップデートで周回時の外伝にレベルアップ、探索・戦闘スキップの選択が追加された。',
    'A PS3/Vita update added optional shortcuts for the New Game Plus side story, including leveling up or skipping exploration and combat.'
  ), source: 'https://www.falcom.co.jp/sen2/product/update.html' },
  reverie: { note: text(
    '原版 PS4 的後續更新新增深層迴廊。獎盃會分別排除指定的追加內容，應先讀清單再計算收集數。',
    '原版 PS4 的后续更新新增深层回廊。奖杯会分别排除指定的追加内容，应先读列表再计算收集数。',
    'PS4のアップデートで深層領域が追加された。実績ごとに除外される追加分を確認する。',
    'A later PS4 update added deeper Corridor layers. Check each trophy’s exclusions before counting completion.'
  ), source: 'https://www.falcom.co.jp/hajimari/products/update.html' },
  horizon: { note: text(
    '部分書本、電影和委託按主角與時段切換。日文 PS4／PS5 與英語版都有獨立 PSN 清單，Switch 版按遊戲內紀錄核對。',
    '部分书、电影和委托按主角与时段切换。日文 PS4／PS5 与英语版都有独立 PSN 列表，Switch 版按游戏内记录核对。',
    '書物・映画・依頼の一部は主人公と時期で変わる。PS4・PS5と英語版のセットは分け、Switchではゲーム内記録を確認。',
    'Some books, films and quests vary by protagonist and time. Check the PSN set for your PS4 or PS5 release and use in-game records on Switch.'
  ), source: 'https://www.falcom.co.jp/page/wp-content/uploads/2025/11/251107_IR_TBTH_release.pdf' },
};

// Story trophies were checked against the indicated set. Split sections point to the last segment.
export const storyTrophies = {
  'sky-fc': [3264, 'pro ch1 ch2 ch3 finale', '', ''],
  'sky-sc': [3879, 'pro ch1 ch2 ch3 ch4 ch5 ch6 ch7 ch8 finale', '', ''],
  'sky-3rd': [4483, 'ch0 ch1 ch2 ch3 ch4 ch5 ch6 ch7', '', ''],
  'sky-1st': [36179, 'pro ch1 ch2 ch3', '', 'finale'],
  'sky-2nd': [42136, 'pro ch1 ch2 ch3 ch4 ch5 ch6 ch7 ch8', '', 'finale'],
  zero: [41976, 'pro ch1 ch2 ch3 ch4', 'finale', ''],
  azure: [42118, 'pro ch1 ch2 inter ch3 ch4', 'finale', ''],
  'cold-steel': [2059, 'pro ch1 ch2 ch3 ch4 ch5 ch6', '', 'finale'],
  'cold-steel-2': [2690, 'pro a1-3 inter a2-4 finale', '', 'epilogue'],
  'cold-steel-3': [25275, 'pro ch1-field ch2-field ch3-field ch4-field', '', 'finale'],
  'cold-steel-4': [25276, 'pro a1-3 a2-4 a3-2 finale', '', ''],
  reverie: [22028, 'pro', '', 'finale'],
  daybreak: [27510, 'pro ch1 ch2 ch3 ch4 inter ch5', '', 'finale'],
  'daybreak-2': [31361, 'over a1-a a1-b a2-a a2-b', 'a3-f', 'finale'],
  horizon: [38637, 'pro a1-3 inter van3 kevin3', '', 'finale'],
};
