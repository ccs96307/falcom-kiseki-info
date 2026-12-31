import { text } from './lore-sources.mjs';
import { completionRoutes } from './completion-routes.mjs';

// The PSN trophy numbers match the named Steam achievements below, not the
// chapter numbers. Only Horizon on CLE uses zero-padded numeric Steam keys.
const games = ['daybreak', 'daybreak-2', 'horizon'];
const editions = [
  [13137, 15324, 27510, 27509, 27508],
  [17736, 17748, 31361, 31360, 31359],
  [28751, 28752, 38637, 38636],
];
const guides = ['kuro', 'kuro2', 'kai'].map(slug => 'https://trocon-syugi.com/' + slug + '/');
const xipha = 'https://thelegendofheroes.com/daybreak/system/xipha';
const simulator = 'https://kamikouryaku.net/kuronokiseki/?' + encodeURIComponent('仮想戦闘シミュレーター') + '=';
const kaiField = 'https://www.falcom.co.jp/manual/kai/page/04/02.html';
const kaiSystem = 'https://www.falcom.co.jp/kai/system/';
const daybreakCombat = 'https://www.falcom.co.jp/kuro/manual/';
const secondCombat = 'https://www.falcom.co.jp/kuro2/system/battle.html';
const entries = games.map(() => new Map());
function add(numbers, key, tip, source = guides) {
  numbers.forEach((number, game) => {
    if (number === null) return;
    const info = { tip, source: typeof source === 'string' ? source : source[game] };
    entries[game].set(number, info);
    entries[game].set('TROPHY' + (game + 1) + '_' + key, info);
  });
}
const first = (n, key, tip, url) => add([n, null, null], key, tip, url);
const second = (n, key, tip, url) => add([null, n, null], key, tip, url);
const third = (n, key, tip, url) => add([null, null, n], key, tip, url);

add([0,0,0], 'PLATINUM', text(
  '在同一平台清單完成其餘 52 項。遊戲內成就全滿只是其中一項，還要核對惡夢通關等平台條件。',
  '在同一平台列表完成其余 52 项。游戏内成就全满只是其中一项，还要核对噩梦通关等平台条件。',
  '同じセットの残り52件を取得。ゲーム内実績の制覇はそのうちの1件なので、ナイトメアクリアなども別に確認。',
  'Earn the other 52 entries in this platform set. The in-game checklist is only one of them; check Nightmare completion separately.'));
first(1, 'ACHIEVE_COMP', text(
  '打開成就選單，略過 EX，逐頁領取報酬。特別查最強武器是否做了三種、所有核心是否都已滿級。',
  '打开成就菜单，略过 EX，逐页领取报酬。特别查最强武器是否做了三种、所有核心是否都已满级。',
  '実績画面でEXを除いて報酬を回収。最強武器3種類の作成と全ホロウコアのレベルを重点的に確認。',
  'Check each non-EX objective and collect its reward. Look for three different ultimate weapons and max level on every holo core.'));
second(1, 'ACHIEVE_COMP', text(
  '離開梅瑟達姆與蘭波特前用晶片搜尋找齊傳送門。再查一般成就中的料理 100 種與單次連擊 100 HIT，EX 不計。',
  '离开梅瑟达姆与兰波特前用晶片搜索找齐传送门。再查普通成就中的料理 100 种与单次连击 100 HIT，EX 不计。',
  'メッセルダムとラングポートを離れる前にシャードサーチでポータルを探す。料理100種と100HITも確認。EXは不要。',
  'Use Shard Search for portals before leaving Messeldam and Langport. Check the 100 dishes and 100-hit chain goals too; skip EX.'));
third(1, 'ACHIEVE_COMP', text(
  '在各城鎮用晶片搜尋找齊 23 處傳送門。最終戰前核對一般成就，尤其是指令戰的 ZOC 次數；通關後不能自由補收。',
  '在各城镇用晶片搜索找齐 23 处传送门。最终战前核对普通成就，尤其是指令战的 ZOC 次数；通关后不能自由补收。',
  '各地でシャードサーチを使いポータル23か所を発見。クリア後は自由行動不可。最終戦前に通常実績、特にコマンド戦のZOC回数を確認。',
  'Scan for all 23 portals with Shard Search. Check non-EX goals, especially command battle ZOC uses, before the last fight. There is no postgame free roam.'));
first(2, 'AAA_RANK', text(
  '目標 350 SP。每章接完 4SPG，回答問題前存檔，錯失追加 SP 就重來。定期提交 SP 報告，追蹤事務所總評而非單章評價。',
  '目标 350 SP。每章接完 4SPG，回答问题前存档，错失追加 SP 就重来。定期提交 SP 报告，追踪事务所总评而非单章评价。',
  '350SPを目指し各章の4SPGを消化し、選択肢前のセーブで追加SPを確保。SPレポートで章評価ではなく事務所の累計ランクを確認。',
  'Aim for 350 SP. Clear every 4SPG and save before questions so you can retry for bonus SP. File SP reports and check the office rank, not the chapter grade.'), 'https://steamcommunity.com/sharedfiles/filedetails/?id=3633800112');
second(2, 'AAA_RANK', text(
  '目標為 330 SP。解委託外也要破解導力鎖、成功跟蹤、攻略庭城。通關後仍可在庭城提交 SP 報告。',
  '目标为 330 SP。解委托外也要破解导力锁、成功跟踪、攻略庭城。通关后仍可在庭城提交 SP 报告。',
  '330SPが目標。依頼に加え導力ロック・尾行・庭城踏破で加点。クリア後も庭城でSPレポート可能。',
  'Aim for 330 SP. Supplement quests with orbal locks, tailing and Garten clears. File a final SP report in the Garten, even after the credits.'));
third(2, 'AAA_RANK', text(
  '目標 385 SP。主線之外，在黑色庭園各領域取得 S 評價並完成競技場挑戰。最後可在最終迷宮的回復裝置提交報告。',
  '目标 385 SP。主线之外，在黑色庭园各领域取得 S 评价并完成竞技场挑战。最后可在最终迷宫的回复装置提交报告。',
  '385SPを目指し、本編に加えて庭城各領域のS評価とアリーナのチャレンジを回収。最後は最終ダンジョンの回復装置で報告。',
  'Aim for 385 SP. Supplement story points with S ranks in Grim Garten domains and arena challenges. File the report at a final dungeon recovery station.'));
add([3,3,3], 'QUEST_COMP', text(
  '每次換時段先看告示板，再打開全區地圖找額外委託圖示。出現離區警告就取消，確認 4SPG 已回報再走。',
  '每次换时段先看告示板，再打开全区地图找额外委托图标。出现离区警告就取消，确认 4SPG 已汇报再走。',
  '時間帯が変わるたび掲示板と広域マップの依頼アイコンを確認。移動警告で一度戻り、4SPGの報告漏れをなくす。',
  'After each time change, check the board and scan every district map for extra requests. Back out of travel warnings until all local 4SPGs are turned in.'));
third(4, 'TOPIC_QUEST_COMP', text(
  '取得話題後回訪相關 NPC，選擇對應話題推進對話。逐件確認 9 件話題委託已解決，單純蒐集話題不算。',
  '取得话题后回访相关 NPC，选择对应话题推进对话。逐件确认 9 件话题委托已解决，单纯收集话题不算。',
  '入手したトピックを関連NPCに提示し会話を進める。トピックの入手だけで終わらず、全9件の解決を確認。',
  'Bring each topic to the relevant NPC and select it in conversation. Confirm all nine Topic Quests are resolved, not merely collected.'), 'https://appmedia.jp/loh_kai/78233966');

