import { readFileSync } from 'node:fs';
import { text } from './lore-sources.mjs';

// 1st Chapter only. The two Steam apps share these keys in the same order
// as the two PS5 trophy lists. Neither the original FC nor Evolution does.
const lists = JSON.parse(readFileSync(new URL('./steam-achievement-lists.json', import.meta.url)));
const steam = new Map(lists['sky-1st'][1].map(([key], n) => [key, n]));
const manual = page => 'https://www.falcom.co.jp/manual/sora/page/' + page + '.html';
const route = part => 'https://privespa.org/sora1st/story/' + part + '.html';
const guide = 'https://trocon-syugi.com/sora-the1st/';
const rewards = 'https://hyperwiki.jp/sky1st/reward/';
const intro = 'https://kamigame.jp/soranokiseki1st/page/387921287982383189.html';
const quick = manual('05/01');
const brave = manual('06/04');
const entries = new Map();
function add(n, source, ...copy) {
  if (entries.has(n)) throw new Error('Duplicate 1st Chapter trophy: ' + n);
  entries.set(n, { tip: text(...copy), source });
}

add(0, guide,
  '先解限時委託、書籍與寶箱。用通關檔開第二輪，設定敵人等級 +50 挑戰周目限定項目。若難度太高，另開一輪解 NIGHTMARE。',
  '先完成限时委托、书籍和宝箱。用通关存档开启二周目，设置敌人等级 +50 挑战周目限定项目。若难度太高，另开一轮完成 NIGHTMARE。',
  '初周は時限依頼・本・宝箱を優先。クリアデータから敵Lv＋50で周回限定の項目を狙う。難しければナイトメアは別の周に分けよう。',
  'Prioritize timed quests, books and chests. Use clear data to start NG+ with enemy levels +50 for the second-run objective. Save Nightmare for another run if needed.');
add(1, intro,
  '在洛連特協會看公告板接實地研修。走到地下水路深處，打完戰鬥、調查寶箱，再回協會向櫃檯回報。',
  '在洛连特协会看公告板接实地研修。走到地下水路深处，打完战斗、调查宝箱，再回协会向柜台汇报。',
  'ロレント支部の掲示板で実地研修を受注。地下水路の奥で戦闘後、宝箱を調べて支部のアイナに報告する。',
  'Accept the training quest on the Rolent guild board. Fight through the sewers, inspect the chest at the far end and return to the guild desk to report.');
add(2, rewards,
  '逐頁檢查 REWARD 的手冊、活動、導力器與戰鬥。平台成就跳出後仍要補遊戲內高階目標，例如追擊 300 次、連鎖 200 次。',
  '逐页检查 REWARD 的手册、活动、导力器和战斗。平台成就解锁后仍要补游戏内高阶目标，例如追击 300 次、连锁 200 次。',
  'リワードの手帳・活動・オーブメント・戦闘を順に確認。トロフィー取得後も追撃300回、チェイン200回など上位目標を埋める。',
  'Check Handbook, Activities, Orbments and Combat in REWARD. Keep going past the platform unlocks: the in-game list goes up to 300 Follow-Ups and 200 Chains.');
add(3, guide,
  '以 350 BP 為目標。推進主線前先清支線，對話選項前另存，回報時比對追加 BP；分數落後就讀檔改選。',
  '目标是 350 BP。推进主线前先清支线，对话选项前另存，汇报时核对额外 BP；分数落后就读档改选。',
  '目標は350BP。各地でサブ依頼を消化し、選択肢の前に別枠セーブ。報告時に加算BPを確認し、不足分は選択肢をやり直す。',
  'Aim for 350 BP. Clear side quests before each story advance. Save before dialogue choices and check bonus BP on reporting so you can retry missed points.');
add(4, manual('03/03'),
  '每次主線更新都回協會看公告板，先做期限短的委託。離開地區前逐一回報，別把完成任務當成已交差。',
  '每次主线更新都回协会看公告板，先做期限短的委托。离开地区前逐一汇报，别把完成任务当成已交差。',
  '本編が進むたびに支部の掲示板を確認し、期限「短」から片づける。達成しただけで移動せず、全件の報告を済ませる。',
  'Recheck the guild board after each story update. Do short deadlines first, then report every finished request before moving to the next region.');
