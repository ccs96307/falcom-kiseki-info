import { text } from './lore-sources.mjs';

const nintendo = 'https://www.nintendo.com/us/store/products/';
const falcom = 'https://www.falcom.co.jp';
const secondProduct = falcom + '/sora2/product/';

export const switchEditions = {
  'sky-fc': [
    ['Switch / Switch 2', secondProduct, null, 'fcBonus'],
  ],
  'sky-1st': [
    ['Switch / Switch 2', nintendo + 'trails-in-the-sky-1st-chapter-switch/', falcom + '/manual/sora/page/04/01.html', 'reward', 'https://hyperwiki.jp/sky1st/reward/'],
  ],
  'sky-2nd': [
    ['Switch / Switch 2', nintendo + 'trails-in-the-sky-2nd-chapter-switch/', falcom + '/manual/sora2/page/04/01.html', 'reward', 'https://wehunt.gg/guides/trails-in-the-sky-2nd-chapter-trophy-set-cookiemonster33-npwr61169_00-bb39ae2c#every-reward-objective'],
  ],
  zero: [
    ['Switch', nintendo + 'the-legend-of-heroes-trails-from-zero-switch/', null, 'crossbellRecord', 'https://noisypixel.net/the-legend-of-heroes-trails-from-zero-100-guide/'],
    ['Switch 2', nintendo + 'the-legend-of-heroes-trails-from-zero-switch-2/', null, 'crossbellRecordPort'],
  ],
  azure: [
    ['Switch', nintendo + 'the-legend-of-heroes-trails-to-azure-switch/', null, 'crossbellRecord', 'https://www.neoseeker.com/legend-of-heroes-trails-to-azure/Trophy/Achievement_Guide'],
    ['Switch 2', nintendo + 'the-legend-of-heroes-trails-to-azure-switch-2/', null, 'crossbellRecordPort'],
  ],
  'cold-steel': [
    ['Switch', 'https://store-jp.nintendo.com/search/?q=%E9%96%83%E3%81%AE%E8%BB%8C%E8%B7%A1', null, 'regional'],
  ],
  'cold-steel-2': [
    ['Switch', 'https://store-jp.nintendo.com/search/?q=%E9%96%83%E3%81%AE%E8%BB%8C%E8%B7%A1', null, 'regional'],
  ],
  'cold-steel-3': [['Switch', nintendo + 'the-legend-of-heroes-trails-of-cold-steel-iii-switch/']],
  'cold-steel-4': [['Switch', nintendo + 'the-legend-of-heroes-trails-of-cold-steel-iv-switch/']],
  reverie: [['Switch', nintendo + 'the-legend-of-heroes-trails-into-reverie-switch/']],
  daybreak: [['Switch', falcom + '/kuro/switch/', falcom + '/kuro/switch/assets/manual.pdf#page=6', 'achievements']],
  'daybreak-2': [['Switch', falcom + '/kuro2/switch/', falcom + '/kuro2/switch/manual/', 'achievements']],
  horizon: [
    ['Switch', nintendo + 'the-legend-of-heroes-trails-beyond-the-horizon-switch/', null, 'horizonInventory', 'https://gamefaqs.gamespot.com/ps5/466294-the-legend-of-heroes-trails-beyond-the-horizon/faqs/81603/achievements'],
    ['Switch 2', nintendo + 'the-legend-of-heroes-trails-beyond-the-horizon-switch-2/', null, 'horizonInventory'],
  ],
  nayuta: [['Switch', falcom + '/nayuta-aa/', falcom + '/download-data/switch']],
  'ys-vs-trails': [['Switch', nintendo + 'ys-vs-trails-in-the-sky-alternative-saga-switch/']],
};