for (const [i, axis] of ['LAW','GRAY','CHAOS'].entries()) {
  const choose = text(
    '在 4SPG 結尾的抉擇前存檔。選擇能增加 ' + axis + ' 的處理方式，查 LGC 面板確認該欄上升，沒加就讀檔換選項。',
    '在 4SPG 结尾的抉择前存档。选择能增加 ' + axis + ' 的处理方式，查 LGC 面板确认该栏上升，没加就读档换选项。',
    '4SPGの解決前にセーブ。' + axis + 'を重視する選択後、LGC画面で該当欄を確認。上がらなければ選び直す。',
    'Save before resolving a 4SPG. Pick a ' + axis + ' outcome, check that bar in the LGC menu and reload to try another response if it did not rise.');
  first(4+i, axis+'_LV3', choose);
  second(4+i, axis+'_LV6', choose);
  third(5+i, axis+'_LV_MAX', choose);
}
add([7,null,8], 'ALIGNMENT_COMP', text(
  '第二輪繼承 LGC，優先替最低的一欄選擇委託結局。三欄都要在同一存檔達到 Lv.5，讀檔改選不會合併數值。',
  '第二轮继承 LGC，优先替最低的一栏选择委托结局。三栏都要在同一存档达到 Lv.5，读档改选不会合并数值。',
  '2周目にLGCを引き継ぎ、低い属性を優先して依頼を解決。同じデータで全属性をLv.5に。別セーブの数値は合算されない。',
  'Carry LGC into New Game Plus and resolve requests in favor of the lowest bar. Reach Lv. 5 in all three on one save; separate branches do not stack.'));
second(7, 'ALIGNMENT_COMP', text(
  '部分 Steam 英文條件寫 Lv.5，但本作上限是 Lv.6。第二輪繼承 LGC，解委託優先補最低欄，三欄都推到 MAX。',
  '部分 Steam 英文条件写 Lv.5，但本作上限是 Lv.6。第二轮继承 LGC，解委托优先补最低栏，三栏都推到 MAX。',
  'Steamの一部英語表記はLv.5だが、本作の最大値はLv.6。2周目にLGCを引き継ぎ、低い属性を補い全てMAXに。',
  'One Steam translation says Lv. 5, but this game caps at Lv. 6. Carry LGC into New Game Plus and favor the lowest bar until all three show MAX.'));
first(8, 'CONNECT_MAX', text(
  '集中培養一人，例如亞妮艾絲。自由時間優先選她的連結事件，邀她看電影並送專屬禮物，查看連結階段是否已滿。',
  '集中培养一人，例如亚妮艾丝。自由时间优先选她的连接事件，邀她看电影并送专属礼物，查看连接阶段是否已满。',
  'アニエスなど対象の一人に絞り、コネクトイベント・映画の誘い・専用ギフトを集中。ステージが最大か確認。',
  'Focus on one eligible person such as Agnès. Pick her events, invite her to movies and send her gifts until her Connection Stage is full.'));
first(9, 'CONNECT_MAX_COMP', text(
  '繼承連結進度後，先列出仍未滿級的人。已送過的禮物不能重送，改用第二輪的連結事件與電影補點數。',
  '继承连接进度后，先列出仍未满级的人。已送过的礼物不能重送，改用第二轮的连接事件与电影补点数。',
  'コネクトを引き継ぎ、未達の人物に集中。渡したギフトは再送できないので2周目のイベントと映画で補う。',
  'Carry over Connections and list unfinished characters. Previously sent gifts cannot be repeated; choose their events and movies on the next run.'));
second(8, 'CONNECT_MAX_COMP', text(
  '第二輪繼承連結進度，島上及學藝祭的活動輪流邀請落後角色。解析庭城方塊取得寶石卡，每人最多補三張。',
  '第二轮继承连接进度，岛上及学艺祭的活动轮流邀请落后角色。解析庭城方块取得宝石卡，每人最多补三张。',
  '2周目に進捗を引き継ぎ、島と学藝祭で未達の人物を誘う。庭城のキューブから得たジェムカードも一人3枚まで使う。',
  'Carry Connections over and rotate island and festival partners. Decode Garten cubes and give each unfinished character up to three Gem Cards.'));
third(9, 'CONNECT_MAX_COMP', text(
  '電影輪流邀不同夥伴，在黑色庭園的追憶台座補看錯過的連結事件。最後送寶石卡補差額，每人最多三張。',
  '电影轮流邀不同伙伴，在黑色庭园的追忆台座补看错过的连接事件。最后送宝石卡补差额，每人最多三张。',
  '映画に誘う相手を分散し、庭城の追憶の台座で見逃したコネクトを回収。足りない人物にはジェムカードを3枚まで渡す。',
  'Rotate movie partners. Recover missed events at the Grim Garten memory pedestal, then fill gaps with up to three Gem Cards per character.'));

first(10, 'MONS_NOTE_COMP', text(
  '每種敵人至少擊倒一次，不必用分析道具。第四章和終章的頭目戰先等分身或使魔出現，擊倒它們再收尾。EX 不計。',
  '每种敌人至少击倒一次，不必用分析道具。第四章和终章的首领战先等分身或使魔出现，击倒它们再收尾。EX 不计。',
  '各種を一度倒せば自動登録。第4章と終章のボス戦では分身や使い魔の出現を待ち、先に倒す。EXは不要。',
  'Defeat each type once; no scan item is needed. In Chapter 4 and the finale, wait for clones or familiars to appear and defeat them before the boss. Skip EX.'));
second(9, 'MONS_NOTE_COMP', text(
  '每張地圖把不同種類的敵人各擊倒一次。斷章在涅梅斯島時，黃昏到晚上再巡一次，補上新增的三種魔獸。',
  '每张地图把不同种类的敌人各击倒一次。断章在涅梅斯岛时，黄昏到晚上再巡一次，补上新增的三种魔兽。',
  '各マップで全種類を一度倒す。断章のネメス島は夕方から夜に3種が追加されるので再度巡回する。',
  'Defeat each type once per area. Sweep Nemeth Island again between dusk and night during the intermission for three newly appearing monsters.'));
third(10, 'MONS_NOTE_COMP', text(
  '敵人擊倒後自動登錄。凱文路線②回陽炎沙丘找新增的雙頭魔獸，最終戰前確認一般戰鬥筆記達到 330／336。',
  '敌人击倒后自动登记。凯文路线②回阳炎沙丘找新增的双头魔兽，最终战前确认普通战斗笔记达到 330／336。',
  '倒すと自動で登録。ケビン②の陽炎砂丘で追加されるデュアルヘッドダイノを回収し、最終戦前に330/336を確認。',
  'Defeats register automatically. Revisit the dunes on Kevin’s second segment for the new two-headed enemy. Check for 330/336 standard entries before the last fight.'));
first(11, 'BOOK_NOTE_COMP', text(
  '每章先在事務所門前買《泰雷爾時報》，看完電影立刻買手冊。核對報紙 9 期、電影手冊 12 本；漏買手冊可查終章的挖掘品。',
  '每章先在事务所门前买《泰雷尔时报》，看完电影立刻买手册。核对报纸 9 期、电影手册 12 本；漏买手册可查终章的挖掘品。',
  '章ごとに事務所前でタイレル通信を買い、映画の後はパンフを購入。通信9号・パンフ12種を確認し、パンフの不足は終章の掘り出し物で補う。',
  'Buy the paper outside the office each chapter and a pamphlet after each screening. Check for nine issues and twelve pamphlets. Check finale bargains for missing pamphlets.'));
second(10, 'BOOK_NOTE_COMP', text(
  '收集 8 期報紙和 9 本電影手冊。進最終迷宮前先查挖掘品，再去舊市街確認第 6 期報紙有沒有買。',
  '收集 8 期报纸和 9 本电影手册。进最终迷宫前先查挖掘品，再去旧市街确认第 6 期报纸有没有买。',
  '通信8号とパンフ9種を集める。最終幕のダンジョン突入前に掘り出し物を確認し、旧市街で第6号を購入。',
  'Collect eight newspaper issues and nine movie pamphlets. Check bargains before the final dungeon, then buy issue 6 in Old Town if missing.'));
third(11, 'BOOK_NOTE_COMP', text(
  '每次換日查報攤，看完電影購買手冊。目標為報紙 10 種及手冊 12 種；終幕進總統府前向艾迪補買缺項。',
  '每次换日查报摊，看完电影购买手册。目标为报纸 10 种及手册 12 种；终幕进总统府前向艾迪补买缺项。',
  '日付が変わるたび新聞を買い、映画後にパンフを購入。新聞10種・パンフ12種を照合し、大統領府突入前にエディから買い足す。',
  'Visit newsstands each new day and buy pamphlets after screenings. Check for ten newspapers and twelve pamphlets; visit Eddy for missing copies before entering the presidential office.'));
