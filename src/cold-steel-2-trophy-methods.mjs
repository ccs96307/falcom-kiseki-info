import { text } from './lore-sources.mjs';

const guide = 'https://steamcommunity.com/sharedfiles/filedetails/?id=2332329425';
const kai = 'https://trocon-syugi.com/sen2-kai/';
const route = 'https://gu4n.github.io/cs2/';
const books = 'https://game-kouryaku.info/sen-no-kiseki2/syomotu.html';
const psn = 'https://psray.net/trophies/5082';
const entries = new Map();
function add(ids, source, copy, category) {
  const tip = text(...copy);
  for (const id of ids) entries.set(id, { source, tip, category });
}

// PSN IDs and the two CLE Steam batches follow the English Steam sequence.
const steamIds = [
  'PLATINUM MAX_APRANK DECORATION COMP_QUEST COMP_BATTLENOTE COMP_COOKINGNOTE COMP_FISHINGNOTE COMP_CHARANOTE COMP_BOOKNOTE GETALL_TREASURE',
  'GETALL_MQUARTZ CLEAR_NIHGTMARE CLEAR_HARD HIGH_MIRA MAX_MQUARTZ STRONGEST_WEAPON BATTLECOUNT_A BATTLECOUNT_C FASTATTACK SBREAK',
  'DRIVECANCELL TBONUS MASSIVE_BASTER MASTER_LINK MASTER_CHASE MASTER_RUSH MASTER_BURST MASTER_OVERRISE BASTER_ICEDEVIL BLACKBOOK REPORT_SRANK',
  'KIZUNA_ALISA KIZUNA_ELIOT KIZUNA_LAURA KIZUNA_MACHIAS KIZUNA_EMMA KIZUNA_JUSIS KIZUNA_FIE KIZUNA_GAIUS KIZUNA_MILLIUM KIZUNA_SARA KIZUNA_TOWA KIZUNA_ALFIN',
  'SCENARIO_START SCENARIO_00 SCENARIO_01 SCENARIO_INTER SCENARIO_02 SCENARIO_LAST SCENARIO_EXTRA SCENARIO_AFTER',
].join(' ').split(' ');