add(5, guide,
  '過關所前逐區比對戰鬥手冊。除委託魔獸外，五個地區的閃耀波姆要分別擊敗；序章先去米爾西街道找第一種。',
  '过关所前逐区核对战斗手册。除委托魔兽外，五个地区的闪耀波姆要分别击败；序章先去米尔西街道找第一种。',
  '関所を越える前に地域別に手帳を確認。依頼の魔獣に加え、各地方のシャイニングポムを別々に倒す。最初はミルヒ街道。',
  'Check each region in the Combat Handbook before crossing the border. Hunt quest monsters and the five regional Shining Poms, starting on Milch Main Road.');
add(6, guide,
  '進城就買旅館和餐廳的新料理吃掉，另找居民學食譜。選粉紅圖示的角色下廚，逐道核對成功料理欄。',
  '进城就买旅馆和餐厅的新料理吃掉，另找居民学食谱。选粉红图标的角色下厨，逐道核对成功料理栏。',
  '宿や酒場で新しい料理を買って食べ、住民からもレシピを教わる。ピンク色の調理者を選び、各レシピの成功欄を確認。',
  'Eat new dishes at inns and restaurants and ask locals for recipes. Choose a cook with a pink icon for better odds and check the successful result for each recipe.');
add(7, guide,
  '先備妥魔獸食材並存檔。改選灰色圖示的角色做未登錄的料理，若只做出成功料理就重試，進最終迷宮前補完。',
  '先备好魔兽食材并存档。改选灰色图标的角色做未登记的料理，若只做出成功料理就重试，进最终迷宫前补齐。',
  '魔獣食材を揃えてセーブ。未登録の料理は灰色の調理者で作り、成功料理になったら再挑戦。最終ダンジョン突入前に済ませる。',
  'Stock up on monster ingredients and save. Pick a gray-icon cook for each missing peculiar result. Retry if you get a normal dish and finish before the last dungeon.');
add(8, 'https://guide.ludens.com.tw/sora-1st/books/',
  '分三欄核對：《紅耀石》11 卷、《利貝爾通訊》10 期、其他書籍 12 本。終章尾聲回王都百貨公司買特別號。',
  '分三栏核对：《红耀石》11 卷、《利贝尔通讯》10 期、其他书籍 12 本。终章尾声回王都百货公司买特别号。',
  'カーネリア11巻・リベール通信10冊・その他12冊の3欄を確認。終章の最後に王都の百貨店で通信特別号を忘れずに買う。',
  'Check three lists: 11 Carnelia volumes, 10 Liberl News issues and 12 other books. Revisit the Grancel department store at the end for the special issue.');
add(9, 'https://privespa.org/sora1st/reward/treasurebox.html',
  '換地區前查 REWARD。序章到第 3 章結束時累計應為 32、77、108、150 箱；進最終迷宮前 172 箱，迷宮內再開 40 箱。',
  '换地区前查 REWARD。序章到第 3 章结束时累计应为 32、77、108、150 箱；进最终迷宫前 172 箱，迷宫内再开 40 箱。',
  '移動前にリワードを確認。序章から3章の終了時点で累計32・77・108・150個。最終ダンジョン前に172個、内部で残り40個を回収。',
  'Before changing regions, check cumulative chests in REWARD: 32, 77, 108 and 150 at the end of the prologue through Chapter 3. Enter the last dungeon with 172 and open 40 more.');
add(10, 'https://www.ludens.com.tw/trails-in-the-sky-1st-support-abilities/',
  '檢查兩人的支援等級，別看角色等級。靠戰鬥累積支援 EXP，也可優先做首次成功獎勵為全隊支援 EXP 的料理。',
  '检查两人的支援等级，别看角色等级。通过战斗积累支援 EXP，也可优先做首次成功奖励为全队支援 EXP 的料理。',
  '二人のキャラLvではなくサポートLvを確認。戦闘で稼ぎつつ、初回成功時に全員のサポートEXPが得られる料理を優先する。',
  'Check both Support levels, not character levels. Fight for Support EXP and prioritize recipes that award party-wide Support EXP on their first successful cook.');