second(11, 'FISH_NOTE_COMP', text(
  '最終幕先完成釣傳說魚王的 4SPG，這條魚不能靠庭城補。其餘魚種再到釣魚模擬器刷新尺寸，逐種核對 A 級紀錄。',
  '最终幕先完成钓传说鱼王的 4SPG，这条鱼不能靠庭城补。其余鱼种再到钓鱼模拟器刷新尺寸，逐种核对 A 级记录。',
  '最終幕の4SPG「伝説のヌシを求めて」は必ず達成。それ以外は庭城の釣りシミュレーターで釣り直し、各種のAランクを確認。',
  'Complete the finale’s legendary catch 4SPG first; that fish is not in the simulator. Revisit the Garten fishing simulator for other species and check each A-rank size.'));
third(12, 'FISH_NOTE_COMP', text(
  '在第三部黎恩③前釣到 24 種、釣竿升至 Lv.5。缺魚先去黑色庭園補，再在龍來接傳說魚王委託，釣起限定魚。',
  '在第三部黎恩③前钓到 24 种、钓竿升至 Lv.5。缺鱼先去黑色庭园补，再在龙来接传说鱼王委托，钓起限定鱼。',
  '第Ⅲ部リィン③に向け24種・ロッドLv.5を準備。不足分を庭城で補い、龍來の4SPG「龍來の伝説のヌシ」で獅子王を釣る。',
  'Prepare 24 species and a Lv. 5 rod for Act III, Rean 3. Fill gaps in Grim Garten, then take Longlai’s legendary fishing 4SPG for the exclusive catch.'));
for (const [game, points] of ['50,000','55,000','90,000'].entries()) {
  const slots = [null, null, null];
  slots[game] = game === 2 ? 13 : 12;
  add(slots, 'GOURMET_LV_MAX', text(
    '在每個城鎮買尚未登錄的料理、食譜和販賣機飲料。記得做出新菜並實際食用，看美食點數是否達到 ' + points + '。',
    '在每个城镇买尚未登记的料理、食谱和贩卖机饮料。记得做出新菜并实际食用，看美食点数是否达到 ' + points + '。',
    '各地で未登録の料理・レシピ・自販機の飲料を買う。新しい料理を作り、実際に食べてグルメポイント' + points + 'を目指す。',
    'Buy unregistered dishes, recipes and vending machine drinks in each town. Cook new recipes and consume the items; aim for ' + points + ' gourmet points.'));
}
first(13, 'TBOX_COUNT', text(
  '每次出差先繞完死路再搭車離開，地方地圖日後可能無法重返。用成就選單確認開箱數達 150，無須把全作寶箱開完。',
  '每次出差先绕完死路再坐车离开，地方地图日后可能无法重返。用成就菜单确认开箱数达 150，无须把全作宝箱开完。',
  '出張先は後から戻れないため、帰る前に行き止まりまで回る。実績で150個に達したか確認。全箱回収は不要。',
  'Sweep dead ends on each business trip before leaving; regional maps can close permanently. Check the in-game count for 150, not every chest in the game.'));
second(13, 'TBOX_COUNT', text(
  '先啟動顯示寶箱的晶片技能，離區前對照地圖回收圖示。只計主線區域的 150 個，反覆刷童話庭園不能補數。',
  '先启动显示宝箱的晶片技能，离区前对照地图回收图标。只计主线区域的 150 个，反复刷童话庭园不能补数。',
  'シャードスキル「トレジャーハンター」を発動し、地図の宝箱を回収。本編で150個必要。庭城の周回では増えない。',
  'Enable the chest-revealing shard skill and clear map icons before leaving. Get 150 in story areas; repeated Märchen Garten runs do not count.'));
third(14, 'TBOX_COUNT', text(
  '在 EXTRA 線啟動 Golden Eye，連導力鎖寶箱也要開。切換路線前查沙丘洞窟、瀑布路與物流倉庫外；187 個不含黑色庭園。',
  '在 EXTRA 线启动 Golden Eye，连导力锁宝箱也要开。切换路线前查沙丘洞窟、瀑布路与物流仓库外；187 个不含黑色庭园。',
  'EXTRAでゴールデンアイを発動。導力ロックも開け、砂丘の洞窟・瀑布への道・物流倉庫屋外を再確認。庭城を除く187個。',
  'Activate Golden Eye on the EXTRA line. Include locked chests and revisit the dune cave, waterfall road and warehouse exterior. Grim Garten is outside the 187.'));
first(14, 'HOLLOW_CHANGE_1ST', text(
  '取得第二顆核心後打開導力器，選角色中央的核心欄，換上另一顆並確認。只改語音不算。',
  '取得第二颗核心后打开导力器，选角色中央的核心栏，换上另一颗并确认。只改语音不算。',
  '2つ目のコアを得たらオーブメント中央の枠を選び、別のホロウコアに変更。ボイス変更ではない。',
  'Once you own a second core, open the orbment, select the central slot and confirm a different holo core. Change the core, not its voice.'), xipha);
first(15, 'HOLLOW_COMP', text(
  '第四章做新核心測試委託，事務所升 B+ 後領取評價獎勵。這兩顆要另外拿，其他核心隨主線收集。',
  '第四章做新核心测试委托，事务所升 B+ 后领取评价奖励。这两颗要另外拿，其他核心随主线收集。',
  '第4章「新ホロウコアのテスト」でポケル、事務所B+報酬でロレイを回収。残りは本編で入手。',
  'Complete the Chapter 4 holo core test request and claim the B+ office reward. Check both separately from story-issued cores.'));
second(14, 'HOLLOW_COMP', text(
  '最終幕保留時間看玲（蕾恩）的連結事件，取得Pater-Mater。進最終迷宮前再查挖掘品，Alter 版本不列入。',
  '最终幕保留时间看玲的连接事件，取得Pater-Mater。进最终迷宫前再查挖掘品，Alter 版本不计入。',
  '最終幕でレンのコネクトを見てパテル＝マテルを入手。最終ダンジョン前に掘り出し物も確認。Alterは対象外。',
  'Reserve time for Renne’s finale Connection event to get Pater-Mater. Check bargains before the final dungeon for missing cores. Skip Alter variants.'));
third(15, 'HOLLOW_COMP', text(
  '先把已裝在各隊員身上的核心列入清單，再與來源的核心一覽逐顆比對。點缺少的名稱查入手條件，勿把語音包當作核心。',
  '先把已装在各队员身上的核心列入清单，再与来源的核心一览逐颗比对。点缺少的名称查入手条件，勿把语音包当作核心。',
  '各隊員の装備中のコアも含め、リンク先の一覧と照合。未入手の名前を開き入手方法を確認。ボイスはコアとは別。',
  'Include cores equipped across all teams when comparing with the linked list. Open each missing entry for its acquisition method; voice packs are not cores.'), 'https://appmedia.jp/loh_kai/78175040');
first(16, 'ADRIVER_CHANGE', text(
  '打開導力器的魔法驅動器，選空白的自訂插槽，裝入一個魔法插件。只更換驅動器本體不算。',
  '打开导力器的魔法驱动器，选空白的自定义插槽，装入一个魔法插件。只更换驱动器本体不算。',
  'アーツドライバの空きカスタム枠を選び、プラグインを1個セット。ドライバ本体の交換ではない。',
  'Open an Arts Driver in the orbment, choose a vacant custom slot and install an Arts Plugin. Swapping the driver itself is not enough.'), xipha);
first(17, 'ADRIVER_COUNT', text(
  '每章在工房買齊尚未持有的驅動器，再核對 4SPG 與事務所評價獎勵。單靠購買魔法插件無法補齊。',
  '每章在工房买齐尚未持有的驱动器，再核对 4SPG 与事务所评价奖励。单靠购买魔法插件无法补齐。',
  '各章で未所持のドライバを購入し、4SPGと事務所評価の報酬も回収。プラグイン購入だけでは揃わない。',
  'Buy new drivers at workshops each chapter. Check 4SPG and office rank rewards too; buying individual Arts Plugins does not complete the set.'));
second(15, 'ADRIVER_COUNT', text(
  '破解六個導力鎖，在庭城第 2、8 層各打倒全種類敵人，領取三項成就獎勵。商店與終幕挖掘品可補缺，EX 除外。',
  '破解六个导力锁，在庭城第 2、8 层各打倒全种类敌人，领取三项成就奖励。商店与终幕挖掘品可补缺，EX 除外。',
  '導力ロック6個、庭城2階と8階の全種討伐の実績報酬を受け取る。店舗と最終幕の掘り出し物で補充。EXは不要。',
  'Unlock six orbal locks and defeat every enemy type on Garten floors 2 and 8. Claim all three rewards, then check shops and finale bargains. Exclude EX.'));
