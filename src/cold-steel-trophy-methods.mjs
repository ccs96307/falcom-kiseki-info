import { text } from './lore-sources.mjs';

const walkthrough = 'https://steamcommunity.com/sharedfiles/filedetails/?id=2257832132';
const kai = 'https://trocon-syugi.com/sen1-kai/';
const playstation = 'https://www.playstationtrophies.org/forum/topic/263402-the-legend-of-heroes-trails-of-cold-steel-trophy-guide-and-roadmap/';

const entries = new Map();
function add(ids, source, copy, category) {
  const tip = text(...copy);
  for (const id of ids) entries.set(id, { source, tip, category });
}

// The PSN trophy IDs and the two 32-slot CLE achievement batches have the
// same sequence as the 51 English Steam achievements for this game.
const steamIds = [
  'PLATINUM MAX_APRANK DECORATION COMP_QUEST COMP_BATTLENOTE COMP_COOKINGNOTE COMP_FISHINGNOTE COMP_CHARANOTE COMP_BOOKNOTE GETALL_TREASURE',
  'GETALL_MQUARTZ CLEAR_NIHGTMARE CLEAR_HARD HIGH_MIRA HIGH_PLAYTIME MAX_MQUARTZ STRONGEST_WEAPON BATTLECOUNT_A BATTLECOUNT_B BATTLECOUNT_C',
  'FASTATTACK SBREAK DRIVECANCELL TBONUS MASSIVE_BASTER MASTER_LINK MASTER_CHASE MASTER_RUSH MASTER_BURST REPORT_SRANK',
  'KIZUNA_ALISA KIZUNA_ELIOT KIZUNA_LAURA KIZUNA_MACHIAS KIZUNA_EMMA KIZUNA_JUSIS KIZUNA_FIE KIZUNA_GAIUS KIZUNA_MILLIUM KIZUNA_CROW KIZUNA_SARA KIZUNA_TOWA',
  'SCENARIO_START SCENARIO_00 SCENARIO_01 SCENARIO_02 SCENARIO_03 SCENARIO_04 SCENARIO_05 SCENARIO_06 SCENARIO_CLEAR',
].join(' ').split(' ');