add(11, guide,
  '領取 REWARD 給的晶片塊並到商店換錢，再用委託與戰鬥補差額。看累計收入，不必在身上存滿一百萬。',
  '领取 REWARD 给的晶片块并到商店换钱，再用委托和战斗补差额。看累计收入，不必随身存满一百万。',
  'リワードのセピス塊を店で換金し、依頼や戦闘で不足分を補う。現在の所持金ではなく累計なので途中で使ってもよい。',
  'Claim Sepith Mass from REWARD and exchange it at a shop. Fill the gap with quests and battles. Check cumulative earnings; spending mira is fine.');

for (const [n, zh, cn, ja, en] of [
  [12, '武器', '武器', '武器', 'weapons'],
  [13, '防具', '防具', '防具', 'armor'],
  [14, '配件', '配件', 'アクセサリ', 'accessories'],
  [15, '結晶迴路', '结晶回路', 'クオーツ', 'quartz'],
]) {
  add(n, manual('03/04'),
    '到工房的強化清單選可強化的' + zh + '，優先挑消耗 U 物質較少的項目。每做一次就查 REWARD 的' + zh + '強化次數，四類分開計算。',
    '到工房的强化列表选可强化的' + cn + '，优先挑消耗 U 物质较少的项目。每做一次就查 REWARD 的' + cn + '强化次数，四类分开计算。',
    '工房の強化リストで' + ja + 'を選び、Ｕマテリアル消費の少ないものから強化。種類別に数えるのでリワードで' + ja + 'の回数を確認。',
    'Upgrade ' + en + ' at a workshop, starting with options that need little U-Material. Check the ' + en + ' counter in REWARD; the four categories are separate.');
}

add(16, guide,
  '先合成工房能做的迴路，再對照缺項強化出「＋」版。缺 U 物質時，先擊倒 50 隻閃耀波姆，裝上獎勵迴路提高掉落率。',
  '先合成工房能做的回路，再对照缺项强化出“＋”版。缺 U 物质时，先击败 50 只闪耀波姆，装备奖励回路提高掉落率。',
  '工房で通常品を合成し、未入手の「＋」付きも強化で揃える。Ｕマテリアル不足ならポム50体の報酬「豪運」を装備してドロップ率を上げる。',
  'Synthesize regular quartz and upgrade missing + variants. Low on U-Material? Equip the reward for 50 Shining Pom kills to improve item drops.');
add(17, manual('08/04'),
  '在迴路畫面打開所需屬性值表，沿同一條線裝迴路湊足數值。切換到已持有魔法確認；不同線的數值不能相加。',
  '在回路画面打开所需属性值表，沿同一条线装回路凑足数值。切换到已拥有魔法确认；不同线路的数值不能相加。',
  '必要属性値の一覧を開き、同じライン上のクオーツだけで必要値を揃える。「所持アーツ」で発現を確認。別のラインの数値は合算できない。',
  'Open the element requirements in the quartz menu. Meet each Art’s costs on a single line and check the available Arts list. Separate lines do not add together.');
add(18, rewards,
  '帶各屬性晶片到工房逐人開槽。對照 REWARD 的八筆個人開槽紀錄，把還沒取得服裝獎勵的隊員列為優先。',
  '带各属性晶片到工房逐人开槽。对照 REWARD 的八项个人开槽记录，优先处理还没拿到服装奖励的队员。',
  '各属性のセピスを持って工房で一人ずつ開封。リワードの個別8件を確認し、衣装報酬が未達の仲間から埋める。',
  'Take elemental sepith to the workshop and open slots one person at a time. Check the eight individual outfit rewards in REWARD to identify unfinished members.');