third(16, 'ADRIVER_COUNT', text(
  '把各隊裝備中的驅動器也算入，逐一對照來源清單。點缺少的驅動器看取得方法；例如解決九件話題委託可拿到 Himmel。',
  '把各队装备中的驱动器也算入，逐一对照来源列表。点缺少的驱动器看取得方法；例如解决九件话题委托可拿到 Himmel。',
  '各隊の装備分も含めてリンク先の一覧で照合。未所持の名前から入手先を確認。例：ヒンメルはトピッククエスト全9件の解決。',
  'Include equipped drivers across parties and open missing entries in the linked list for their locations. For example, resolve all nine Topic Quests for Himmel.'), 'https://appmedia.jp/loh_kai/78186293');
add([18,16,17], 'ORBMENT_SLOT_COMP', text(
  '每有新隊員加入就到工房選導力器開孔，依顏色準備七耀石碎片。逐人查四條線還有沒有鎖頭；裝滿結晶迴路不是條件。',
  '每有新队员加入就到工房选导力器开孔，依颜色准备七耀石碎片。逐人查四条线还有没有锁头；装满结晶回路不是条件。',
  '加入ごとに工房のスロット開封で必要属性のセピスを用意。全員の4ラインに鍵がないか確認。クオーツを埋める必要はない。',
  'At the workshop, select slot unlocking and collect the colors of sepith shown. Check all four lines for locks on each recruit. Filling slots with quartz is not required.'));
first(19, 'STOCK_TIME_ADD_1ST', text(
  '選一個有數件 4SPG 的自由時段，先把地圖上的委託全數解決。看到追加自由時間的通知後再推進主線。',
  '选一个有数件 4SPG 的自由时段，先把地图上的委托全部解决。看到追加自由时间的通知后再推进主线。',
  '自由行動中にその時点の4SPGを全て解決。ストックタイム追加の表示を確認してから本編へ進む。',
  'In a free-time period with 4SPGs, finish every available request on the map. Wait for the extra Free Time notification before advancing.'));
add([20,17,18], 'S_RANK', text(
  '序章後選一個完整章節或篇段，做完當期 4SPG，也要拿到問答及戰鬥額外 SP。抉擇前另存，可在結算低於 S 時重試。',
  '序章后选一个完整章节或篇段，做完当期 4SPG，也要拿到问答及战斗额外 SP。抉择前另存，可在结算低于 S 时重试。',
  '序章後の1区間に絞り、4SPGと選択肢・戦闘の追加SPを回収。分岐前に別セーブを作り、S未満ならやり直す。',
  'Pick one full segment after the prologue. Clear each 4SPG and secure optional dialogue and battle SP. Keep a pre-choice save to retry if the report falls short of S.'));
first(21, 'GIFT_COUNT', text(
  '在出差地與首都購買標有贈送對象的禮物，再從道具欄逐件送出。終章回首都補買；持有但沒送不計。',
  '在出差地与首都购买标有赠送对象的礼物，再从道具栏逐件送出。终章回首都补买；持有但没送不计。',
  '出張先と首都で対象者のあるギフトを買い、道具欄から実際に渡す。終章に首都で買い足せる。',
  'Buy recipient-specific gifts during trips and in Edith. Send each from the items menu; purchases alone do not count. Shop again in Edith in the finale.'));
second(18, 'GIFT_COUNT', text(
  '部分 Steam 英文條件寫 20；日版及英文 PSN 均為 30。保險做法是在最終迷宮前查挖掘品，實際送出 30 件普通禮物，排除寶石卡。',
  '部分 Steam 英文条件写 20；日版及英文 PSN 均为 30。保险做法是在最终迷宫前查挖掘品，实际送出 30 件普通礼物，排除宝石卡。',
  'Steamの一部英語表記は20回だが、日英PSNは30回。最終ダンジョン前に掘り出し物を確認し、ジェムカード以外を30回贈るのが安全。',
  'One Steam translation says 20; Japanese and English PSN lists say 30. To be safe, check bargains before the last dungeon and send 30 ordinary gifts, excluding Gem Cards.'));
third(19, 'GIFT_COUNT', text(
  '每到新店買下標有收禮人的物品，從道具欄送出。終幕找艾迪補買漏項，核對 45 次，不含寶石卡。',
  '每到新店买下标有收礼人的物品，从道具栏送出。终幕找艾迪补买漏项，核对 45 次，不含宝石卡。',
  '各地でギフトを買い道具欄から贈る。最終幕のエディで買い漏れを補い、ジェムカード以外で45回を確認。',
  'Buy recipient-specific items in each shop and send them from inventory. Check Eddy’s bargains in the finale; count 45 gifts without Gem Cards.'));
first(22, 'TOPIC_USE_COUNT', text(
  '接 4SPG 時留意新增的話題，向有對話提示的 NPC 主動出示。每次到新區域再查一次；只取得話題不算使用。',
  '接 4SPG 时留意新增的话题，向有对话提示的 NPC 主动出示。每次到新区域再查一次；只取得话题不算使用。',
  '4SPGで入手したトピックを会話中に対象NPCへ提示。新しい地区でも繰り返す。入手だけでは使用にならない。',
  'When a request gives you a Topic, use the conversation prompt to present it to the right NPC. Repeat in each new area; collecting a Topic is not using it.'));

second(19, 'BGM_CHANGE', text(
  '在庭城解析方塊或用點數換取同曲的三枚碎片。找馬爾鐸克支援修復碎片，再從更換 BGM 服務選曲套用。',
  '在庭城解析方块或用点数换取同曲的三枚碎片。找马尔铎克支援修复碎片，再从更换 BGM 服务选曲应用。',
  '庭城でキューブ解析かポイント交換により同曲の断片を3つ入手。マルドゥックサポートで断片を修復後、BGM変更サービスを使う。',
  'Decode Garten cubes or spend points for three fragments of one track. Restore it at Marduk Support, then apply it through the BGM change service.'));
second(20, 'ISLAND_ACTIVITY_COMP', text(
  '斷章白天先玩一次拖曳傘和一次兜風，再推進至夜晚調一杯雞尾酒。不要把白天次數全用在同一活動。',
  '断章白天先玩一次拖曳伞和一次兜风，再推进至夜晚调一杯鸡尾酒。不要把白天次数全用在同一活动。',
  '断章の昼はパラセーリングとドライブを各1回。両方済ませてから夜に進み、カクテル作りを遊ぶ。',
  'During the intermission, try both parasailing and driving before ending daytime. Make a cocktail at night for the third activity.'));
second(21, 'SCHOOL_ACTIVITY_COMP', text(
  '最終幕依序玩七耀之心、籃球、駭入和猜謎大賽各一次。比賽輸贏不影響，先把四種都玩完。',
  '最终幕依次玩七耀之心、篮球、黑客入侵和猜谜大赛各一次。比赛输赢不影响，先把四种都玩完。',
  '最終幕でセブンスハーツ・バスケ・ハッキング・クイズ王大会を各1回。勝敗は問わない。',
  'At the finale festival, play Seven Hearts, basketball, hacking and the quiz contest once each. You do not have to win.'));
second(22, 'STRONG_CRAFT', text(
  '選只有四招的角色，例如靜名。集中 120 顆對應的鍊成石，在庭城的戰技強化把四招都升滿；不足就用點數兌換。',
  '选只有四招的角色，例如静名。集中 120 颗对应的炼成石，在庭城的战技强化把四招都升满；不足就用点数兑换。',
  'シズナなど4技の人物を選ぶ。対応する練成石120個を集めて庭城のクラフト強化で全技を最大に。不足はポイントで交換。',
  'Choose a four-Craft user such as Shizuna. Pool 120 matching skill stones and max all four in Garten Craft Enhancement. Trade Marduk points for any shortage.'));
third(20, 'STRONG_CRAFT', text(
  '先領庭園通關與成就獎勵，在主選單「戰技強化」集中升滿一人全部招式。缺鍊成石就重打庭園頭目區，累積工房點數兌換。',
  '先领庭园通关与成就奖励，在主菜单“战技强化”集中升满一人全部招式。缺炼成石就重打庭园首领区，积累工房点数兑换。',
  '庭城と実績の報酬を回収し、メインメニューのクラフト強化で一人に集中。不足する練成石はボスエリア周回で得た工房ポイントで交換。',
  'Claim Garten and achievement rewards. Max every Craft on one character in the main menu. Repeat Garten boss areas for factory points to trade for missing stones.'));
