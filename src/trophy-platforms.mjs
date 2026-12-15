import { text } from './lore-sources.mjs';

const nintendo = 'https://www.nintendo.com/us/store/products/';
const falcom = 'https://www.falcom.co.jp';
const secondProduct = falcom + '/sora2/product/';
const cleCrossbell = 'https://www.cloudedleopardent.com/game/zeroao/nspc/zh/';
const crossbellPortInterview = 'https://www.rpgsite.net/interview/19254-trails-from-zero-to-azure-durante-new-interview-2026-ph3-switch-2-ps5-pro-steam-machine-controller-console-ports-nis-america';

export const crossbellRecordReferences = {
  zero: [
    'https://kiseki.fandom.com/wiki/List_of_achievements_(Zero)',
    'https://gamefaqs.gamespot.com/pc/712681-the-legend-of-heroes-trails-from-zero/faqs/78210/records-and-ng',
  ],
  azure: [
    'https://kiseki.fandom.com/wiki/List_of_achievements_(Azure)',
    'https://www.neoseeker.com/legend-of-heroes-trails-to-azure/Trophy/Achievement_Guide',
  ],
};

export const coldSteel2SwitchRecords = 'https://www.cloudedleopardent.com/game/hajimari/nspc/jp/';
export const coldSteelSwitchScreenshot = 'https://note.com/vhand/n/n037066a68dd8';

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
    ['Switch · NIS America', nintendo + 'the-legend-of-heroes-trails-from-zero-switch/', null, 'crossbellRecord', 'https://noisypixel.net/the-legend-of-heroes-trails-from-zero-100-guide/'],
    ['Switch · 日本一ソフトウェア', 'https://store-jp.nintendo.com/item/software/D70010000055517', null, 'crossbellRegional'],
    ['Switch · Clouded Leopard Entertainment', cleCrossbell, null, 'crossbellRegional'],
    ['Switch 2 · NIS America', nintendo + 'the-legend-of-heroes-trails-from-zero-switch-2/', null, 'crossbellRecordPort'],
  ],
  azure: [
    ['Switch · NIS America', nintendo + 'the-legend-of-heroes-trails-to-azure-switch/', null, 'crossbellRecord', 'https://www.neoseeker.com/legend-of-heroes-trails-to-azure/Trophy/Achievement_Guide'],
    ['Switch · 日本一ソフトウェア', 'https://store-jp.nintendo.com/item/software/D70010000062924', null, 'crossbellRegional'],
    ['Switch · Clouded Leopard Entertainment', cleCrossbell, null, 'crossbellRegional'],
    ['Switch 2 · NIS America', nintendo + 'the-legend-of-heroes-trails-to-azure-switch-2/', null, 'crossbellRecordPort'],
  ],
  'cold-steel': [
    ['Switch · 日本', falcom + '/games-data/sen1_switch', null, 'coldSteelRecord', coldSteelSwitchScreenshot],
    ['Switch · Clouded Leopard Entertainment', 'https://www.cloudedleopardent.com/game/sen1sen2/nspc/zh/', null, 'coldSteelRegional'],
  ],
  'cold-steel-2': [
    ['Switch · 日本', falcom + '/games-data/sen2_switch', null, 'coldSteel2Record', coldSteel2SwitchRecords],
    ['Switch · Clouded Leopard Entertainment', 'https://www.cloudedleopardent.com/game/sen1sen2/nspc/zh/', null, 'coldSteelRegional'],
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
  azure: [
    [crossbellPortInterview, text(
      'PH3 已確認，NIS America 的初代 Switch《零》通關存檔可直接匯入 Switch 2《碧》。開新遊戲時挑選要繼承的通關檔。',
      'PH3 已确认，NIS America 的初代 Switch《零》通关存档可以直接导入 Switch 2《碧》。开新游戏时选择想继承的通关档。',
      'PH3によるとNIS America版の初代Switch『零』のクリアデータをSwitch 2版『碧』へ直接引き継げる。新規開始時に対象を選ぶ。',
      'PH3 confirms that NIS America’s original Switch Trails from Zero clear data can be imported directly into Trails to Azure on Switch 2. Select the clear file when starting a new game.')],
  ],
  'cold-steel-2': [
    ['https://store.playstation.com/en-us/product/UP1023-CUSA12566_00-EDSENNOKISEKI2ND', text(
      'PS5 透過向下相容遊玩 PS4 版並使用其獎盃組。原生 PS5 版尚無已核實的發行資料。',
      'PS5 通过向下兼容游玩 PS4 版并使用其奖杯组。原生 PS5 版暂无已核实的发行资料。',
      'PS5ではPS4版を後方互換で起動し、PS4版のトロフィーセットを使用。PS5ネイティブ版の発売は未確認。',
      'PS5 plays the PS4 release through backward compatibility and uses its trophy set. A native PS5 release is unverified.')],
    ['https://www.playstation.com/ja-jp/games/legend-of-heroes-trails-of-cold-steel-ii/', text(
      '日本 PS4《改》可與 PS3／PS Vita 版共用 PSN 獎盃。讀取 PS4《閃之軌跡 III》存檔可提前開啟最大羈絆行動點數。',
      '日本 PS4《改》可与 PS3／PS Vita 版共用 PSN 奖杯。读取 PS4《闪之轨迹 III》存档可提前开启最大羁绊行动点数。',
      '日本PS4版「改」はPS3／PS Vita版とトロフィーを共有。PS4版『閃の軌跡III』のセーブで絆行動ポイントMAXを先に解放できる。',
      'Japan’s PS4 Kai release shares trophies with PS3 and Vita. A save from PS4 Cold Steel III unlocks maximum bonding points early.')],
  ],
  'cold-steel': [
    ['https://store.playstation.com/en-us/product/UP1023-CUSA12365_00-EDSENNOKISEKI1ST', text(
      'PS5 可透過向下相容遊玩 PS4 版，使用同一套 PS4 獎盃。原生 PS5 版尚無已核實的發行資料。',
      'PS5 可通过向下兼容游玩 PS4 版，使用同一套 PS4 奖杯。原生 PS5 版暂无已核实的发行资料。',
      'PS5ではPS4版を後方互換で遊べる。トロフィーはPS4版のセットを参照。PS5ネイティブ版の発売は未確認。',
      'PS5 runs the PS4 release through backwards compatibility and uses its trophy set. A native PS5 release is unverified.')],
  ],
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
  coldSteelRecord: text(
    '日本版實機 RECORD 畫面可數到 51 格。下方用各語言 PSN 的對應項目供查攻略，個別名稱和條件以遊戲內顯示為準。',
    '日本版实机 RECORD 画面可数到 51 格。下方用各语言 PSN 的对应项目供查攻略，具体名称和条件以游戏内显示为准。',
    '日本版SwitchのRECORD画面で51枠を確認。下の一覧は日本版PSNを基にした攻略用の対照表。個別の表記・条件はゲーム内で確認。',
    'A Japanese Switch RECORD screenshot shows 51 slots. The list below cross-references the Switch records with published PlayStation entries. Check individual names and requirements in the game.'),
  coldSteel2Record: text(
    '發行商的《創之軌跡》存檔連動資料列出「甲零級學生」與「凰翼紅蓮大綬章」。下方可查對應的 PSN 條件與解法。Switch 完整清單及逐項文字尚待實機核對。',
    '发行商的《创之轨迹》存档联动资料列出「甲零级学生」与「凰翼红莲大绶章」。下方可查对应的 PSN 条件和解法。Switch 完整列表及逐项文字仍待实机核对。',
    '『創の軌跡』の公式連動特典で「甲零級学生」「凰翼紅蓮大綬章」を確認。下はPSNの対応条件と攻略。Switch版の全項目・個別の表記は未確認。',
    'The publisher’s Trails into Reverie save bonuses confirm Honor Roll and Phoenix Ascendant. See the corresponding PSN requirements and routes below. The full Switch list and individual wording still need verification.'),
  coldSteelRegional: text(
    '亞洲版支援繁體中文。遊戲內的本地化紀錄與各項條件仍待逐項核對。',
    '亚洲版支持繁体中文。游戏内的本地化记录和各项条件仍待逐项核对。',
    'アジア版は繁体字中国語に対応。ゲーム内レコードの各条件と現地表記は確認中。',
    'The Asian release supports Traditional Chinese. Its individual in-game requirements and local record names are still being checked.'),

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
  crossbellRegional: text(
    '此區域版的紀錄名稱以遊戲選單為準。英文版對照表可查流程，個別門檻仍以此版本顯示為準。',
    '此地区版的记录名称以游戏菜单为准。英文版对照表可查流程，个别门槛仍以此版本显示为准。',
    '各地域版でゲーム内メニューの表記を確認。英語版の対応表は手順の参考にし、各条件は遊んでいる版に従う。',
    'Use the local in-game menu for this regional release. The English reference is useful for routing; individual thresholds should be checked in your edition.'),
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