add(19, route('05b'),
  '終章開作戰會議前，缺第 8～11 卷可去百貨公司補買。帶齊 11 卷《紅耀石》找王都西街區咖啡店老闆交換；重製版一次給兩把。',
  '终章开作战会议前，缺第 8～11 卷可去百货公司补买。带齐 11 卷《红耀石》找王都西街区咖啡店老板交换；重制版一次给两把。',
  '終章の作戦会議前に8～11巻の不足を百貨店で購入。カーネリア全11巻を王都西街区のバラルの店主に渡す。リメイク版では両武器が手に入る。',
  'Before the finale strategy meeting, buy any missing volumes 8–11 at the department store. Trade all 11 Carnelia books to the West Block café owner in Grancel. This remake gives both weapons.');
add(20, brave,
  '打暈敵人或攻擊已暈眩的敵人，等勇猛攻擊提示出現選「追擊」。每次可蓄一格，別選成連鎖。',
  '打晕敌人或攻击已晕眩的敌人，等勇猛攻击提示出现选“追击”。每次可攒一格，别选成连锁。',
  '敵をスタンさせるか、スタン中に攻撃して「追撃」を選ぶ。1回でゲージが1本増える。チェインとは別集計。',
  'Stun an enemy or hit a stunned one. At the Brave Attack prompt choose Follow-Up, not Chain. Each Follow-Up builds one gauge segment.');
add(21, brave,
  '先用追擊蓄滿三格，再打暈敵人，勇猛攻擊時選「連鎖」。若點不亮，先檢查剩餘格數。',
  '先用追击攒满三格，再打晕敌人，勇猛攻击时选“连锁”。若无法选择，先检查剩余格数。',
  '追撃でゲージを3本貯め、敵をスタンさせてブレイブアタックで「チェイン」を選ぶ。選べない時は残量を確認。',
  'Build three segments with Follow-Ups. Stun a target and select Chain at the Brave Attack prompt. Check the gauge if Chain is unavailable.');
add(22, brave,
  '靠追擊或打碎場景物件蓄五格。觸發勇猛攻擊後選爆裂猛攻或全面爆裂猛攻，兩者合計 80 次。',
  '靠追击或打碎场景物件攒五格。触发勇猛攻击后选爆裂猛攻或全面爆裂猛攻，两者合计 80 次。',
  '追撃やフィールドのオブジェクト破壊で5本貯め、ブレイブアタックでバーストかフルバーストを選ぶ。合計80回でよい。',
  'Build five segments with Follow-Ups or breakable objects. Trigger a Brave Attack and choose Burst or Full Burst. Both count toward the same 80.');
add(23, manual('06/03'),
  '輪流查看隊員的 CP，滿 100 就用 S 爆發插隊發動 S 戰技。會耗盡該角色的 CP，改讓下一人出手，不必等到 200。',
  '轮流查看队员的 CP，满 100 就用 S 爆发插队发动 S 战技。会耗尽该角色的 CP，改让下一人出手，不必等到 200。',
  '各人のCPを確認し、100以上になったらSブレイクで割り込んでSクラフトを使う。CPを全消費するので、200を待たずに交代で発動。',
  'Rotate through characters with 100+ CP. Use an S-Break to fire an S-Craft out of turn. It spends all their CP, so move on to the next character rather than waiting for 200.');
add(24, guide,
  '裝備縮短驅動時間、節省 EP 的迴路。遇到一般敵人就先施放低耗魔法，等它實際發動再結束戰鬥。',
  '装备缩短驱动时间、节省 EP 的回路。遇到普通敌人先施放低耗魔法，等它实际发动再结束战斗。',
  '駆動と省EPのクオーツを装備。雑魚戦の最初に低コストのアーツを選び、発動するまで敵を倒し切らない。',
  'Equip quartz that cuts casting time and EP cost. Open regular encounters with a cheap Art and let the spell resolve before finishing the enemies.');