first(23, 'STRONG_WEAPON_GET', text(
  '12 月 3 日帶齊 12 本電影手冊，到河畔區橋上換黑玉鋼。再到大聖堂或最終迷宮的回復裝置製作一件主武器零件。',
  '12 月 3 日带齐 12 本电影手册，到河畔区桥上换黑玉钢。再到大圣堂或最终迷宫的回复装置制作一件主武器零件。',
  '12月3日に映画パンフ12種をリバーサイドの橋で黒玉鋼と交換。大聖堂か最終ダンジョンの回復装置でメイン武器パーツを作る。',
  'On December 3, trade all twelve movie pamphlets on the Riverside bridge for Onyx Steel. Forge a main weapon part at the cathedral or a final dungeon recovery station.'));
second(23, 'STRONG_WEAPON_GET', text(
  '先保留第一塊黑玉鋼，在工房選一名角色製作主武器零件。若已用掉，通關後可在庭城用 10 個 U 物質＋再換一塊。',
  '先保留第一块黑玉钢，在工房选一名角色制作主武器零件。若已用掉，通关后可在庭城用 10 个 U 物质＋再换一块。',
  '黒玉鋼を1個残し、工房で一人分のメイン武器パーツを作成。足りなければクリア後の庭城でUマテリアル＋10個と交換。',
  'Reserve one Onyx Steel and forge a main weapon part at the workshop. If short, exchange ten U-Material+ in the postgame Garten.'));
second(24, 'STRONG_WEAPON_COMP', text(
  '按 15 名角色逐一製作，別重複。通關後到庭城第 11 層刷 U 物質＋，每 10 個換一塊黑玉鋼；不必替通關後新增的隊員製作。',
  '按 15 名角色逐一制作，别重复。通关后到庭城第 11 层刷 U 物质＋，每 10 个换一块黑玉钢；不必替通关后新增的队员制作。',
  '本編15人分を一人ずつ作成。クリア後に庭城11階でUマテリアル＋を集め、10個ごとに黒玉鋼と交換。追加キャラは不要。',
  'Forge one part per main roster member, 15 in all. Farm U-Material+ on postgame Garten floor 11 and trade ten per Onyx Steel. Postgame recruits do not count.'));
third(21, 'STRONG_WEAPON_GET', text(
  '先領成就報酬中的黑玉鋼，或用 10 個 U 物質＋兌換一塊。到工房選一名隊員製作主武器零件，別先拿去換結晶迴路。',
  '先领成就报酬中的黑玉钢，或用 10 个 U 物质＋兑换一块。到工房选一名队员制作主武器零件，别先拿去换结晶回路。',
  '実績報酬かUマテリアル＋10個の交換で黒玉鋼を確保。クオーツに使う前に工房で一人分のメイン武器パーツを作成。',
  'Claim Onyx Steel from achievements or exchange ten U-Material+. Forge a main weapon part at the workshop before spending the steel on quartz.'));
third(22, 'STRONG_WEAPON_COMP', text(
  '列出各路線合計 24 人，逐人核對已製作的主武器零件。終戰前以 10 個 U 物質＋換一塊黑玉鋼，補完缺少的角色。',
  '列出各路线合计 24 人，逐人核对已制作的主武器零件。终战前以 10 个 U 物质＋换一块黑玉钢，补完缺少的角色。',
  '各ルート計24人の作成済みメイン武器を照合。最終戦前にUマテリアル＋10個ごとに黒玉鋼と交換し、未作成分を補う。',
  'Check all 24 names across routes against crafted main weapon parts. Trade ten U-Material+ per Onyx Steel and finish every missing character before the last battle.'));
add([24,25,23], 'HOLLOW_LV_MAX', text(
  '固定把同一顆核心裝在常上場的隊員身上，連續戰鬥後查導力器中央的核心等級。角色升級不代表核心已到 MAX。',
  '固定把同一颗核心装在常上场的队员身上，连续战斗后查导力器中央的核心等级。角色升级不代表核心已到 MAX。',
  '常用メンバーに同じコアを装備し続けて連戦。キャラのレベルとは別にオーブメント中央のコアがMAXか確認。',
  'Keep one core equipped on a regular fighter through repeated battles. Check its own level in the center of the orbment, not the character level.'),
  ['https://www.famitsu.com/news/202109/30235418.html', guides[1], guides[2]]);
third(24, 'MEMENTO_ORB_COMP', text(
  '黑色庭園各領域找地圖藍色驚嘆號的寶箱。缺號時重進對應領域，收齊後到追憶台座把未播放的紀錄都看完。',
  '黑色庭园各领域找地图蓝色感叹号的宝箱。缺号时重进对应领域，收齐后到追忆台座把未播放的记录都看完。',
  '庭城の青い「！」の宝箱を回収。不足番号に対応する領域を再探索し、追憶の台座で未再生の記録を全て見る。',
  'Look for blue exclamation-mark chests in Grim Garten. Rerun the domain for each missing number and view every unread recording at the memory pedestal.'));
first(25, 'SPA_COMP', text(
  '第二章至終章每章都去首都三溫暖。薩爾巴德的浴場與龍來的溫泉要另行入場，不算劇情泡湯。龍來可在 11 月 14 日晚與卡特爾交談後再入浴。',
  '第二章至终章每章都去首都桑拿。萨尔巴德的浴场与龙来的温泉要另行入场，不算剧情泡汤。龙来可在 11 月 14 日晚与卡特尔交谈后再入浴。',
  '2章から終章まで毎章首都でサウナへ。サルバッドと龍來はイベント以外に自分で入浴。龍來は11月14日夜、カトルと話してから入る。',
  'Use the Edith sauna every chapter from Chapter 2 onward. Manually enter both Tharbad’s hamam and Longlai’s springs beyond story visits. In Longlai, talk to Quatre on November 14 at night first.'));
second(26, 'SPA_COMP', text(
  '首都在第Ⅰ、Ⅱ、Ⅲ部和最終幕各泡一次，再去梅瑟達姆及蘭波特，共六次。蘭波特要等 3 月 6 日白天，斷章溫泉不算。',
  '首都在第Ⅰ、Ⅱ、Ⅲ部和最终幕各泡一次，再去梅瑟达姆及兰波特，共六次。兰波特要等 3 月 6 日白天，断章温泉不算。',
  '首都はⅠ・Ⅱ・Ⅲ部と最終幕で各1回。メッセルダムとラングポートも含め計6回。ラングポートは3月6日昼。断章の温泉は対象外。',
  'Use the Edith sauna once in Acts I, II, III and the finale. Add Messeldam and Langport for six visits. Langport opens by day on March 6. The island spring does not count.'));
third(43, 'SPA_COMP', text(
  '第一部先去首都三溫暖；凱文①或②去薩爾巴德浴場，黎恩③去龍來溫泉。再回庭園的狹間聖域泡湯，四地各一次。',
  '第一部先去首都桑拿；凯文①或②去萨尔巴德浴场，黎恩③去龙来温泉。再回庭园的狭间圣域泡汤，四地各一次。',
  '第Ⅰ部に首都のサウナ、ケビン①か②でサルバッドのハマム、リィン③で龍來の温泉へ。狭間の聖域のテルマエも忘れずに。',
  'Visit Edith’s sauna in Act I, Tharbad’s hamam on Kevin 1 or 2 and Longlai’s springs on Rean 3. Finish with the Interstitial Sanctum baths.'));
first(26, 'CINEMA_COMP', text(
  '首都自由時間白天與夜晚都查電影。12 次機會要看完 12 部不同電影，先選即將下檔的，別重看；散場時買手冊。',
  '首都自由时间白天与夜晚都查电影。12 次机会要看完 12 部不同电影，先选即将下映的，别重看；散场时买手册。',
  '首都の昼夜の自由時間に映画館へ。12回で12作品必要なので上映終了間近を優先し、重複せず鑑賞。パンフも購入。',
  'Check the cinema during both day and night free time in Edith. Use all twelve chances for twelve different films. Prioritize expiring shows and buy each pamphlet.'));