add([0], playstation, [
  '完成同一版本清單中的其餘 50 項。規劃兩輪領取不同的獅子心英雄章核心迴路，並保留終章羈絆分歧的存檔。',
  '完成同一版本列表中的其余 50 项。规划两轮领取不同的狮子心英雄章核心回路，并保留终章羁绊分支的存档。',
  '同じ版で残り50件を解除する。獅子心英雄章の報酬は2周で取り分け、終章の絆分岐前に別枠保存。',
  'Unlock the other 50 entries in the same edition. Take a different Lionheart reward in each of two runs and keep a separate save for the finale bonding branches.',
]);
add([1, 29], 'https://steamcommunity.com/app/538680/discussions/0/3836549485420874866/', [
  '單周目累積 430 AP 可到甲零級。一章拿滿當章 AP 才能拿 S 評價。離開自由活動或實習地前，核對隱藏委託、問答和戰鬥附加條件。',
  '单周目累计 430 AP 可到甲零级。一章拿满当章 AP 才能拿 S 评价。离开自由活动或实习地点前，核对隐藏委托、问答和战斗附加条件。',
  '1周で430APを取ると甲零級。章のS評価はその章のAPを満点にする。自由行動や実習先を離れる前に隠し依頼・選択肢・戦闘の追加条件を確認。',
  'Earn 430 AP in one run for A0. An S rank requires full AP in a single chapter. Check hidden requests, answers and optional battle objectives before leaving each area.',
], 'chapters');
add([2], walkthrough, [
  '第 5 章起找馬卡洛夫、瑪麗與貝翠絲，分別核對至少 100 種敵人、半數人物筆記和委託。攻略對委託門檻有 40 件與超過 40 件兩種寫法，穩妥做滿 41 件。終章再找范戴克校長。',
  '第 5 章起找马卡洛夫、玛丽和贝翠丝，分别核对至少 100 种敌人、半数人物笔记和委托。攻略对委托门槛有 40 件和超过 40 件两种写法，稳妥做满 41 件。终章再找范戴克校长。',
  '第5章以降にマカロフ・メアリー・ベアトリクスへ。敵100種以上・人物ノート半数・依頼達成数を確認。依頼数は攻略内に40件と40件超の記載があるので、41件済ませて終章でヴァンダイクに話す。',
  'From Chapter 5, see Makarov, Mary and Beatrix after registering at least 100 enemy types, half the character notes and enough quests. The guide gives both 40 and over 40 quests, so complete at least 41 to be safe. See Vandyck in the finale.',
], 'chapters');
add([3], walkthrough, [
  '每個自由活動日先查學院委託，實習時再查當地的隱藏委託，交付並確認完成後才推進日期。第 4 章游泳訓練關係第 5 章的後續委託。',
  '每个自由活动日先查学院委托，实习时再查当地的隐藏委托，交付并确认完成后才推进日期。第 4 章游泳训练关系到第 5 章的后续委托。',
  '自由行動日に学内依頼、実習日に現地の隠し依頼を確認し、報告まで済ませて日付を進める。第4章の水練は第5章の続きにつながる。',
  'Check campus requests on free days and hidden requests during field studies. Report each one before advancing the date. Chapter 4 swimming practice opens the Chapter 5 follow-up.',
], 'chapters');
add([4], kai, [
  '用戰鬥探測器或艾略特、艾瑪的解析戰技，解析小怪、首領與召喚物。特別留意第 4 章兩次 Ol-Gadia、第 5 章艾貝爾街道的 Coco Panda 和第 6 章《C》召喚的 NT-I。',
  '用战斗探测器或艾略特、艾玛的解析战技，解析小怪、首领和召唤物。特别留意第 4 章两次 Ol-Gadia、第 5 章艾贝尔街道的 Coco Panda 和第 6 章《C》召唤的 NT-I。',
  'バトルスコープやエリオット・エマの解析クラフトで雑魚・ボス・召喚敵を埋める。第4章のオル・ガディア2戦、第5章のココパンダー、第6章の《C》が呼ぶNT-Ⅰに注意。',
  'Use Battle Scopes or Elliot and Emma’s Detector on enemies, bosses and summoned adds. Check both Chapter 4 Ol-Gadia fights, Chapter 5’s Coco Panda and Chapter 6’s summoned NT-I.',
], 'chapters');
add([5], walkthrough, [
  '與各城鎮餐飲 NPC 交談並讀掉買來的料理書。終章在家政教室向尼可拉斯學手工漢堡食譜。若同時追全核心迴路，再做齊每道料理的四種成果。',
  '与各城镇餐饮角色交谈并读掉买来的料理书。终章在家政教室向尼古拉斯学手工汉堡食谱。若同时收集全部核心回路，再做齐每道料理的四种成果。',
  '街の飲食店の人物と話し、買った料理本は使用する。終章の調理室でニコラスから手ごねハンバーグ。Mクオーツも狙うなら各料理の全4種を埋める。',
  'Talk to cooks and use recipe books after buying them. Get the handmade hamburger recipe from Nicholas in the finale. Cook all four variants of each dish if also collecting every master quartz.',
], 'chapters');
add([6], kai, [
  '先在各章釣齊手冊前 19 種。終章到托利斯塔河邊與肯尼斯交談，釣最後一種魚。想順便拿核心迴路 Orochi，保留 500 釣魚點數。',
  '先在各章钓齐手册前 19 种。终章到托利斯塔河边与肯尼斯交谈，钓最后一种鱼。想顺便拿核心回路 Orochi，保留 500 钓鱼点数。',
  '各章で先に19種を釣る。終章にトリスタの川でケネスへ話し、ギガンソーディを釣る。ヲロチ用に釣果ポイント500を残す。',
  'Catch the first 19 species by chapter. In the finale, see Kenneth at the Trista river and catch the final fish. Reserve 500 fishing points for the Orochi master quartz.',
], 'chapters');
add([7], walkthrough, [
  '按日期對照人物筆記，先做會新增筆記的羈絆活動，再花剩下的行動點。終章學園祭預留票給蓋茲物語（Gates of Avalon）以補雪倫的筆記。二周目繼承筆記再補首輪缺項。',
  '按日期核对人物笔记，先做会新增笔记的羁绊活动，再花剩下的行动点。终章学院祭预留票给 Gates of Avalon，以补雪伦的笔记。二周目继承笔记再补首轮缺项。',
  '日付別に人物ノートを照合し、ノートが増える絆イベントを優先。学院祭ではシャロンの項目用にゲート・オブ・アヴァロンのチケットを確保し、周回でノートを引き継ぐ。',
  'Check the dated notebook route and prioritize bonding events that add notes. Save a festival ticket for Gates of Avalon to get Sharon’s note. Carry your notebook into NG+ and fill the gaps.',
], 'chapters');
add([8], walkthrough, [
  '每次換日期先買《帝國時報》，再查圖書館和實習地書店。第 5 章 8 月 30 日先在加雷利亞要塞中央交會處買第 7 期。集齊《紅月的羅賽》並確認筆記登錄後再交換碎片。',
  '每次换日期先买《帝国时报》，再查图书馆和实习地书店。第 5 章 8 月 30 日先在加雷利亚要塞中央交会处买第 7 期。集齐《红月的罗赛》并确认笔记登记后再交换碎片。',
  '日付ごとに帝国時報と図書館・実習先の書店を確認。第5章8月30日はガレリア要塞の中央の分岐で7号を購入。ロゼ全巻の記録を確認してから欠片と交換。',
  'Check the Imperial Chronicle, library and field-study bookstores on each new date. Buy Chronicle 7 at the center junction of Garellia Fortress on August 30. Register the full Red Moon Rose set before trading it for a shard.',
], 'chapters');
add([9], walkthrough, [
  '同一輪按章節地圖逐區勾箱。第 3 章古採石場走西南出口再開兩箱，第 4 章帝都地下通道打完首領回頭開兩箱。離場前留獨立檔。',
  '同一轮按章节地图逐区勾箱。第 3 章古采石场走西南出口再开两箱，第 4 章帝都地下通道打完首领回头开两箱。离场前留单独的存档。',
  '1周で章別マップの宝箱を消し込む。第3章の石切り場は南西出口から2個、第4章の帝都地下通路はボス撃破後に戻って2個回収。',
  'Check off every chest on the chapter maps in one run. In Chapter 3, take the Ancient Quarry’s southwest exit for two more. In Chapter 4, return after the underground boss for two more.',
], 'chapters');
add([10], kai, [
  '首輪在校長的獅子心英雄章獎勵選 Thor 或 Chevalier，二周目繼承核心迴路並重新做委託，再領另一顆。終章另外用 500 釣魚點換 Orochi，料理冊各成果齊全後向瑪格麗特拿 Magius。',
  '首轮在校长的狮子心英雄章奖励选 Thor 或 Chevalier，二周目继承核心回路并重做委托，再领另一颗。终章另外用 500 钓鱼点换 Orochi，料理册各成果齐全后找玛格丽特拿 Magius。',
  '獅子心英雄章でトールかシュバリエを選び、Mクオーツを引き継いだ周回で依頼をやり直し残りを取得。終章で釣果500Pをヲロチに交換し、全料理を埋めてマルガリータからマギウスを受け取る。',
  'Take Thor or Chevalier from Vandyck, carry your master quartz into NG+, and repeat enough quests to earn the other one. Trade 500 fishing points for Orochi and finish the recipe variants for Margarita’s Magius.',
], 'chapters');
add([11, 12], playstation, [
  '用通關檔開二周目時選惡夢並繼承角色等級、裝備與有用的迴路。用這個難度打到結局，可同時達成困難與惡夢的通關條件。',
  '用通关档开二周目时选噩梦并继承角色等级、装备和实用回路。用这个难度打到结局，可同时达成困难与噩梦的通关条件。',
  'クリアデータからナイトメアを選び、レベル・装備・クオーツを引き継ぐ。そのまま最後まで進めるとハードとナイトメア双方の条件を満たす。',
  'Start NG+ on Nightmare and carry over levels, gear and quartz. Finish on Nightmare to satisfy both the Hard and Nightmare conditions.',
]);
add([13], playstation, [
  '在終章商店前先另存，賣出多餘晶片、裝備及道具，把手持米拉推過 100 萬。解鎖後可讀回備份保留物資。',
  '在终章商店前先另存，卖出多余晶片、装备和道具，把手持米拉推过 100 万。解锁后可读回备份保留物资。',
  '終章の店の前で別枠に保存し、余ったセピスや装備、道具を売って所持ミラを100万まで増やす。解除後は必要に応じて元のデータへ。',
  'Save at a shop in the finale, then sell spare sepith, gear and items until your current balance exceeds one million mira. Reload your backup to keep the supplies.',
]);
add([14], playstation, [
  '看存檔或遊戲內紀錄的計時。正常完成兩輪後若還差一些，就在可安全存檔的地點補足遊戲時間，再存檔保留紀錄。',
  '看存档或游戏内记录的计时。正常完成两轮后若还差一些，就在可安全存档的地点补足游戏时间，再存档保留记录。',
  'セーブ画面やレコードでプレイ時間を確認。2周終了時に足りなければ安全にセーブできる地点で時間を進めて保存する。',
  'Check the save or in-game play clock. If two runs leave you short, accumulate the remaining time somewhere safe and save again.',
]);
add([15], playstation, [
  '把同一枚核心迴路留給常駐隊員，讓他參加終章高經驗值戰鬥，直到迴路升至 Lv. 5。',
  '把同一枚核心回路留给常驻队员，让他参加终章高经验值战斗，直到回路升至 Lv. 5。',
  '使用頻度が高いメンバーに同じMクオーツを装備し続け、経験値を稼げる終章の戦闘でLv.5にする。',
  'Keep one master quartz equipped on a regular party member and use the finale’s higher-EXP battles to raise it to level 5.',
]);
add([16], walkthrough, [
  '終章舊校舍最深區的各區可收塞姆利亞石碎片。集齊三片交給喬治換石，再委託製作任一人的最強武器。全套《紅月的羅賽》亦可向貝莉爾換一片。',
  '终章旧校舍最深区的各区可收塞姆利亚石碎片。集齐三片交给乔治换石，再委托制作任意角色的最强武器。整套《红月的罗赛》也可找贝莉尔换一片。',
  '終章の旧校舎最深部などでゼムリアストーンの欠片を3個集め、ジョルジュに渡して最強武器を作る。ロゼ全巻もベリルに渡せば欠片1個になる。',
  'Collect three Zemurian Ore shards in the finale’s Realm of the Great Shadow and ask George to forge an ultimate weapon. Beryl can trade one shard for the complete Red Moon Rose set.',
], 'chapters');
add([17, 18, 19], kai, [
  '在舊校舍第二層循環挑戰普通敵人，離開再進來刷新。進入戰鬥並打贏才累積勝場，注意二周目等級高時的場上秒殺。',
  '在旧校舍第二层循环挑战普通敌人，离开再进来刷新。进入战斗并打赢才累计胜场，注意二周目等级高时的场上秒杀。',
  '旧校舎の第2層などで雑魚戦を繰り返し、出入りで敵を復活させる。周回時のフィールドアタックによる直接撃破を避け、戦闘に入って勝つ。',
  'Sweep ordinary enemies on early old schoolhouse floors and re-enter to respawn them. Avoid field kills in NG+. Enter combat and win to add to the counter.',
]);
add([20], kai, [
  '關掉高速模式讓敵人追一下，等它轉身再用馬奇亞斯的遠距離場上攻擊打背後。進入先制、優勢或奇襲戰鬥並累積到 300 次。',
  '关掉高速模式让敌人追一下，等它转身再用马奇亚斯的远距离场上攻击打背后。进入先制、优势或奇袭战斗并累计到 300 次。',
  '高速モードを解除し、追跡を諦めた敵の背中をマキアスのフィールドアタックで狙う。先制・優勢・奇襲を合計300回。',
  'Turn off high speed, let the enemy stop chasing and hit it from behind with Machias’s field attack. Repeat advantage starts until the counter reaches 300.',
]);
add([21], kai, [
  '讓持有大範圍 S 戰技的人裝核心迴路 Mirage。對成群敵人用 S-Break 擊倒並回收 CP，重複到 100 次。',
  '让持有大范围 S 战技的人装备核心回路 Mirage。对成群敌人用 S-Break 击倒并回收 CP，重复到 100 次。',
  '範囲Sクラフト持ちにMクオーツ「ミラージュ」を装備。複数の敵をSブレイクで倒してCPを回収し、100回まで繰り返す。',
  'Equip Mirage on a fighter with a wide S-Craft. Use S-Breaks to defeat enemy groups and recover CP for the next activation. Repeat for 100.',
]);
add([22, 23], kai, [
  '在第 6 章 Gespard G 戰用低攻擊武器，削掉部分血量後等它開始蓄力。用有解除驅動效果的戰技或妨害迴路反覆打斷。要拿戰術倍率項目，就在單場達 ×2.0 後打贏。',
  '在第 6 章 Gespard G 战使用低攻击武器，削掉部分血量后等它开始蓄力。用有解除驱动效果的战技或妨害回路反复打断。要拿战术倍率项目，就在单场达 ×2.0 后打赢。',
  '第6章のゲシュパードGに弱い武器で挑み、HPを削って溜め技を誘う。駆動解除クラフトや妨害で止め続け、倍率を狙うときは×2.0以上にして勝つ。',
  'Use weak weapons against Chapter 6’s Gespard G. Lower its HP until it charges attacks, then interrupt repeatedly with Crafts or Impede. Win with at least ×2.0 for the tactical bonus.',
]);
add([24], playstation, [
  '第 2 章巴利亞哈特地下水道的魔獸寶箱有八隻 Platinum Bug。先讓怪物聚攏或削血，再用菲的大範圍 S-Break 在同一次行動擊倒八隻。',
  '第 2 章巴利亚哈特地下水道的魔兽宝箱有八只 Platinum Bug。先让怪物聚拢或削血，再用菲的大范围 S-Break 在同一次行动击倒八只。',
  '第2章のバリアハート地下水道の魔獣宝箱で8体を狙う。敵がまとまるのを待つかHPを調整し、フィーの広範囲Sブレイクなど一手で全滅させる。',
  'Use the Chapter 2 Bareahard waterway monster chest with eight Platinum Bugs. Group or weaken them, then finish all eight in one action with a wide S-Break such as Fie’s.',
]);
add([25], playstation, [
  '讓固定搭檔一起參戰並保持連結，再用黎恩與目標的羈絆活動補連結經驗。從戰術連結畫面確認這一對已到 Lv. 5。',
  '让固定搭档一起参战并保持连结，再用黎恩与目标的羁绊活动补连结经验。在战术连结界面确认这一对已到 Lv. 5。',
  '固定ペアをリンクして戦闘を重ねる。リィンと組む相手なら絆行動も活用し、戦術リンク画面でペアのLv.5を確認。',
  'Keep the same pair linked in battle. If one is Rean, also use the other character’s bonding events. Check the pair’s level in Tactical Links.',
]);
add([26, 27, 28], kai, [
  '靠會崩解的攻擊引發連結追擊，每次選追擊補勇氣點。追 Rush 時到 3 點便用，追 Burst 時留到 5 點。Burst 第 5 章末才開放，可在第 6 章諾爾提亞街道用遠距隊員追打飛行魔獸。',
  '靠能打出失衡的攻击触发连结追击，每次选追击补勇气点。刷 Rush 时到 3 点就用，刷 Burst 时留到 5 点。Burst 在第 5 章末开放，可在第 6 章诺尔提亚街道用远程队员追打飞行魔兽。',
  '崩しから追撃を出してBPを補充。ラッシュ狙いは3BP、バースト狙いは5BPで発動。バースト解禁は第5章終盤で、第6章のノルティア街道なら射撃組で飛行魔獣を崩しやすい。',
  'Unbalance enemies and use follow-ups to build Brave Points. Spend 3 BP on Rush or save 5 BP for Burst. Burst unlocks late in Chapter 5. In Chapter 6, ranged fighters can unbalance flying enemies on Nortia Highway.',
]);