add(25, quick,
  '迅捷戰鬥時精準閃避蓄滿能量，再用戰技打暈敵人。趁暈眩立刻切到指令戰鬥，確認出現先制勇猛攻擊。',
  '迅捷战斗时精准闪避蓄满能量，再用战技打晕敌人。趁晕眩立刻切到指令战斗，确认出现先制勇猛攻击。',
  'クイックバトルでジャスト回避してチャージを満たし、クラフト攻撃でスタン。すぐコマンドバトルに切り替えて先制ブレイブアタックを確認。',
  'Perfect-dodge to fill the charge gauge in Quick Battle. Stun with a Craft attack, then immediately switch to Command Battle for a preemptive Brave Attack.');
add(26, guide,
  '先蓄 CP，在西柏斯街道找草叢後的洞穴。別在迅捷戰鬥先殺敵，進指令戰鬥確認至少八隻，再用約書亞的全體 S 戰技一擊收掉。',
  '先攒 CP，在西柏斯街道找草丛后的洞穴。别在迅捷战斗先杀敌，进指令战斗确认至少八只，再用约书亚的全体 S 战技一击收掉。',
  'CPを貯めて西ボース街道の草に隠れた洞穴へ。先に敵を減らさずコマンドバトルに入り、8体以上を確認してヨシュアの全体Sクラフトで一掃。',
  'Bank CP and find the cave behind the grass on West Bose Highway. Enter Command Battle without killing enemies first. Count at least eight, then use Joshua’s all-target S-Craft.');
add(27, manual('06/02'),
  '指令戰鬥中看到角色身上發光，長按超能驅動指令確認。接著兩回合主動攻擊，順便累積勇猛攻擊。',
  '指令战斗中看到角色发光，长按超能驱动指令确认。接下来两回合主动攻击，顺便积累勇猛攻击。',
  'オーラが出たキャラの行動時にオーバードライブを長押しで発動。続く2ターンは攻撃してブレイブアタックも稼ぐ。',
  'When a character glows in Command Battle, hold the Overdrive command to activate it. Attack during its two turns to trigger Brave Attacks too.');
add(28, guide,
  '找敵人多的洞穴。先精準閃避、戰技命中、擊倒一敵，再用先制勇猛攻擊切入。累積三次勇猛攻擊、打弱點、用三次道具，最後一次擊倒至少四敵並打出過量傷害。',
  '找敌人多的洞穴。先精准闪避、战技命中、击倒一敌，再用先制勇猛攻击切入。累积三次勇猛攻击、打弱点、用三次道具，最后一次击倒至少四敌并打出过量伤害。',
  '洞穴でジャスト回避・クラフト命中・1体撃破から先制で移行。ブレイブアタック3回、弱点アーツ、道具3回を重ね、4体以上同時撃破とオーバーキルで締める。',
  'In a crowded cave, perfect-dodge, land a Craft and kill one foe before a preemptive Brave Attack. Stack three Brave Attacks, a weakness Art and three item uses. Finish four foes together with overkill.');
add(29, quick,
  '在迅捷戰鬥保留一格勇猛量表，讓艾絲蒂爾和約書亞發動搭檔攻擊。別切進指令戰鬥選連鎖。',
  '在迅捷战斗留一格勇猛量表，让艾丝蒂尔和约书亚发动搭档攻击。别切进指令战斗选连锁。',
  'クイックバトルのままゲージ1本を使い、エステルとヨシュアのコンビアタックを発動。コマンドバトルのチェインとは別。',
  'Stay in Quick Battle and spend one Brave Gauge segment on Estelle and Joshua’s Combo Attack. A Command Battle Chain is a separate action.');
add(30, quick,
  '回頭鎖定低等敵人，連續普通攻擊並用蓄力戰技收尾。確認在迅捷戰鬥看到結算，不要切到指令戰鬥才擊倒。',
  '回头锁定低等级敌人，连续普通攻击并用蓄力战技收尾。确认在迅捷战斗看到结算，不要切到指令战斗才击败。',
  '低レベルの敵にロックして通常攻撃からクラフト攻撃へ。コマンドバトルに移らずクイックバトルで倒し切り、リザルトを確認。',
  'Lock onto low-level enemies and follow regular strikes with a charged Craft. Stay in Quick Battle until the results appear; do not switch modes to land the kill.');