second(27, 'CINEMA_COMP', text(
  '每次自由活動查泰雷爾地區與特里昂塔的場次。逐一勾掉九部不同電影，看過的片先跳過，別用手冊數代替觀影紀錄。',
  '每次自由活动查泰雷尔地区与特里昂塔的场次。逐一勾掉九部不同电影，看过的片先跳过，别用手册数代替观影记录。',
  '自由行動時にタイレル地区・トリオンタワーの上映を確認。未見を優先し、パンフとは別に鑑賞済み9作品を記録。',
  'Check both Tyrell District and Trion Tower during free time. Mark off nine distinct screenings; a purchased pamphlet alone is not a viewing.'));
third(25, 'CINEMA_COMP', text(
  '自由活動時優先看未看過的電影，另記已觀賞片名。第三部范恩④再查新片；在終幕補買手冊不能取代實際觀影。',
  '自由活动时优先看未看过的电影，另记已观赏片名。第三部范恩④再查新片；在终幕补买手册不能取代实际观影。',
  '自由行動で未見の映画を優先し鑑賞済みを記録。第Ⅲ部ヴァン④で新作も確認。パンフの購入と鑑賞は別。',
  'Prioritize unwatched films in free time. Check new releases again on Act III, Van 4. Track screenings separately from pamphlets bought in the finale.'));
third(26, 'SWEETS_COMP', text(
  '第二部凱文①完成甜點委託後，回店買新上架的甜點。各地限定品買齊後要吃掉，再進美食筆記逐項上傳。',
  '第二部凯文①完成甜点委托后，回店买新上架的甜点。各地限定品买齐后要吃掉，再进美食笔记逐项上传。',
  '第Ⅱ部ケビン①のスイーツ依頼後にカマル・クナーファを購入。各地の限定品を食べ、グルメノートから一つずつ投稿。',
  'Return to the shop for the new dessert after the sweets request on Act II, Kevin 1. Eat each regional special and upload it from the gourmet notebook.'));
third(27, 'BOOK_MAKER', text(
  '第一部②到夏爾登地區的博彩公司，選一個項目下注並確認。只要完成下注，不須猜中。',
  '第一部②到夏尔登地区的博彩公司，选一个项目下注并确认。只要完成下注，不须猜中。',
  '第Ⅰ部②でシャルダン地区のブックメーカーへ。任意の対象を選んで賭けを確定。的中は不要。',
  'During Act I, part 2, visit the sportsbook in the district with the bookmaker. Select any entry and confirm a wager. The result does not matter.'));
first(27, 'SIMULATOR_CLEAR', text(
  '模擬器開放後回事務所，調查辦公桌進入虛擬戰鬥模擬器 β 版，選第一個對手並打贏。',
  '模拟器开放后回事务所，调查办公桌进入虚拟战斗模拟器 β 版，选第一个对手并打赢。',
  '解禁後に事務所のデスクを調べ、仮想戦闘シミュレーターβ版から最初の相手を選んで勝つ。',
  'Once unlocked, inspect the office desk, launch the beta Virtual Combat Simulator and beat the first opponent.'), simulator);
first(28, 'SIMULATOR_COMP', text(
  '終章回到事務所的桌前，逐一擊敗 β 版六名對手。要在革命紀念祭特別業務結束前完成，先留一個存檔。',
  '终章回到事务所的桌前，逐一击败 β 版六名对手。要在革命纪念祭特别业务结束前完成，先留一个存档。',
  '終章に事務所のデスクでβ版の全6戦をクリア。「革命記念祭の特別業務」終了前に別セーブを残して完了する。',
  'In the finale, save at the office desk and beat all six beta opponents before finishing the special Revolution Festival assignment.'), simulator);
second(28, 'HACKING_CLEAR', text(
  '找到帶導力鎖的寶箱後先存檔，選擇駭入並完成小遊戲。確認寶箱打開、道具入手；普通寶箱不算。',
  '找到带导力锁的宝箱后先存档，选择入侵并完成小游戏。确认宝箱打开、道具入手；普通宝箱不算。',
  '導力ロックのある宝箱でセーブし、ハッキングを選んでミニゲームをクリア。開錠して中身を受け取る。通常の宝箱は対象外。',
  'Save beside an orbal-locked chest. Choose hacking, finish the minigame and collect its contents. Ordinary chests do not qualify.'), 'https://steamcommunity.com/sharedfiles/filedetails/?id=3749449911');
third(28, 'TRANCE_COUNT', text(
  '用范恩在原野戰累積至少三格增幅，等覺醒圖示亮起再使用。效果結束後重新累積，計啟動次數而非攻擊次數。',
  '用范恩在原野战累积至少三格增幅，等觉醒图标亮起再使用。效果结束后重新累积，计启动次数而非攻击次数。',
  'ヴァンでブーストを3以上ため、フィールドで覚醒アイコン点灯後に発動。終了後に再充填し、攻撃数ではなく発動回数を稼ぐ。',
  'Build at least three boost segments with Van, then activate Awakening on the field when the icon lights up. Recharge and repeat; count activations, not attacks.'), kaiField);

const secondManual = 'https://www.falcom.co.jp/kuro2/manual/';
const manuals = [daybreakCombat, secondManual, kaiField];
add([29,29,29], 'SCLM_COUNT', text(
  '指令戰移動到隊友身旁，讓兩人的圓圈重疊。普通攻擊觸發追擊，攻擊戰技或魔法觸發支援，兩者合計。',
  '指令战移动到队友身旁，让两人的圆圈重叠。普通攻击触发追击，攻击战技或魔法触发支援，两者合计。',
  'コマンド戦で味方と円を重ねる。通常攻撃でチェイン、攻撃クラフトやアーツでサポート。両方を合算。',
  'In command battle, overlap your circle with an ally’s. Basic attacks trigger Chain; offensive Crafts or Arts trigger Support. Both add to one total.'),
  [daybreakCombat, secondManual, 'https://www.falcom.co.jp/manual/kai/page/05/04.html']);
add([30,30,null], 'SBOOST_COUNT', text(
  '輪到角色行動時先消耗一格啟動 S 增幅，再攻擊或施放戰技。計算的是圖示亮起期間的行動次數，不是按鍵次數。',
  '轮到角色行动时先消耗一格启动 S 增幅，再攻击或施放战技。计算的是图标亮起期间的行动次数，不是按键次数。',
  '自分の手番でSブーストを1段階発動してから攻撃やクラフトを使う。ボタンの回数でなく効果中の行動が対象。',
  'Activate one stage of S-Boost before attacking or using a Craft. Count actions while the boost icon is active, not presses of the boost button.'), manuals);
third(30, 'BLTZ_COUNT', text(
  '注意行動順序的 BLTZ 獎勵。輪到持有該獎勵的角色時，普攻觸發追擊，或用戰技、魔法觸發支援。普通 SCLM 不會替代。',
  '注意行动顺序的 BLTZ 奖励。轮到持有该奖励的角色时，普攻触发追击，或用战技、魔法触发支援。普通 SCLM 不会替代。',
  'ATボーナス「ブリッツ」の手番で通常攻撃ならチェイン、クラフト・アーツならサポートを発動。通常のSCLMとは別集計。',
  'Look for the BLTZ bonus on the turn order. On that turn, use a normal attack for Chain or a Craft or Art for Support. Regular SCLM is separate.'), kaiSystem);
first(31, 'CHAIN_HIT_COUNT', text(
  '聚集四隻以上耐打的敵人，兩名施法者接力使用多段範圍魔法，趁連擊還在時追加攻擊，盯住畫面的 HIT 數。',
  '聚集四只以上耐打的敌人，两名施法者接力使用多段范围魔法，趁连击还在时追加攻击，盯住画面的 HIT 数。',
  '耐久力のある敵を4体以上集め、2人でエアリアルダストなど多段範囲アーツを連発。表示中のHIT数をつなげる。',
  'Group four or more durable enemies. Have two casters chain multi-hit area Arts such as Aerial Dust and add attacks before the HIT counter resets.'));
add([32,31,null], 'SCRAFT_COUNT', text(
  '先把 CP 存到 100 以上，連續啟動兩段 S 增幅至全力增幅，再選 S 戰技。輪流讓 CP 足夠的夥伴施放。',
  '先把 CP 存到 100 以上，连续启动两段 S 增幅至全力增幅，再选 S 战技。轮流让 CP 足够的伙伴施放。',
  'CP100以上をため、Sブーストを2段階発動してフルブーストからSクラフト。CPのある仲間を順に使う。',
  'Bank at least 100 CP. Activate two stages of S-Boost for Full Boost, then unleash an S-Craft. Rotate between characters with enough CP.'), manuals);