const bondPoints = [5250, 5250, 5250, 5250, 5250, 5250, 5250, 5250, 3500, 3500, 4400, 3000];
for (const [index, points] of bondPoints.entries()) {
  add([30 + index], walkthrough, [
    `在第 6 章或終章參加這名角色的指定羈絆活動，在學園祭用票把連結點數補至 ${points}。後夜祭選人前另存，選這名角色看完事件後再回讀追其他分支。`,
    `在第 6 章或终章参加这名角色的指定羁绊活动，在学院祭用票把连结点数补到 ${points}。后夜祭选人前另存，选这名角色看完事件后再读档追其他分支。`,
    `第6章か終章の対象キャラの指定イベントを見て、学院祭でリンク経験値を${points}まで上げる。後夜祭の選択前に別枠保存し、対象キャラのイベントを見てから別の分岐へ。`,
    `Attend a qualifying Chapter 6 or finale event for this character and use festival tickets to reach ${points} Link EXP. Save before choosing a bonfire partner. Watch their scene before reloading for another branch.`,
  ], 'chapters');
}
for (let id = 42; id <= 50; id++) {
  add([id], walkthrough, [
    '推進對應的入學或主線章節，直到獎盃所列的到達或通關點。離開章節前按攻略補當天的委託、寶箱和可解析敵人。',
    '推进对应的入学或主线章节，直到奖杯所列的到达或通关点。离开章节前按攻略补当天的委托、宝箱和可解析敌人。',
    '入学や該当章のメインストーリーを、表示された到達・クリア条件まで進める。日付を進める前に依頼・宝箱・敵の解析を確認。',
    'Advance to the enrollment or chapter milestone listed in the requirement. Check requests, chests and enemy scans before leaving that chapter.',
  ], 'chapters');
}

export function coldSteelTrophyMethod(key) {
  const psn = /^psn-(?:2059|4157|4265)-(\d+)$/.exec(key);
  if (psn) return entries.get(Number(psn[1]));
  const cle = /^NEW_ACHIEVEMENT_([12])_(\d+)$/.exec(key);
  if (cle) return entries.get((Number(cle[1]) - 1) * 32 + Number(cle[2]));
  return key.startsWith('STROPHY_') ? entries.get(steamIds.indexOf(key.slice(8))) : undefined;
}