add(31, guide,
  '先在普通戰鬥存好 CP，再查攻略的出沒地圖。遇見閃耀波姆就切到指令戰鬥用 S 戰技，減少普通攻擊被閃避的風險。',
  '先在普通战斗存好 CP，再查攻略的出没地图。遇见闪耀波姆就切到指令战斗用 S 战技，减少普通攻击被闪避的风险。',
  '通常戦でCPを温存し、攻略の出現地図を確認。シャイニングポムを見たらコマンドバトルでSクラフトを使い、通常攻撃を避けられるリスクを減らす。',
  'Build CP in ordinary fights and check the spawn maps. On spotting a Shining Pom, switch to Command Battle and use an S-Craft rather than risk a miss with normal attacks.');
add(32, rewards,
  '清委託時順手打掉沿途敵群，迅捷與指令戰鬥都計入。查 REWARD「累計擊敗」500 隻那欄，不要看迅捷戰鬥專用計數。',
  '做委托时顺手清掉沿途敌群，迅捷与指令战斗都计入。查看 REWARD“累计击败”500 只那栏，别看迅捷战斗专用计数。',
  '依頼の道中で敵の群れを倒す。両モード合算なので、リワードのクイック専用欄ではなく累計500体の項目で確認する。',
  'Clear groups along your quest routes in either mode. Track the overall 500-enemy milestone in REWARD rather than the separate Quick Battle counter.');
add(33, rewards,
  '延續 500 隻的存檔，選敵人密集的區域用範圍攻擊清場。確認累計 1,000 隻的獎勵；若平台尚未跳出，再打下一群。',
  '沿用击败 500 只的存档，选敌人密集的区域用范围攻击清场。核对累计 1,000 只的奖励；若平台未解锁，再打一群。',
  '500体達成時のデータを続け、敵の密集地で範囲攻撃を使う。累計1,000体のリワードを確認し、未解除ならさらに一群倒す。',
  'Continue your 500-kill save. Clear dense packs with area attacks and check the cumulative 1,000-kill reward. If the platform has not unlocked it yet, defeat another pack.');
add(34, guide,
  '先用通關檔繼承等級和裝備。挑戰 NIGHTMARE 時關閉敵人等級 +50，保留治療角色，強敵戰先用大地之牆護住隊伍。',
  '用通关存档继承等级和装备。挑战 NIGHTMARE 时关闭敌人等级 +50，保留治疗角色，强敌战先用大地之墙保护队伍。',
  'レベルと装備を引き継ぎ、敵Lv＋50を外してナイトメアで開始。強敵には回復役を入れ、アースウォールで先に守りを固める。',
  'Carry over levels and gear. For an easier Nightmare clear, disable enemy levels +50. Bring a healer and open difficult battles with Earth Wall.');
add(35, route('05b'),
  '進女王宮露台前另存並裝備防混亂配件。用混亂魔法限制分身，優先消除本體的護盾與強化。戰敗仍會推進劇情，沒獲勝就讀檔。',
  '进女王宫露台前另存并装备防混乱配件。用混乱魔法限制分身，优先消除本体的护盾与强化。战败仍会推进剧情，没获胜就读档。',
  '女王宮テラスの前で別枠セーブし混乱対策をする。分身を混乱させ、本体のシールドと強化をアンチセプトで消す。敗北でも話は進むので勝てなければロード。',
  'Save before the palace terrace and equip confusion protection. Confuse the clones and dispel the original’s shield and buffs. The story continues on defeat, so reload if you lose.');
add(36, guide,
  '首輪無法解。用通關檔開 NEW GAME+，勾選敵人等級 +50。終章確認幻想樂曲第二形態為 Lv.100 再擊倒，難度不必選 NIGHTMARE。',
  '首轮无法解锁。用通关存档开启 NEW GAME+，勾选敌人等级 +50。终章确认幻想乐曲第二形态为 Lv.100 再击败，难度不必选 NIGHTMARE。',
  '初周は不可。クリアデータからNEW GAME+で敵Lv＋50を有効にする。終章でトロイメライの第二形態がLv100なのを確認し撃破。難易度は不問。',
  'Start NG+ from clear data and enable enemy levels +50. Check that Reverie’s second form is Lv. 100 in the finale and defeat it. A first run cannot qualify; Nightmare is not required.');