third(31, 'SCRAFT_COUNT', text(
  '本作不必照前作開兩段增幅。先存 100 CP，發動 S 增幅，選 S 戰技或用 S 爆發插隊。輪流消耗各人的 CP。',
  '本作不必照前作开两段增幅。先存 100 CP，发动 S 增幅，选 S 战技或用 S 爆发插队。轮流消耗各人的 CP。',
  '本作は2段階不要。CP100をためてSブーストし、Sクラフトを選ぶかSブレイクで割り込む。仲間を順に使う。',
  'Unlike the previous games, a single S-Boost suffices. Save 100 CP, activate S-Boost, then use an S-Craft or interrupt with S-Break. Rotate characters.'), 'https://www.falcom.co.jp/manual/kai/page/05/05.html');
third(32, 'ZOC_COUNT', text(
  '原野戰等 ZOC 可用後長按啟動，效果結束再蓄力。指令戰也可以使用，兩種模式共用這項計數，並非只計 ZOC 期間的攻擊。',
  '原野战等 ZOC 可用后长按启动，效果结束再蓄力。指令战也可以使用，两种模式共用这项计数，并非只计 ZOC 期间的攻击。',
  'フィールドで使用可能になったらZOCを長押しし、終了後に再充填。コマンド戦の発動も合算。効果中の攻撃数ではない。',
  'Hold the ZOC control once ready on the field, then recharge after it ends. Command battle uses count too. Track activations rather than attacks during ZOC.'), kaiField);
add([33,32,null], 'TAC_BONUS_COUNT', text(
  '同一戰先無傷閃避、蓄力打暈再先制。進指令戰用道具三次、延遲敵人讓我方連動七次，堆高連擊後同時擊倒四隻。仍不足就加側背特效與 SCLM。',
  '同一战先无伤闪避、蓄力打晕再先制。进指令战用道具三次、延迟敌人让我方连动七次，堆高连击后同时击倒四只。仍不足就加侧背特效与 SCLM。',
  '同じ戦闘で無傷・ジャスト回避・チャージ・先制を重ねる。道具3回と遅延で味方7連続行動を狙い、多段攻撃後に4体同時撃破。側背面特効とスクラムも加算。',
  'Stack bonuses in one fight: dodge without damage, charge, then preempt. Use three items and delay foes for seven allied turns. Chain hits and finish four at once. Add flank bonuses and SCLM if short.'));
third(33, 'TAC_BONUS_COUNT', text(
  '在庭園聚集七至八隻敵人。原野先閃避、快速魔法、ZOC 再先制；指令戰換人、用道具三次、發動 ZOC 和晶片指令，堆 50 HIT 並同時擊倒四隻。',
  '在庭园聚集七至八只敌人。原野先闪避、快速魔法、ZOC 再先制；指令战换人、用道具三次、发动 ZOC 和晶片指令，堆 50 HIT 并同时击倒四只。',
  '庭城で7～8体集め、回避・クイックアーツ・ZOCから先制。交代・道具3回・ZOC・シャードコマンドに50HITと4体同時撃破を重ねる。',
  'Group seven or eight Garten enemies. Dodge, use Quick Arts and ZOC, then preempt. Swap allies, use three items, ZOC and a Shard Command. Aim for 50 hits and four simultaneous kills.'));
add([34,33,34], 'ADVANTAGE_ATTACK_COUNT', text(
  '先在原野精準閃避，趁蓄力槽全滿打出蓄力攻擊。看到敵人暈眩才展開晶片，確認打出先制攻擊再換下一群。',
  '先在原野精准闪避，趁蓄力槽全满打出蓄力攻击。看到敌人眩晕才展开晶片，确认打出先制攻击再换下一群。',
  'フィールドでジャスト回避からチャージアタック。敵のスタンを見てシャード展開し、先制攻撃の発動を確認。',
  'Perfect-dodge on the field to charge up, then land a charged attack. Wait for Stun before deploying shards so you get the preemptive strike.'), manuals);
add([35,34,35], 'TOTAL_DAMAGE', text(
  '把多隻低等敵人聚在一起，強化一名攻擊手後，用範圍 S 戰技一次打中整群。看這一次行動的總傷害，不是跨場累加。',
  '把多只低等敌人聚在一起，强化一名攻击手后，用范围 S 战技一次打中整群。看这一次行动的总伤害，不是跨场累加。',
  '低レベルの敵を集め、一人を強化し範囲Sクラフトでまとめて攻撃。戦闘の累計ではなくその行動の合計ダメージを確認。',
  'Group lower-level enemies, buff one attacker and catch the whole pack with a single area S-Craft. Check the damage total for that action, not a running total across fights.'),
  [daybreakCombat, 'https://tsuibanamizuki-blog2.mynikki.jp/archives/16211274.html', 'https://yukiindoor.com/blog-entry-1985.html']);
add([36,35,36], 'FBATTLE_KILL_COUNT', text(
  '回低等區用原野普攻與蓄力攻擊直接擊倒敵人。暈眩後繼續在原野補刀，不要展開晶片轉入指令戰。',
  '回低等区用原野普攻与蓄力攻击直接击倒敌人。眩晕后继续在原野补刀，不要展开晶片转入指令战。',
  '低レベルの敵をフィールドの連撃やチャージで倒す。スタン後もシャード展開せず、そのまま止めを刺す。',
  'Return to weaker enemies and finish them with field combos or charged attacks. After Stunning a foe, keep attacking instead of switching to command battle.'), manuals);
add([null,36,37], 'QUICK_ARTS_KILL_COUNT', text(
  '原野戰先普攻削血，鎖定小群敵人後長按快速魔法收尾。確保 EP 足夠，等冷卻再用；只命中但沒擊倒不算。',
  '原野战先普攻削血，锁定小群敌人后长按快速魔法收尾。确保 EP 足够，等冷却再用；只命中但没击倒不算。',
  'フィールドで通常攻撃で削り、敵をまとめてクイックアーツ長押しで倒す。EPと再使用待ちに注意。命中だけでは不可。',
  'Weaken a small group on the field, then hold Quick Arts to finish them. Check EP and wait for the cooldown between casts. Hits without kills do not count.'), manuals);
add([null,37,38], 'EXCHAIN_COUNT', text(
  '先打暈敵人，切入指令戰。靠近夥伴形成 SCLM，開啟 S 增幅，看見 EX 連鎖提示後對暈眩目標使用普攻或戰技。',
  '先打晕敌人，切入指令战。靠近伙伴形成 SCLM，开启 S 增幅，看见 EX 连锁提示后对眩晕目标使用普攻或战技。',
  '敵をスタンさせてコマンド戦へ。味方とSCLMを組みSブーストを発動し、EXチェイン表示の敵を通常攻撃かクラフトで攻撃。',
  'Stun a foe and enter command battle. Move into SCLM range of an ally and activate S-Boost. Use a basic attack or Craft on the stunned target marked EX Chain.'),
  [null, secondCombat, 'https://www.falcom.co.jp/manual/kai/page/05/06.html']);
second(38, 'DUAL_ARTS_COUNT', text(
  '在驅動器或插件找出七種雙屬性魔法，逐一在指令戰中施放。記下成功發動的名稱，裝備但沒施放不算。',
  '在驱动器或插件找出七种双属性魔法，逐一在指令战中施放。记下成功发动的名称，装备但没施放不算。',
  'ドライバ内蔵かプラグインでデュアルアーツ7種を用意。装備だけでなくコマンド戦で一つずつ発動し名前を記録。',
  'Find all seven Dual Arts on drivers or plugins. Cast each in command battle and check off its name after it resolves. Equipping is not enough.'));
third(39, 'DUAL_ARTS_COUNT', text(
  '用寶箱、委託及成就取得插件，終幕再找艾迪補缺。到黑色庭園逐招施放 14 種雙屬性魔法，施放後才勾選。',
  '用宝箱、委托及成就取得插件，终幕再找艾迪补缺。到黑色庭园逐招施放 14 种双属性魔法，施放后才勾选。',
  '宝箱・依頼・実績からプラグインを集め、最終幕にエディで補う。庭城で14種のデュアルアーツを実際に発動し記録。',
  'Collect plugins from chests, requests and achievements. Check Eddy’s finale bargains for gaps. Cast all 14 Dual Arts in Grim Garten, marking them off as they resolve.'));