add([0], guide, [
  '解鎖同版其餘 50 項。留通關檔開二周目，優先把五冊《黑色史書》與冰靈窟排進路線，也在終章約定前另外存檔。',
  '解锁同版其余 50 项。留通关档开二周目，优先把五册《黑色史书》和冰灵窟排进路线，并在终章约定前单独存档。',
  '同じ版の残り50件を解除。クリアデータで2周目を始め、黒の史書5冊と氷霊窟を回収し、終章の約束前に別枠保存。',
  'Unlock the other 50 entries in your version. Keep clear data for NG+, route all five Black Records and Glacia Shrine, and make a separate save before the finale appointments.',
]);
add([1], kai, [
  '單周目累積 315 AP。遊戲含後日譚最多 329 AP。按各段核對隱藏委託、學生合流和限回合的戰鬥加分，再到終端回報。',
  '单周目累计 315 AP。游戏含后日谈最多 329 AP。按各段核对隐藏委托、学生会合和限回合战斗加分，再到终端汇报。',
  '1周で315AP。後日譚を含め最大329AP。隠し依頼、生徒の合流、ターン制限の追加APをパートごとに確認し端末で報告。',
  'Reach 315 AP in one run out of 329 available through the epilogue. Check hidden quests, student recruitment and turn-limited combat bonuses, then report at a terminal.',
], 'chapters');
add([2], kai, [
  '終章進卡雷爾離宮前，找艾爾芬領齊三枚凰翼章。逐步完成支線、填約半數人物筆記並討伐五頭幻獸。集齊後推進離宮劇情，向尤根特皇帝領大勳章。',
  '终章进卡雷尔离宫前，找艾尔芬领齐三枚凰翼章。完成支线、填约半数人物笔记并讨伐五头幻兽。集齐后推进离宫剧情，向尤根特皇帝领大勋章。',
  '終章のカレル離宮突入前にアルフィンから凰翼章3種を受領。サブクエスト、人物ノート約半数、幻獣5体の討伐を進め、離宮のイベントで大綬章を受け取る。',
  'Claim all three Phoenix medals from Alfin before entering Karel Imperial Villa. Complete side quests, fill about half the character notes and defeat five cryptids, then advance through the villa for the emperor’s award.',
], 'chapters');
add([3], route, [
  '依日期勾完 39 件委託，離地前回報。特別留意 12 月 9 日巴利亞哈特的聖女像調查、12 月 23 日失蹤定期飛船，以及 12 月 27 日的羅恩格林城調查。',
  '按日期勾完 39 件委托，离开前汇报。特别留意 12 月 9 日巴利亚哈特的圣女像调查、12 月 23 日失踪定期飞船和 12 月 27 日的罗恩格林城调查。',
  '日付別に全39件を消し込み、移動前に報告。12月9日の聖女像、23日の定期飛行船、27日のローエングリン城などを優先。',
  'Check off all 39 quests by date and report before leaving. Watch for St. Veronica’s Tears on December 9, Gone Air on December 23, and the Lohengrin Castle request on December 27.',
], 'chapters');
add([4], 'https://game-kouryaku.info/sen-no-kiseki2/sentou.html', [
  '用探測器或解析戰技填滿正文戰鬥筆記。第一部要掃描傑諾放出的陷阱，終章第二次 End of Vermillion 戰要等罕見召喚物出現再解析。EX 欄位可略過。',
  '用探测器或解析战技填满正文战斗笔记。第一部要扫描杰诺放出的陷阱，终章第二次 End of Vermillion 战要等罕见召唤物 Vermilion Maze。EX 栏目可跳过。',
  'バトルスコープや解析クラフトで本編の敵を登録。第I部でゼノの罠、終章のEOV第2戦で召喚されるヴァームメイズを解析。EX欄は対象外。',
  'Scan main-list enemies with Battle Scopes or an analysis Craft. Scan Xeno’s traps in Act 1 and scan Crow’s NT-I and the rare summon in the second End of Vermillion fight. The EX sections are outside the requirement.',
], 'chapters');
add([5], route, [
  '沿途與餐飲 NPC 交談，買到食譜書後在道具欄使用。12 月 30 日向托利斯塔的洛特拿番茄火鍋，進卡雷爾離宮前可收齊 22 道。',
  '沿途与餐饮角色交谈，买到食谱书后在道具栏使用。12 月 30 日找托利斯塔的洛特拿番茄火锅，进卡雷尔离宫前可收齐 22 道。',
  '飲食店の人物と話し、料理本はアイテム欄で使用。12月30日にトリスタのロッテからトマト鍋、カレル離宮前に全22種を確認。',
  'Speak to food vendors and use recipe books from the inventory. Get Tomato Hotpot from Lotte in Trista on December 30. Verify all 22 before entering the imperial villa.',
], 'chapters');
add([6], kai, [
  '各新釣點至少釣一回，先記滿 23 種。終章到悠米爾溪谷道 1 和安娜貝爾對話，釣起最後的 Arc Tyrant。完成後找已合流的肯尼斯領 Orochi。',
  '每个新钓点至少钓一次，先记满 23 种。终章到悠米尔溪谷道 1 找安娜贝尔，钓起最后的 Arc Tyrant。完成后找已会合的肯尼斯领 Orochi。',
  '新しい釣り場で最低1匹ずつ釣って23種を揃える。終章のユミル渓谷道1でアナベルと会話しアークタイラントを釣る。合流済みのケネスからヲロチも受け取れる。',
  'Fish each new spot until 23 species are recorded. In the finale, see Annabelle on Ymir Canyon Path 1 and catch the Arc Tyrant. Recruit Kenneth and collect Orochi from him afterward.',
], 'chapters');
add([7], guide, [
  '優先選有新增人物筆記的羈絆活動，按日期補各地對話。12 月 23 日找艾蜜莉時再談一次，後日譚也要補學院生筆記。二周目可繼承筆記補缺。',
  '优先选能新增人物笔记的羁绊活动，按日期补各地对话。12 月 23 日找艾蜜莉时再谈一次，后日谈也要补学院生笔记。二周目可继承笔记补缺。',
  '人物ノートを得る絆イベントを優先し、日付別に会話を回収。12月23日のエミリーには二度話し、後日譚の生徒ノートまで確認。周回でノートを引き継げる。',
  'Prioritize bonding events that add character notes, then follow the dated conversation checklist. Speak to Emily twice on December 23 and finish the student notes in the epilogue. Carry the notebook into NG+ for cleanup.',
], 'chapters');
add([8], books, [
  '收齊《帝國時報》、《賭博師傑克》文庫版與《賭博師傑克 II》。12 月 30 日晚上找學院圖書館的卡洛拿最後一卷，後日譚再買《帝國時報》第 7 期。二周目的《黑色史書》有獨立成就。',
  '收齐《帝国时报》《赌博师杰克》文库版和《赌博师杰克 II》。12 月 30 日晚上找学院图书馆的卡洛拿最后一卷，后日谈再买《帝国时报》第 7 期。二周目的《黑色史书》有独立成就。',
  '帝国時報、賭博師ジャック文庫版、賭博師ジャックIIを揃える。12月30日夜に図書館のカルロから最終巻、後日譚で時報7号。黒の史書は別実績。',
  'Complete Imperial Chronicle, the paperback Gambler Jack set and Gambler Jack II. See librarian Carol on December 30 at night for the final volume and buy Imperial Chronicle #7 in the epilogue. Black Records have a separate achievement.',
], 'chapters');
add([9], guide, [
  '同周目按地圖從序章開到終章，全寶箱門檻計普通寶箱，試煉箱可另外處理。間章旗艦與終章煌魔城離場前先逐區核對，箱內道具要實際取走。',
  '同周目按地图从序章开到终章，全宝箱门槛计算普通宝箱，试炼箱可另外处理。间章旗舰和终章煌魔城离开前先逐区核对，实际取走箱内道具。',
  '序章から終章まで1周で回収し、実績対象は通常の宝箱。幕間の旗艦と終章の煌魔城は離脱前に各区画を確認し、中身を受け取る。',
  'Sweep from the prologue through the finale in one run, for the regular chest requirement. Trial chests are tracked separately. Check each Pantagruel and Infernal Castle area before leaving and take the items out of the chests.',
], 'chapters');
add([10], kai, [
  '在進卡雷爾離宮前收齊 31 種。向艾爾芬換 Vermillion、全員合流後找托娃拿 Emblem、全食譜交給菲莉絲核對 Genesis，再做完三項 Lv. 5 訓練。',
  '进卡雷尔离宫前收齐 31 种。找艾尔芬换 Vermillion、全员会合后找托娃拿 Emblem、全食谱交给菲莉丝核对 Genesis，再做完三项 Lv. 5 训练。',
  'カレル離宮前に31種。凰翼章3種でアルフィンからバーミリオン、全生徒合流でトワからエンブレム、全レシピでフェリスからジェネシス。訓練3種はLv.5まで。',
  'Collect all 31 before entering Karel Imperial Villa. Get Vermillion from Alfin, Emblem from Towa after recruiting all students, Genesis from Ferris after learning every recipe, and complete all three level 5 training courses.',
], 'chapters');
add([11, 12], guide, [
  '從通關檔開二周目，選惡夢並繼承裝備與迴路，打完後日譚再存通關檔。惡夢可同時滿足困難成就。',
  '从通关档开二周目，选噩梦并继承装备和回路，打完后日谈再存通关档。噩梦可同时满足困难成就。',
  'クリアデータをロードしてナイトメアを選び、装備・クオーツを引き継ぐ。後日譚の最後まで進むとハード条件も同時に満たす。',
  'Load clear data into Nightmare NG+ and carry over gear and quartz. Finish through the epilogue for both the Nightmare and Hard requirements.',
]);
add([13], guide, [
  '在商店前另存，變賣多餘晶片、裝備和道具，讓持有米拉超過 100 萬。平台解鎖後可回讀保留物資。',
  '在商店前单独存档，变卖多余晶片、装备和道具，让持有米拉超过 100 万。平台解锁后可读档保留物资。',
  '店前で別枠保存し、余ったセピスや装備を売って所持金を100万ミラ超にする。解除後は元のデータに戻せる。',
  'Back up your save at a shop and sell spare sepith, gear and items until your current balance exceeds one million mira. Reload to keep your supplies after the platform unlock.',
]);
add([14], kai, [
  '固定讓一位常用隊員裝同一顆核心迴路，參加後段高經驗值戰鬥，確認該迴路升到 Lv. 5。',
  '让一名常用队员固定装备同一颗核心回路，参加后期高经验值战斗，确认回路升到 Lv. 5。',
  '主力キャラに同じMクオーツを装備し続け、終盤の戦闘で経験値をためてLv.5まで上げる。',
  'Keep one master quartz on a regular fighter. Earn EXP in late-game battles until that quartz reaches level 5.',
]);
add([15], kai, [
  '終章討伐四隻通緝魔獸可湊四片塞姆利亞石碎片。帶回工房合成完整材料，再製作任一角色最強武器。',
  '终章讨伐四只通缉魔兽可凑四片塞姆利亚石碎片。带回工房合成完整材料，再制作任意角色的最强武器。',
  '終章の手配魔獣4体でゼムリアストーンの欠片を4個集め、工房で交換して一人分の最強武器を作る。',
  'Collect four Zemurian Ore shards from the four finale bounties, exchange them for a full ore, then forge one character’s ultimate weapon at a workshop.',
], 'chapters');
add([16, 17, 18], kai, [
  '每區先從敵人背後以場上攻擊取得優勢，再進戰鬥打贏。同一路段出入可補計數。高等級回舊區時留意場上直接擊倒會跳過戰鬥。',
  '每区先从敌人背后以场上攻击取得优势，再进战斗打赢。往返同一路段可补计数。高等级回旧区时留意场上直接击倒会跳过战斗。',
  '背後からフィールドアタックして優勢で戦闘に入り勝利。マップを出入りして回数を稼ぐ。レベル差が大きい場合は直接撃破を避ける。',
  'Start from behind with a field attack and win the resulting encounter. Re-enter the area to respawn targets. Avoid direct field kills when returning at a high level.',
]);
add([19], guide, [
  '讓有廣範圍 S 戰技的成員先存 CP。進優勢戰時用 S-Break 一掃弱敵，再透過戰鬥補 CP，累積 100 次。',
  '让有大范围 S 战技的成员先攒 CP。进优势战时用 S-Break 清掉弱敌，再通过战斗补 CP，累计 100 次。',
  '広範囲Sクラフトを持つキャラにCPをため、優勢戦闘でSブレイクを使って雑魚を一掃。補充して100回まで繰り返す。',
  'Build CP on a character with a wide S-Craft. Use an S-Break to finish weak enemy groups in advantage battles and refill CP for the next one.',
]);
add([20], kai, [
  '在卡雷賈斯四樓射擊訓練，用亞莉莎、馬奇亞斯或菲的解驅動戰技打斷戰術殼 TYPE-A。留一個回復角色，打斷到 100 次。',
  '在卡雷贾斯四楼射击训练，用亚莉莎、马奇亚斯或菲的解除驱动战技打断战术壳 TYPE-A。留一个回复角色，打断到 100 次。',
  'カレイジャス4階の射撃訓練で戦術殻TYPE-Aのアーツをアリサ・マキアス・フィーで駆動解除。回復役も入れて100回。',
  'In the Courageous 4F shooting training, use Alisa, Machias or Fie to interrupt the Tactical Shell Type A. Bring a healer and repeat for 100 interrupts.',
]);
add([21], kai, [
  '第一部第三段聖女像隱藏委託的 Abyss Drome 戰先存檔。用小怪累積打斷、連結追擊等戰術加分，單場倍率達 ×3.0 後收尾。',
  '第一部第三段圣女像隐藏委托的 Abyss Drome 战先存档。用小怪累计打断、连结追击等战术加分，单场倍率达 ×3.0 后结束战斗。',
  '第I部③の聖女像調査、アビスドローメ戦前に保存。取り巻きの駆動解除や追撃などを重ねて×3.0以上で勝つ。',
  'Save before Abyss Drome in the hidden Act 1 quest St. Veronica’s Tears. Stack combat bonuses such as interrupts and link follow-ups, then win with at least ×3.0.',
], 'chapters');
add([22], kai, [
  '找一個同時出現八隻敵人的魔獸寶箱，入戰前留 200 CP。等八隻都進範圍，或先把高血量的敵人打弱，再用一次廣範圍 S-Break 收掉。',
  '找一个同时出现八只敌人的魔兽宝箱，入战前攒 200 CP。等八只都进范围，或先削弱生命较高的敌人，再用一次大范围 S-Break 收掉。',
  '8体出る魔獣宝箱の前で200CPを準備。全員が射程内に集まるのを待ち、必要ならHPを調整して広範囲Sブレイクで一度に倒す。',
  'Save 200 CP for a monster chest with eight enemies. Let them group up or weaken tougher targets, then defeat all eight with a single wide S-Break.',
]);
add([23], route, [
  '固定黎恩和一名常用隊員一起戰鬥，配合當事人的羈絆活動累積連結經驗。查看戰術連結，確認達 Lv. 7（7,500 點）。',
  '让黎恩和一名常用队员固定一起战斗，配合当事人的羁绊活动累计连结经验。查看战术连结，确认达到 Lv. 7（7,500 点）。',
  'リィンと相手を固定して戦闘と絆行動でリンク経験値を稼ぎ、戦術リンク画面でLv.7（7500pt）を確認。',
  'Keep Rean paired with a regular fighter and attend their bonding events. Check the pair in Tactical Links for level 7 at 7,500 EXP.',
]);
add([24, 25, 26], kai, [
  '按敵人弱點打出崩解，頻繁選追擊累積勇氣點。刷 Rush 時到 3 點就用，刷 Burst 時留到 5 點。從首輪普通戰一路累積。',
  '按敌人弱点打出失衡，频繁选追击累计勇气点。刷 Rush 时到 3 点就用，刷 Burst 时留到 5 点。从首轮普通战一路累计。',
  '弱点の攻撃属性で崩し、追撃でBPをためる。ラッシュは3BP、バーストは5BPで使う。1周目の雑魚戦から回数を稼ぐ。',
  'Exploit weapon weaknesses to unbalance foes and build Brave Points with follow-ups. Spend 3 BP on Rush or 5 BP on Burst. Build the separate counters during regular first-run battles.',
]);
add([27], psn, [
  '和能發動增幅強化的搭檔連結，量表亮起時在戰鬥中發動，累積 100 次。優先在完整戰鬥中早點用，避免高等級周目秒殺敵人來不及發動。',
  '和能发动增幅强化的搭档连结，量表亮起时在战斗中发动，累计 100 次。优先在完整战斗中尽早使用，避免高等级周目秒杀敌人来不及发动。',
  'オーバーライズ可能なペアをリンクし、ゲージがたまった戦闘で発動して100回。レベル差で即終了する戦闘より、余裕のある戦闘で早めに使う。',
  'Link a pair that can Overdrive and activate it in battle whenever the gauge fills. Aim for 100 activations and use it before the enemies are defeated.',
]);
add([28], kai, [
  '二周目終章回悠米爾舒華澤宅與黎恩父母交談，再走悠米爾溪谷道 1 進冰靈窟。打倒深處的 Isra-Zamiel。進洞前先留檔，可和惡夢通關分開規劃。',
  '二周目终章回悠米尔舒华泽宅找黎恩父母，再走悠米尔溪谷道 1 进冰灵窟。打倒深处的 Isra-Zamiel。进洞前先存档，可与噩梦通关分开规划。',
  '周回終章にユミルのシュバルツァー邸で夫妻と話し、ユミル渓谷道1から氷霊窟へ。別枠に保存して最奥のイスラ＝ザミエルを倒す。',
  'In the NG+ finale, talk to Rean’s parents at the Schwarzer mansion and enter Glacia Shrine from Ymir Canyon Path 1. Save before going in and defeat Isra-Zamiel at the end.',
], 'chapters');
add([29], books, [
  '用二周目通關路線依日期收第 2、3、1、4、5 冊。收齊後、進卡雷爾離宮前交給卡雷賈斯二樓資料室的托馬斯。後日譚 3 月 12 日傍晚向他領解讀報告、當晚在宿舍用道具欄閱讀，3 月 13 日夢幻迴廊出現後上本校舍屋頂見他。',
  '在二周目按日期收第 2、3、1、4、5 册。收齐后、进卡雷尔离宫前交给卡雷贾斯二楼资料室的托马斯。后日谈 3 月 12 日傍晚领解读报告、当晚在宿舍从道具栏阅读，3 月 13 日梦幻回廊出现后上本校舍屋顶见他。',
  '周回で黒の史書を2・3・1・4・5の順に回収。カレル離宮突入前にカレイジャス2階資料室のトマスへ渡す。後日譚3月12日夕方に解読レポートを受け取り、夜に寮でアイテムとして使用。13日に夢幻回廊が出現したら本校舎屋上で会う。',
  'In NG+, collect volumes 2, 3, 1, 4 and 5 in that order. Deliver them to Thomas on Courageous 2F before entering Karel Imperial Villa. Get the Decoding Report on March 12 and read it from your inventory that evening. Meet Thomas on the main building roof after Reverie Corridor opens on March 13.',
], 'chapters');
add([30], kai, [
  '挑任一段把 AP 拿滿再回報。若前段錯過，終章可補：做完四件支線和一件隱藏委託，核對結算評價 S。',
  '挑任一段把 AP 拿满再汇报。如果前段错过，终章可补：做完四个支线和一个隐藏委托，核对结算评价 S。',
  'いずれかのパートでAPを満点にして報告。逃したら終章の通常依頼4件と隠し依頼1件を済ませ、評価Sを確認。',
  'Earn full AP in one story segment and report. If you missed earlier opportunities, do the four regular requests and the hidden request in the finale and check for an S rating.',
], 'chapters');
add([31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42], guide, [
  '先給目標角色安排羈絆活動。第二部第四段巴利亞哈特的事件、解放托利斯塔前的 Blade II 或騎神搭檔至少選中一項，並把連結升到 Lv. 6（托娃、艾爾芬 Lv. 5）。12 月 30 日解放後看到約定標記就另存，約好再進第三學生宿舍。',
  '先给目标角色安排羁绊活动。第二部第四段巴利亚哈特的事件、解放托利斯塔前的 Blade II 或骑神搭档至少选中一项，并把连结升到 Lv. 6（托娃、艾尔芬 Lv. 5）。12 月 30 日解放后看到约定标记就单独存档，约好再进第三学生宿舍。',
  '対象の絆を上げ、第II部④のバリアハートの絆、解放戦前のブレード、騎神戦パートナーのいずれかを選ぶ。目安はリンクLv.6（トワとアルフィンはLv.5）。12月30日解放後、約束マークが出たら別枠保存し、約束して第3学生寮へ入る。',
  'Aim for Link Lv. 6 (Lv. 5 for Towa and Alfin) and choose the target for at least one qualifying option: the Act 2 Part 4 Bareahard event, Blade II or the liberation partner. After liberation on December 30, save before making the marked appointment, then enter Dormitory 3.',
], 'chapters');
add([43, 44, 45, 46, 47, 48, 49, 50], guide, [
  '推進至條件列出的劇情節點。離開當段前按章節攻略清掉限時委託、寶箱與敵人解析。通關類獎盃跑完後日譚再確認。',
  '推进到条件列出的剧情节点。离开当前阶段前按章节攻略清掉限时委托、宝箱和敌人解析。通关类奖杯打完后日谈再确认。',
  '条件にある本編の到達点まで進める。場面を切り替える前に時限依頼、宝箱、敵解析を確認。クリア実績は後日譚の最後まで。',
  'Reach the story milestone named in the requirement. Check dated requests, chests and enemy scans before leaving the segment. Continue through the epilogue for full-clear trophies.',
], 'chapters');

export function coldSteel2TrophyMethod(key) {
  const psnKey = /^psn-(?:2690|5082)-(\d+)$/.exec(key);
  if (psnKey) return entries.get(Number(psnKey[1]));
  const cle = /^NEW_ACHIEVEMENT_([12])_(\d+)$/.exec(key);
  if (cle) return entries.get((Number(cle[1]) - 1) * 32 + Number(cle[2]));
  return key.startsWith('TROPHY2_') ? entries.get(steamIds.indexOf(key.slice(8))) : undefined;
}