export const editionWarnings = {
  'sky-sc': [
    ['../sky-2nd/#trophies', text(
      'PS5、Switch 和 Switch 2 發行的是《空之軌跡 the 2nd》重製版。該版的成就和獎勵有自己的清單。',
      'PS5、Switch 和 Switch 2 发行的是《空之轨迹 the 2nd》重制版。该版成就和奖励有自己的列表。',
      'PS5・Switch・Switch 2向けはフルリメイク版『空の軌跡 the 2nd』。トロフィーとリワードは専用の攻略ページを参照。',
      'PS5, Switch, and Switch 2 carry the 2nd Chapter remake. Its trophies and rewards have a separate guide.')],
  ],
  'sky-3rd': [
    [falcom + '/games-data/sora3rdevo', text(
      '原版可在 Steam 查成就，Evolution 獎盃屬 PS Vita。尚未核實 PS5、Switch 或 Switch 2 原生發行版。',
      '原版可在 Steam 查成就，Evolution 奖杯属 PS Vita。尚未核实 PS5、Switch 或 Switch 2 原生发行版。',
      'オリジナル版はSteam実績、EvolutionはPS Vitaトロフィー。PS5・Switch・Switch 2のネイティブ版は未確認。',
      'The original has Steam achievements and Evolution has PS Vita trophies. A native PS5, Switch, or Switch 2 release has yet to be verified.')],
  ],
  'sky-fc': [
    [secondProduct, text(
      '日本區《the 2nd》首發特典另附原版 FC 的 HD 重製。PS5／Switch 版的個別獎盃或遊戲內紀錄尚未核實。',
      '日本区《the 2nd》首发特典另附原版 FC 的 HD 重制。PS5／Switch 版的单独奖杯或游戏内记录尚未核实。',
      '日本版the 2ndの初回特典には原作FCのHDリマスターが付属。PS5／Switchの個別トロフィーやゲーム内記録は未確認。',
      'The Japanese 2nd Chapter first-print bonus includes an HD remaster of the original FC. A separate PS5 trophy or Switch in-game record list for that bonus is unverified.')],
  ],
  'sky-2nd': [
    ['https://blog.ja.playstation.com/?p=281921', text(
      '想在 PS5 解鎖體驗版涵蓋的早期獎盃，請從正式版開新檔。PlayStation 日本公告提醒，從體驗版帶入存檔會影響獎盃取得。',
      '想在 PS5 解锁试玩版涵盖的早期奖杯，请从正式版开新档。PlayStation 日本公告提醒，从试玩版导入存档会影响奖杯获取。',
      'PS5で体験版範囲の序盤トロフィーを狙う場合は製品版の最初から。PlayStation公式告知に体験版セーブ引き継ぎ時の注意あり。',
      'Start a fresh save in the full PS5 game if you want the early trophies covered by the demo. PlayStation Japan warns that importing a demo save affects trophy unlocks.')],
  ],
};

export const switchNotes = {
  reward: text(
    '從主選單進入 REWARD 查看各項進度及領取獎勵。遊戲內挑戰有自己的門檻。',
    '从主菜单进入 REWARD 查看各项进度和领取奖励。游戏内挑战有自己的门槛。',
    'メインメニューのREWARDで進捗を確認し、達成報酬を受け取る。ゲーム内目標には独自の条件がある。',
    'Open REWARD from the main menu to track objectives and claim rewards. In-game objectives have their own thresholds.'),
  crossbellRecord: text(
    '在遊戲內選單打開 System → Record 查進度。附玩家整理的條件參考，個別項目以你玩的版本顯示為準。',
    '在游戏内菜单打开 System → Record 查进度。附玩家整理的条件参考，个别项目以所玩版本显示为准。',
    'ゲーム内のSystem→Recordで進捗を確認。プレイヤーによる条件一覧は、手元の版の表示と照合する際の参考。',
    'Track progress under System → Record. Use the linked player checklist as a reference for the conditions shown in your edition.'),
  crossbellRecordPort: text(
    '2026 年 NIS America 原生 Switch 2 移植。遊戲內清單仍待逐項核對。',
    '2026 年 NIS America 原生 Switch 2 移植。游戏内列表仍待逐项核对。',
    '2026年のNIS AmericaによるSwitch 2ネイティブ移植。ゲーム内の各項目は確認中。',
    'NIS America’s native 2026 Switch 2 port. Individual in-game records are still pending verification.'),
  achievements: text(
    '從主選單開啟 ACHIEVEMENT，查看條件及領取已達成的獎勵。請以該主機版的遊戲內清單為準。',
    '从主菜单打开 ACHIEVEMENT，查看条件及领取已达成的奖励。请以该主机版的游戏内列表为准。',
    'メインメニューのACHIEVEMENTで条件を確認し、報酬を受け取る。対象版のゲーム内一覧を参照。',
    'Open ACHIEVEMENT in the main menu to check requirements and collect rewards. Use the list displayed in your console edition.'),
  fcBonus: text(
    '日本區《the 2nd》特典的原版 FC HD 重製，遊戲內清單待核實。',
    '日本区《the 2nd》特典的原版 FC HD 重制，游戏内列表待核实。',
    '日本版the 2ndの初回特典である原作FC HDリマスター。ゲーム内一覧は未確認。',
    'The original FC HD remaster offered as a Japanese 2nd Chapter bonus. Its in-game list remains unverified.'),
  regional: text(
    '日本等亞洲市場的 Switch《改》版。依該地區的遊戲內紀錄為準。',
    '日本等亚洲市场的 Switch《改》版。以该地区的游戏内记录为准。',
    '日本などアジア市場のSwitch版「改」。各地域のゲーム内記録を参照。',
    'The Switch Kai release in Asian markets, including Japan. Check the records in your regional edition.'),
  horizonInventory: text(
    '達成項目與領獎以遊戲內 ACHIEVEMENT 為準。附 PS5 玩家整理作查找參考，Switch 的逐項對照尚待核實。',
    '达成项目与领奖以游戏内 ACHIEVEMENT 为准。附 PS5 玩家整理作查找参考，Switch 的逐项对照尚待核实。',
    '達成項目と報酬はゲーム内ACHIEVEMENTを参照。PS5プレイヤーの一覧は参考用。Switch版との個別照合は確認中。',
    'Check ACHIEVEMENT in-game for objectives and rewards. The linked PS5 player list is a reference; individual Switch entries have yet to be cross-checked.'),
};