add([37,39,40], 'KILL_COUNT_1', text(
  '先在原野補滿原野擊倒數，遇到耐打的敵群改用指令戰範圍攻擊。兩種模式的擊倒數合併，每隻敵人計一次。',
  '先在原野补满原野击倒数，遇到耐打的敌群改用指令战范围攻击。两种模式的击倒数合并，每只敌人计一次。',
  'まずフィールド撃破を進め、硬い集団はコマンド戦の範囲攻撃で倒す。両モードの撃破数を合算。戦闘回数とは別。',
  'Start with field kills, then use command battle area attacks on tougher groups. Defeats in both modes combine; count enemies, not battles.'));
add([38,40,41], 'KILL_COUNT_2', text(
  '上一階段的 500 隻已算在內。選敵群密集的區域重跑，先制後用範圍魔法清場，在遊戲內成就核對累計。',
  '上一阶段的 500 只已算在内。选敌群密集的区域重跑，先制后用范围魔法清场，在游戏内成就核对累计。',
  '前段階の500体も含む。敵の多いエリアを周回し、先制後に範囲アーツで一掃。実績で累計を確認。',
  'The first 500 already count. Repeat a crowded area, preempt groups and finish with area Arts. Check the cumulative total in the achievements menu.'));
add([39,41,42], 'NIGHTMARE', text(
  '建議先備妥高階裝備與提升 SPD 的結晶迴路，繼承到新周目。從開局就選 Nightmare，全程不要降低難度，完成最終戰與結局。',
  '建议先备妥高阶装备与提升 SPD 的结晶回路，继承到新周目。从开局就选 Nightmare，全程不要降低难度，完成最终战与结局。',
  '上位装備とSPDを上げるクオーツを準備して周回に引き継ぐ。開始時からナイトメアを選び、難易度を下げずに最後までクリア。',
  'Prepare endgame gear and SPD quartz for New Game Plus. Choose Nightmare at the start and leave it unchanged through the final battle and ending.'));
second(42, 'FDUNGEON_BOSS_CLEAR', text(
  '在童話庭園逐層完成目標並打倒守關頭目，推到第 9 層後擊敗該層頭目。主線打完仍可讀取通關資料回庭園，不必打到第 16 層。',
  '在童话庭园逐层完成目标并打倒守关首领，推到第 9 层后击败该层首领。主线打完仍可读取通关资料回庭园，不必打到第 16 层。',
  '庭城の各階の目標とボス戦を進め、9階のボスを倒す。クリアデータから庭城に戻ってもよい。16階までは不要。',
  'Complete each Märchen Garten floor and beat the floor 9 boss. You can return with clear data after the story; floor 16 is not required.'), 'https://steamcommunity.com/sharedfiles/filedetails/?id=3749449911');
third(44, 'CHALLENGE_BTL_CLEAR', text(
  '進最終迷宮後繼續打到第七場挑戰解鎖。最終戰前另存，回黑色庭園競技場選「挑戰戰鬥⑦」獲勝。通關後沒有自由探索。',
  '进最终迷宫后继续打到第七场挑战解锁。最终战前另存，回黑色庭园竞技场选“挑战战斗⑦”获胜。通关后没有自由探索。',
  '最終ダンジョンでミラベルSC戦後に解禁。最終戦前に別セーブし、グリムアリーナのチャレンジバトル⑦に勝つ。クリア後は自由行動不可。',
  'Advance through the final dungeon until challenge 7 opens. Save before the last fight, return to Grim Arena and win Challenge Battle 7. There is no postgame free roam.'));
third(45, 'FDUNGEON_BOSS_CLEAR', text(
  '先攻略黑色庭園前八個領域。第九領域無法深入時先推進最終迷宮，最終戰前再回來打倒最深處頭目，別等通關。',
  '先攻略黑色庭园前八个领域。第九领域无法深入时先推进最终迷宫，最终战前再回来打倒最深处首领，别等通关。',
  '庭城の第八領域まで踏破。第九領域で先に進めなければ最終ダンジョンを進め、最終戦前に戻って最奥のボスを倒す。',
  'Clear the first eight domains. If the ninth is blocked, advance through the final dungeon, then return to defeat the deepest boss before finishing the story.'));

for (const [i, suffix] of ['A','B','C','D'].entries()) {
  first(40+i, 'SCENARIO_5' + suffix, text(
    '先把 LGC 三欄都升到至少 Lv.3，開放全部選項。第五章選合作對象前另存，選上列勢力並打完整章。讀回分支存檔可補其他合作獎盃。',
    '先把 LGC 三栏都升到至少 Lv.3，开放全部选项。第五章选合作对象前另存，选上述势力并打完整章。读回分支存档可补其他合作奖杯。',
    'LGC全属性をLv.3以上にして全選択肢を開放。5章の協力要請前に別セーブし、指定勢力で章末まで進む。再読込で他の勢力も回収。',
    'Bring all three alignments to Lv. 3 or above to unlock every option. Save before picking a partner in Chapter 5, choose the named faction and finish the entire chapter. Reload for other factions.'));
}
const story = text(
  '隨主線自動取得。依下方流程完成這段的紅色主線目標和收尾事件，直到章節切換。若兼收集，離區警告時先另存。',
  '随主线自动取得。依下方流程完成这段的红色主线目标和收尾事件，直到章节切换。若兼收集，离区警告时先另存。',
  'ストーリー進行で自動取得。チャートの赤い必須目標を終え、章の切り替わりまで進む。収集も狙うなら移動警告で別セーブ。',
  'Automatic with story progress. Follow the linked route’s required objectives through the closing scenes and chapter transition. Save at travel warnings if collecting items.');
const start = text(
  '開新遊戲，依指示走完開場教學並推進第一個主線目標。這是開始進行的紀錄，不必先完成整個序章。',
  '开新游戏，依指示走完开场教学并推进第一个主线目标。这是开始进行的记录，不必先完成整个序章。',
  'ニューゲームで冒頭の案内に従い、最初のメイン目標へ進む。序章クリアとは別の開始時の記録。',
  'Start a new game and follow the opening prompts toward the first main objective. This records starting the adventure, not clearing the entire prologue.');
const ending = text(
  '最後一次出發前另存，把限時收集做完，再打贏最終戰並看完結尾。保留通關資料供下一輪繼承。',
  '最后一次出发前另存，把限时收集做完，再打赢最终战并看完结尾。保留通关资料供下一轮继承。',
  '最後の出発前に別セーブを作り、時限要素を回収。最終戦とエンディングを終え、次周用のクリアデータを残す。',
  'Keep a separate save before departing and finish missables. Win the final battle, continue through the ending and keep the clear data for New Game Plus.');
const storyChapters = [
  // [PSN start, Steam suffixes, chapter reference or null for the general guide]
  [44, ['BEGIN','0','1','2','3','4','4I','5','6'], ['pro','pro','ch1','ch2','ch3','ch4','inter','ch5','finale']],
  [43, ['BEGIN','0','1','2','3','4','5','6','7','8'], [null,null,'over','a1-a','a1-b','a2-a','a2-b','fragment','a3-a','finale']],
  [46, ['0','1','2','3','4','5','6'], ['pro','pro','a1-1','inter','rean1','van4','finale']],
];
storyChapters.forEach(([offset, suffixes, refs], game) => {
  const chapters = completionRoutes[games[game]].chapters;
  suffixes.forEach((suffix, i) => {
    const chapter = chapters.find(([key]) => key === refs[i]);
    const source = chapter ? chapter[2][1] : 'https://steamcommunity.com/sharedfiles/filedetails/?id=3749449911';
    const tip = i === 0 ? start : i === suffixes.length - 1 ? ending : story;
    [first, second, third][game](offset+i, 'SCENARIO_' + suffix, tip, source);
  });
});

export function calvardTip(gameId, id) {
  const game = games.indexOf(gameId);
  if (game === -1) return;
  const psn = /^psn-(\d+)-(\d+)$/.exec(id);
  if (psn) {
    if (!editions[game].includes(Number(psn[1]))) return;
    return entries[game].get(Number(psn[2]));
  }
  if (gameId === 'horizon' && /^TROPHY_\d{3}$/.test(id)) {
    return entries[game].get(Number(id.slice(-3)));
  }
  return entries[game].get(id);
}