add(37, intro,
  '新遊戲看完開場，從布萊特家出發，沿街道往北走到洛連特市。這是開場里程碑，不用等研修結束。',
  '新游戏看完开场，从布莱特家出发，沿街道往北走到洛连特市。这是开场里程碑，不用等研修结束。',
  'ニューゲームで冒頭の会話を進め、ブライト家から街道を北上してロレント市へ。実地研修の終了とは別の実績。',
  'Start a new game, finish the opening dialogue and leave the Bright home. Follow the road north toward Rolent. This opening milestone is separate from finishing training.');
add(38, route('01b'),
  '調查市長官邸後追到森林深處，打贏盜賊團再回洛連特協會回報。等章末事件結束再確認。',
  '调查市长官邸后追到森林深处，打赢盗贼团再回洛连特协会汇报。等章末事件结束再确认。',
  '市長邸の調査からミストヴァルトへ進み、盗賊団を倒してロレント支部に報告。章末のイベントを最後まで進める。',
  'Investigate the mayor’s house, follow the trail into Mistwald and defeat the bandits. Report to the Rolent guild and finish the chapter scenes.');
add(39, route('02b'),
  '完成湖畔調查後進空賊要塞，解救人質、追上逃走的空賊，再向協會回報。',
  '完成湖畔调查后进空贼要塞，解救人质、追上逃走的空贼，再向协会汇报。',
  'ヴァレリア湖畔の調査から空賊砦へ。人質を助け、逃げ出した空賊を追った後、ギルドに報告する。',
  'Follow the lakeside investigation into the sky bandits’ stronghold. Rescue the hostages, pursue the fleeing bandits and report to the guild.');
add(40, route('03b'),
  '學園祭後還沒結束。追查襲擊事件至燈塔，回協會商量，再去盧安市長官邸完成戰鬥並回報。',
  '学园祭后还没结束。追查袭击事件到灯塔，回协会商量，再到卢安市长官邸完成战斗并汇报。',
  '学園祭後も続行。襲撃事件を追って灯台へ行き、支部で相談してからルーアン市長邸での戦闘を終えて報告する。',
  'Continue after the school festival. Investigate the attack at the lighthouse, consult the guild, then finish the battle at the Ruan mayor’s estate and report back.');
add(41, route('04b'),
  '偵察要塞後回工房取干擾裝置，經協會前往飛行場。進研究棟救出博士後繼續行動，直到隊伍撤出要塞。',
  '侦察要塞后回工房取干扰装置，经协会前往飞行场。进入研究楼救出博士后继续行动，直到队伍撤出要塞。',
  '要塞偵察後、工房で感知妨害器を受け取り支部経由で発着場へ。研究棟で博士を救出し、要塞からの脱出まで進める。',
  'Scout the fortress, collect the jammer at the workshop and visit the guild before the landing port. Rescue the professor in the research building and finish the escape.');
add(42, route('05c'),
  '選好探索隊伍後走到封印區畫最底層，先補滿狀態再進連戰。打完回王都繼續誕辰慶典，直到結局並保留通關檔。',
  '选好探索队伍后走到封印区域最底层，先补满状态再进连战。打完回王都继续诞辰庆典，直到结局并保留通关存档。',
  '探索メンバーを選び、封印区画最下層で連戦前に回復。戦闘後も女王生誕祭からエンディングまで進め、クリアデータを残す。',
  'Pick your exploration team and heal before the consecutive battles at the bottom of the sealed area. Continue through the birthday festival and ending, then keep the clear save.');

export function skyFirstTip(gameId, id) {
  if (gameId !== 'sky-1st') return undefined;
  const psn = /^psn-(?:36022|36179)-(\d+)$/.exec(id);
  return entries.get(psn ? Number(psn[1]) : steam.get(id));
}
