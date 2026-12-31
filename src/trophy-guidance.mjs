import { skyExtraTip } from './sky-extra-tips.mjs';
import { empireTip } from './empire-tips.mjs';
import { calvardTip } from './calvard-tips.mjs';
import { skyFirstTip } from './sky-first-tips.mjs';
import { fieldTip } from './field-tips.mjs';
import { text } from './lore-sources.mjs';
import { originalSkyDiscussions, originalSkyMethod } from './sky-original-trophies.mjs';
import { coldSteel2TrophyMethod } from './cold-steel-2-trophy-methods.mjs';
import { coldSteelTrophyMethod } from './cold-steel-trophy-methods.mjs';
import { crossbellTrophyMethod } from './crossbell-trophy-methods.mjs';
import { specificMethod } from './trophy-specific-methods.mjs';

const steamGuide = id => `https://steamcommunity.com/sharedfiles/filedetails/?id=${id}`;
const fcGuide = steamGuide(650199768);
const fcZhGuide = steamGuide(838709596);
const scGuide = steamGuide(3786151058);
const remakeGuide = 'https://psnprofiles.com/guide/23319-trails-in-the-sky-1st-chapter-walkthrough';
const secondGuide = 'https://wehunt.gg/guides/trails-in-the-sky-2nd-chapter-trophy-set-cookiemonster33-npwr61169_00-bb39ae2c';
const horizonGuide = 'https://gamefaqs.gamespot.com/ps5/466294-the-legend-of-heroes-trails-beyond-the-horizon/faqs/81603/trophy-list';

export const trophyGuides = {
  'sky-fc': fcGuide,
  nayuta: steamGuide(3039036429),
  'ys-vs-trails': 'https://w.atwiki.jp/ysvssora/pages/40.html',
  'sky-sc': scGuide,
  'sky-3rd': steamGuide(1583932539),
  'sky-1st': remakeGuide,
  'sky-2nd': secondGuide,
  zero: steamGuide(3259263223),
  azure: steamGuide(3419066327),
  'cold-steel': steamGuide(2257832132),
  'cold-steel-2': steamGuide(3130005346),
  'cold-steel-3': steamGuide(2474930348),
  'cold-steel-4': steamGuide(2942157480),
  reverie: steamGuide(3459460945),
  daybreak: steamGuide(3633800112),
  'daybreak-2': steamGuide(3749449911),
  horizon: horizonGuide,
};

const missing = text('容易漏掉', '容易漏掉', '取り逃し注意', 'Missable');
const chest = text(
  '離開區域前回頭走過各條岔路，按本章的寶箱清單逐項確認。劇情推進前保留獨立存檔。',
  '离开区域前回头走过各条岔路，按本章的宝箱清单逐项确认。剧情推进前保留独立存档。',
  'エリアを離れる前に分岐を回り、章別の宝箱リストで照合する。シナリオを進める前に別枠にセーブ。',
  'Sweep each branch and check it against the chapter’s chest list before leaving an area. Keep a separate save before advancing the story.');
const quest = text(
  '每次主線更新後檢查委託，逐章對照隱藏委託與期限。完成後確認回報狀態和額外評分。',
  '每次主线更新后检查委托，逐章对照隐藏委托与期限。完成后确认回报状态和额外评分。',
  '本編の区切りごとに依頼を確認し、章別に隠し依頼と期限を照合する。達成後は報告と追加評価を確認。',
  'Check for new requests after each story update. Use the chapter list for hidden requests and deadlines, then confirm reports and bonus points.');
const books = text(
  '每次推進主線前向本區商店和 NPC 確認新書；入手後打開對應書頁，再按章節書籍清單核對。',
  '每次推进主线前向本区商店和 NPC 确认新书；入手后打开对应书页，再按章节书籍清单核对。',
  '本編を進める前に店頭とNPC配布の新刊を確認し、入手した本を開いて章別の書物リストと照合する。',
  'Check shops and NPCs for new volumes before advancing each chapter. Open each book once acquired and cross-check the chapter list.');
const scan = text(
  '第一次在限時區域或頭目戰遇到敵人時就確認戰鬥資料。離開前核對筆記，特別留意頭目召喚或增援的敵人。',
  '第一次在限时区域或首领战遇到敌人时就确认战斗资料。离开前核对笔记，特别留意首领召唤或增援的敌人。',
  '時限エリアやボス戦では初遭遇で敵の情報を確認する。離脱前に手帳を照合し、召喚や増援の敵にも注意。',
  'Record enemy data on first encounter in timed areas and boss battles. Check the notebook before leaving, including summoned enemies and reinforcements.');
const cook = text(
  '逐章檢查商店與 NPC 的料理來源；比對食譜冊的缺項。若條件指定成品類型，請核對實際成品。',
  '逐章检查商店与 NPC 的料理来源；比对食谱册的缺项。若条件指定成品类型，请核对实际成品。',
  '各章の店とNPCから料理の入手先を調べ、レシピ帳の空欄を照合する。指定の完成品が必要なら調理結果を確認。',
  'Check each chapter’s shops and recipe-giving NPCs against the recipe book. Where a dish variant is required, check the actual cooking result.');
const fish = text(
  '新釣點開放時用當期可得的釣竿和魚餌測試，逐一對照魚種或釣魚紀錄。推進劇情前確認限時釣點。',
  '新钓点开放时用当期可得的鱼竿和鱼饵测试，逐一对照鱼种或钓鱼记录。推进剧情前确认限时钓点。',
  '新しい釣り場では入手済みの竿と餌を使い、魚種や記録を確認する。ストーリー進行前に時限の釣り場を確認。',
  'Try new fishing spots with the available rods and bait. Check the species or fishing record and visit timed spots before advancing.');
const nightmare = text(
  '以目標難度開新檔並保持到結局。第一次挑戰時在頭目戰前另存，以便調整隊伍與裝備。',
  '以目标难度开新档并保持到结局。第一次挑战时在首领战前另存，以便调整队伍与装备。',
  '目標難易度で新規開始し、エンディングまで維持。初挑戦のボス前には別枠にセーブし、編成を調整できるようにする。',
  'Start on the required difficulty and keep it through the ending. Save before first-time bosses so you can adjust the party and equipment.');
const story = text(
  '沿本頁章節順序推進主線，完成條件所指的章節或路線段落。要兼顧全收集時，換區之前先核對該章。',
  '沿本页章节顺序推进主线，完成条件指定的章节或路线段落。要兼顾全收集时，换区前先核对该章。',
  '章別チャートの順にシナリオを進め、条件にある章・ルートをクリアする。収集も狙う場合は移動前に章の一覧を照合。',
  'Follow the chapter walkthrough through the named chapter or route segment. Check the chapter’s collectibles before leaving if you are doing a completion run.');
const bond = text(
  '在事件選擇前分開存檔，確認該版的好感度或羈絆條件後，再選目標角色。可用的點數、存檔繼承和分支請查本作攻略。',
  '在事件选择前分开存档，确认该版的好感度或羁绊条件后，再选目标角色。可用点数、存档继承和分支请查本作攻略。',
  'イベント選択前に別枠にセーブし、対象版の好感度や絆条件を確認してから相手を選ぶ。ポイント、引き継ぎ、分岐は作品別攻略を参照。',
  'Keep a separate save before the choice. Verify bonding requirements before selecting a character, and consult the game-specific guide for points, branches, and carryover.');
const total = text(
  '從前期就使用指定動作，並以遊戲內紀錄或平台計數確認增量。留意條件指定的戰鬥模式，以及計的是動作、勝場或擊倒數。',
  '从前期就使用指定动作，并以游戏内记录或平台计数确认增量。留意条件指定的战斗模式，以及计的是动作、胜场还是击倒数。',
  '序盤から指定の行動を使い、ゲーム内記録やプラットフォーム側のカウンターで確認。対象となる戦闘方式と、行動・勝利・撃破の違いに注意。',
  'Use the specified action from early in the run. Check any in-game or platform counter and distinguish actions, wins, and kills in the required battle mode.');
const orbment = text(
  '保留強化所需的晶片或素材，隊員離隊前先確認其導力器進度。隊員數和強化等級依所選版本的條件核對。',
  '保留强化所需的晶片或素材，队员离队前先确认其导力器进度。队员数和强化等级按所选版本的条件核对。',
  '強化に必要なセピス・素材を確保し、離脱前にメンバーのオーブメントを確認。対象人数と強化段階は各版の条件に従う。',
  'Set aside the sepith or upgrade materials and check party members’ orbments before they leave. Match the required character count and upgrade levels for your edition.');

const categoryRules = [
  [/^(complete|clear|finish|begin|completed|cleared|finished|began) (the prologue|chapter|the final chapter|the finale|act |the epilogue|the intermission)|序章.*クリア|(?:第|終|最終)[０-９\d]*章.*クリア|CLEARPROLOGUE|CLEARCHAPTER|SCENARIO_/i, story, 'chapters'],
  [/nightmare|difficulty|ナイトメア|難易度|噩梦|噩夢/i, nightmare],
  [/treasure chest|宝箱|寶箱|TBOX|TREASURETALK/i, chest, 'chests', missing],
  [/enemy types|combat handbook|battle (?:section|notebook)|monster guide|魔獣手帳|戦闘ノート|戦闘手帳|MONS_NOTE/i, scan, 'combat', missing],
  [/read .*book|book pages|カーネリア.*読|書物(?:ノート|手帳)|book entries|book note|BOOK_NOTE/i, books, 'books', missing],
  [/request|all (?:sub|side)quests|all (?:side )?quests|(?:サブ)?クエスト.*(?:達成|全て|すべて)|bracer (?:points|rank)|spriggan rank|detective rank|QUEST_COMP/i, quest, 'quest', missing],
  [/recipe|created all .*dish|cooked |レシピ|料理ノート|COOK_.*COMP/i, cook, 'recipes', missing],
  [/fish|釣り|釣った|FISH_COMP/i, fish, 'fishing', missing],
  [/bonding|affinity|bond with|絆イベント|絆を|好感度|絆を深め/i, bond],
  [/orbment slots|オーブメントのスロット|ORBMENT_SLOT/i, orbment],
  [/\d[\d,.]* (?:time|wins|victor|enemies|battles)|(?:回|体)(?:以上|達成|発動)|(?:KILL|BATTLE|SCRAFT|CHAIN|ZOC|ADVANTAGE|CHASE|ARTS_USE)_COUNT/i, total],
];

function detail(tip, source = fcGuide, label) {
  return { tip, source, label };
}

const endParty = text(
  '踏入最終迷宮前在組隊選單另存。用符合條件的一組隊員進迷宮，跳成就後讀檔並改選另一組。',
  '进入最终迷宫前在组队菜单另存。用符合条件的一组队员进迷宫，跳成就后读档并换另一组。',
  '最終ダンジョン突入前の編成で別枠にセーブ。条件を満たすメンバーで入り、解除を確認後にロードしてもう一方の組を選ぶ。',
  'Keep a separate save at final-dungeon party selection. Enter with one qualifying lineup, wait for the unlock, then reload and choose the other lineup.');
const fcSepith = text(
  '前期遇見閃耀波姆時利用晶片獎勵回合攻擊，終章也可在地下探索時累積。達到條件前保留各屬性晶片，避免全數用於合成或開槽。',
  '前期遇见闪耀波姆时利用晶片奖励回合攻击，终章也可在地下探索时累积。达到条件前保留各属性晶片，避免全部用于合成或开槽。',
  'シャイニングポム戦はセピスボーナスの順番を活用。終章の地下探索でも稼ぎ、達成までは合成やスロット開封で使い切らない。',
  'Use the sepith-bonus turns in Shining Pom fights, or stock up while exploring the underground area in the finale. Keep a reserve of every element until the achievement unlocks.');
const fcMethods = {
  SHININGPOM: detail(text('按序章至終章分別找對應地區的一種閃耀波姆；存足 CP 後用 S 戰技快速擊倒，免得逃跑。', '按序章至终章分别找对应地区的一种闪耀波姆；攒足 CP 后用 S 战技快速击倒，以免逃跑。', '序章から終章まで各地方のシャイニングポムを1種類ずつ倒す。CPをため、逃げられる前にSクラフトで倒す。', 'Defeat one regional Shining Pom group from the prologue through the finale. Build CP first and use an S-Craft before it flees.'), fcGuide, missing),
  FULLRECIPEBOOK: detail(text('在各城鎮購買並吃未登錄的料理，逐章比對食譜。終章留意找蛋料理食譜的隱藏委託。', '在各城镇购买并吃未登记的料理，逐章比对食谱。终章留意寻找蛋料理食谱的隐藏委托。', '各地で未登録の料理を買って食べ、章ごとにレシピを照合。終章の卵料理のレシピが関わる隠し依頼も確認。', 'Buy and eat unregistered dishes in each town. Check the recipe list every chapter, including the hidden egg-recipe request in the finale.'), fcGuide, missing),
  ALLSCHOOLQUESTS: detail(text('第二章學園祭期間，完成清理舊校舍、裝飾校舍及研究資料三項校內委託，再推進學園主線。', '第二章学园祭期间，完成清理旧校舍、装饰校舍和研究资料三项校内委托，再推进学园主线。', '第2章の学園祭で旧校舎の魔獣退治、校舎の飾り付け、研究資料の依頼を済ませてから本編を進める。', 'During Chapter 2’s school festival, finish the old-schoolhouse, campus decoration, and research-material requests before moving the story forward.'), fcGuide, missing),
  KILLALLBIGMONSTERS: detail(text('每到新據點就接告示板上的通緝魔獸委託，換城前將區內道路的通緝目標擊破。', '每到新据点就接告示板上的通缉魔兽委托，换城前击破区内道路的通缉目标。', '各支部の掲示板で手配魔獣の依頼を確認し、次の地方へ移る前に街道の対象を倒す。', 'Check each guild board for monster extermination requests and defeat the wanted monsters on the roads before leaving that region.'), fcGuide, missing),
  COMPLETEALLREQUESTS: detail(quest, fcGuide, missing),
  ALLORBMENTSLOTS: detail(text('角色暫時加入時就開槽並保留晶片。終章組隊前確認各位可用隊員的導力器。', '角色暂时加入时就开槽并保留晶片。终章组队前确认各位可用队员的导力器。', '一時加入の仲間も合流中にスロットを開ける。終章の編成前に加入キャラのオーブメントを確認。', 'Open slots while temporary members are available and keep enough sepith for them. Check each recruit’s orbment before final-dungeon party selection.')),
  ALLWEAPONS: detail(text('每到新城鎮先檢查舊商店是否即將離開；終章封印區畫的寶箱另有最終武器。按來源的武器清單逐項對照。', '每到新城镇先检查旧商店是否即将离开；终章封印区域的宝箱另有最终武器。按来源的武器列表逐项核对。', '地方を離れる前に武器店を確認。終章の封印区画には武器入りの宝箱もあるため、出典の一覧と照合する。', 'Check each weapon shop before changing regions. Also open the weapon chests in the sealed area and compare your inventory with the source’s weapon checklist.'), fcGuide, missing),
  ALLARMOR: detail(text('逐區段檢查防具店和寶箱，終章進入封印區畫時再對一次仍缺的防具。先保留每種一件。', '逐区域检查防具店和宝箱，终章进入封印区域时再核对缺少的防具。先保留每种一件。', '地域ごとに防具店と宝箱を確認。終章の封印区画で不足分を照合し、各種類1個は確保する。', 'Check armor shops and chests as you change regions. Cross-check missing pieces in the sealed area and keep one of each until the unlock.'), fcGuide, missing),
  ALLCARNELIAREAD: detail(text('在各地找 NPC 或商店取得《紅耀石》（Carnelia）全 11 冊，逐冊打開，讀完再交出換武器。', '在各地找 NPC 或商店取得 Carnelia 全 11 册，逐册打开，读完再交出换武器。', '各地のNPCや店で『カーネリア』全11冊を集めて一冊ずつ開き、武器との交換は読了後に行う。', 'Collect all 11 Carnelia volumes from NPCs or shops. Open each volume before trading the set for a weapon.'), fcGuide, missing),
  ALLLIBERLNEWSREAD: detail(text('每次到新地區或過主線節點後查商店的新一期《利貝爾通訊》，留意終章特別號，買到後打開。', '每次到新地区或过主线节点后查商店的新一期《利贝尔通讯》，留意终章特别号，买到后打开。', '新しい地方やイベント後に『リベール通信』の新刊を購入して開く。終章の特別号も忘れずに。', 'Buy each new Liberl News issue as shops restock after story progress. Open them all, including the finale’s special issue.'), fcGuide, missing),
  ALLQUARTZ: detail(text('將合成商店清單與報酬、寶箱得到的迴路交叉比對；部分迴路來自委託，別只依賴商店。', '将合成商店列表与报酬、宝箱得到的回路交叉核对；部分回路来自委托，别只依赖商店。', '工房の合成リストを依頼報酬・宝箱のクオーツと照合。店で作れない種類も拾う。', 'Cross-check the synthesis menu with quest rewards and chests. Some quartz comes from requests, so do not rely on shops alone.'), fcGuide, missing),
  SEPITH1K: detail(fcSepith),
  SEPITH10K: detail(fcSepith),
  ALLFISHING: detail(text('第一章瓦雷利亞湖的釣魚事件中，把十次機會都用完再離開；成就計的是次數。', '第一章瓦雷利亚湖的钓鱼事件中，把十次机会都用完再离开；成就计的是次数。', '第1章ヴァレリア湖の釣りイベントでは終了する前に10回すべて釣りを選ぶ。', 'At the Chapter 1 fishing event on Valleria Lake, choose to fish all ten times before leaving.'), fcGuide, missing),
  BABYSITTER: detail(text('終章回到王都後查遊擊士協會的失蹤報告，完成護送奧利維爾的支線，再進最後的劇情段落。', '终章回到王都后查游击士协会的失踪报告，完成护送奥利维尔的支线，再进最后的剧情段落。', '終章で王都へ戻ったら協会で行方不明の依頼を確認。オリビエを送り届けてから最後の展開へ進む。', 'Return to the guild in Grancel late in the finale. Complete the missing-person escort for Olivier before proceeding to the last story events.'), fcGuide, missing),
  ALLTREASURETALKS: detail(text('每個非劇情寶箱拿完道具後，再調查空箱並看完文字。以章節清單核對，Steam 計數可能延後。', '每个非剧情宝箱拿完道具后，再调查空箱并看完文字。按章节列表核对，Steam 计数可能延后。', '通常の宝箱は中身を取った後、もう一度調べてメッセージを読む。章別リストと照合し、Steamの反映遅れに注意。', 'After looting each non-story chest, examine the empty chest and read its line. Mark it off by chapter. The Steam counter can update late.'), fcGuide, missing),
  MAXBRACERRANK: detail(text('依章節清單取得 368 BP。每個主線對答和委託追加條件前先存檔，回報後比對累計 BP。', '按章节列表取得 368 BP。每个主线问答和委托追加条件前先存档，回报后核对累计 BP。', '章別リストに沿って368BPを取得。選択肢や追加条件の前にセーブし、報告後の累計BPを照合。', 'Follow the chapter list for all 368 BP. Save before dialogue choices and bonus objectives, then verify your running total after reports.'), fcGuide, missing),
  DEFEATLORENCE: detail(text('女王宮戰前另存。讓隊伍裝備抗狀態飾品並準備回復，以行動順序與加速術爭取出手，打倒洛倫斯少尉再繼續。', '女王宫战前另存。让队伍装备抗状态饰品并准备回复，利用行动顺序和加速术争取出手，击败洛伦斯少尉再继续。', '女王宮の戦闘前に別セーブ。状態異常対策と回復を用意し、行動順と加速アーツを活用してロランス少尉を撃破。', 'Save before the palace fight. Equip status protection, bring healing, and use turn order and speed Arts to defeat Lt. Lorence.'), fcZhGuide, missing),
  CHOOSEGIRLS: detail(endParty, fcGuide, missing),
  CHOOSEBOYS: detail(endParty, fcGuide, missing),
  LASTBOSSNOSCRAFT: detail(text('開打前另存。整場最終戰使用普通攻擊、一般戰技、導力魔法和道具；避免任何角色的 S 戰技與 S-Break。', '开打前另存。整场最终战使用普通攻击、一般战技、导力魔法与道具；避免所有角色的 S 战技和 S-Break。', '最終戦直前に別枠へセーブ。通常攻撃・通常クラフト・アーツ・アイテムで戦い、SクラフトとSブレイクは使わない。', 'Keep a pre-boss save. Use attacks, regular Crafts, Arts and items through the final battle, and avoid S-Crafts and S-Breaks.'), fcGuide, missing),
  ALLACHIEVEMENTS: detail(text('先達成其餘 26 項；若未解鎖，核對 Steam 清單中尚未跳出的條目。', '先达成其余 26 项；若未解锁，核对 Steam 列表中尚未跳出的条目。', '先に残り26件を達成。解除されない場合はSteam一覧で未解除項目を確認。', 'Unlock the other 26 achievements. Check the Steam list for any remaining entry if this stays locked.')),
};

export function trophyMethod(gameId, key, condition) {
  if (gameId === 'sky-fc' && fcMethods[key]) return fcMethods[key];
  const specific = skyExtraTip(gameId, key, condition) ?? empireTip(gameId, key, condition) ?? calvardTip(gameId, key, condition)
    ?? skyFirstTip(gameId, key, condition) ?? fieldTip(gameId, key) ?? originalSkyMethod(gameId, key) ?? crossbellTrophyMethod(gameId, key)
    ?? (gameId === 'cold-steel' ? coldSteelTrophyMethod(key) : undefined)
    ?? (gameId === 'cold-steel-2' ? coldSteel2TrophyMethod(key) : undefined)
    ?? specificMethod(gameId, key);
  if (specific) return specific;
  const match = categoryRules.find(([pattern]) => pattern.test(`${condition} ${key}`));
  if (!match) return null;
  const [, tip, category, label] = match;
  return { tip, category, general: true, source: trophyGuides[gameId], label };
}

export const trophyDiscussions = {
  'sky-fc': [
    ['https://tababanana.com/sorafcevtrophy/', text('Vita 玩家分享等級上限通關與二周目戰乙女的解法。', 'Vita 玩家分享等级上限通关与二周目战乙女的解法。', 'PS Vita版のレベル制限クリアと周回の戦乙女を扱うプレイ記録。', 'Vita player notes on the level-capped clear and the NG+ Valkyries.')],
    [fcGuide, text('玩家逐章列出成就節點與寶箱計數，留言區有回報進度延遲與補漏的經驗。', '玩家逐章列出成就节点与宝箱计数，评论区有进度延迟与补漏的经验。', '章ごとの実績チェックポイントと宝箱カウント。コメント欄には反映と取り逃しに関する投稿あり。', 'Player walkthrough with chapter checkpoints, chest counts and comments about delayed tracking and cleanup.')],
    [fcZhGuide, text('中文玩家整理羅倫斯、終戰限制及收集成就。可在留言區對照不同玩家的經驗。', '中文玩家整理洛伦斯、最终战限制与收集成就，可在评论区核对不同玩家的经验。', '中国語プレイヤーによるロランス戦、最終戦の制限、収集実績の攻略とコメント。', 'Chinese-language player guide and comments covering Lorence, final-battle restrictions and collections.')],
  ],
  'sky-sc': [
    ...originalSkyDiscussions['sky-sc'],
    ['https://www.reddit.com/r/Falcom/comments/1292jg1/', text('玩家比較無雷路線和以地圖為主的全成就攻略，適合先挑需要的提示深度。', '玩家比较无剧透路线和以地图为主的全成就攻略，适合先选需要的提示深度。', 'ネタバレを避けるチャートと地図中心の全実績攻略を比較するスレッド。', 'Players compare spoiler-light and map-led routes for a full achievement run.')],
  ],
  'sky-3rd': [
    ...originalSkyDiscussions['sky-3rd'],
    [trophyGuides['sky-3rd'], text('玩家逐章標示記憶之門與書籍，留言有讀書成就跨存檔的回報。', '玩家逐章标出记忆之门与书籍，评论中有读书成就跨存档的回报。', '章別の扉・書物一覧。コメント欄には別セーブで読書実績が進んだという報告あり。', 'Chapter-order route for doors and books, with a player report on book tracking across saves.')],
  ],
  'sky-1st': [
    ['https://www.reddit.com/r/Falcom/comments/1y0kl52/looking_for_tips_on_100_the_trails_series/', text('玩家整理初見全收集經驗，並分享 the 1st 的逐步路線。', '玩家分享初见全收集经验和 the 1st 的逐步路线。', '初回のコンプリート経験とthe 1stの手順を共有するスレッド。', 'Completionists compare first-run approaches and share a step-by-step route for 1st Chapter.')],
  ],
  'sky-2nd': [
    ['https://steamcommunity.com/app/4225980/discussions/0/565920396927479514/', text('玩家比對第 8 章寶箱進度、終章食譜、賭博師傑克和塞姆利亞石的漏收風險。', '玩家核对第 8 章宝箱进度、终章食谱、赌博师杰克与塞姆利亚石的漏收风险。', '第8章の宝箱数、終章のレシピ、賭博師ジャックとゼムリアストーンの取り逃しを照合するスレッド。', 'Players compare chest progress by Chapter 8, finale recipes, Gambler Jack, and missable Zemurian Ore.')],
  ],
  zero: [
    ['https://steamcommunity.com/app/1668510/discussions/0/5595184948715481350/', text('玩家比較太陽堡壘與古戰場的 ×3.00 戰術倍率路線，並說明反覆打斷詠唱的做法。', '玩家比较太阳堡垒与古战场的 ×3.00 战术倍率路线，并说明反复打断咏唱的做法。', '太陽の砦と古戦場で戦術ボーナス×3.00を狙う手順や、駆動解除の重ね方を話すスレッド。', 'Players compare Sun Fort and Ancient Battlefield routes to ×3.00 and explain how to stack casting interrupts.')],
    ['https://steamcommunity.com/app/1668510/discussions/0/603038271247893881/', text('玩家回報 Steam 已解鎖而遊戲內紀錄仍有缺項，也討論解鎖後先另存再讀舊檔。', '玩家反馈 Steam 已解锁而游戏内记录仍有缺项，也讨论解锁后先另存再读旧档。', 'Steam解除済みでもゲーム内記録に欠けが残ったという報告と、解除直後の別枠セーブに関する議論。', 'A player reports a mismatch between Steam and in-game records. Replies discuss saving in a separate slot after unlocking.')],
    ['https://steamcommunity.com/app/1668510/discussions/0/3809534228665352393/', text('玩家比較《零》《碧》在二周目的寶箱與敵人解析差異，並分享 40 級通關的補救。', '玩家比较《零》《碧》在二周目的宝箱与敌人解析差异，并分享 40 级通关的补救。', '『零』『碧』の周回宝箱・解析の違いとLv.40クリアの対策を話すスレッド。', 'Players compare NG+ chests and enemy scans in both games, and discuss the level-40 clear.')],
  ],
  azure: [
    ['https://steamcommunity.com/app/1668520/discussions/0/4039227870120160011/', text('玩家討論如何查看好感度、同一周目把多名角色的好感加滿，以及用分支存檔解鎖不同的終章羈絆事件。', '玩家讨论如何查看好感度、同一周目将多名角色的好感加满，以及用分支存档解锁不同的终章羁绊事件。', '絆の確認方法、同じ周回で複数人の絆を上げる方法、終章イベントを分岐セーブで回収する手順を話すスレッド。', 'Players discuss checking affinity, maxing multiple characters in one run, and using branch saves for final bond scenes.')],
    ['https://steamcommunity.com/sharedfiles/filedetails/?id=2947798649', text('玩家維護的收集表涵蓋 Pom 對手、寶箱和二周目，留言可查漏補缺。', '玩家维护的收集表涵盖 Pom 对手、宝箱和二周目，评论可查漏补缺。', 'ポムっと！対戦相手、宝箱、周回を収録したプレイヤーのチェック表。', 'A player-maintained checklist for Pom opponents, chests, and NG+ with a comments section for corrections.')],
  ],
  'cold-steel': [
    ['https://steamcommunity.com/app/538680/discussions/0/3836549485420874866/', text('玩家討論第 3 章實技測驗失分後，如何用甲零級的 10 AP 容錯繼續追全收集。', '玩家讨论第 3 章实技测验失分后，如何利用甲零级的 10 AP 容错继续全收集。', '第3章の実技試験でAPを落とした後、甲零級までの10APの余裕をどう使うかの議論。', 'Players discuss the 10 AP margin for A0 after dropping points in the Chapter 3 practical exam.')],
    [trophyGuides['cold-steel'], text('玩家逐章攻略及留言補充，包含要塞食譜、帝都地下通道寶箱數與容易漏掉的人物筆記。', '玩家逐章攻略及评论补充，包括要塞食谱、帝都地下通道宝箱数与容易漏掉的人物笔记。', '章別攻略とコメント欄の補足。要塞のレシピ、帝都地下通路の宝箱数、人物ノートの取り逃しを扱う。', 'A chapter walkthrough with player comments on the fortress recipe, capital waterway chest counts and missable character notes.')],
    ['https://note.com/vhand/n/n037066a68dd8', text('日本 Switch 玩家展示紀錄畫面，也回報第 5 章在要塞推進劇情前漏買《帝國時報》第 7 期。', '日本 Switch 玩家展示记录画面，也反馈第 5 章在要塞推进剧情前漏买《帝国时报》第 7 期。', '日本版SwitchのRECORD画面と、第5章の要塞で帝国時報7号を取り逃したプレイ記録。', 'A Japanese Switch player shows the RECORD screen and reports missing Chronicle #7 at the Chapter 5 fortress.')],
  ],
  'cold-steel-2': [
    ['https://steamcommunity.com/app/748490/discussions/0/1743346190284555542/', text('玩家比對隱藏成就，指出終章羈絆需一個角色一個分支，以及托馬斯事件要等二周目。', '玩家比对隐藏成就，指出终章羁绊需要逐角色分支，以及托马斯事件要等二周目。', '終章の個別絆イベントと、周回で解禁されるトマスの隠し実績を照合するスレッド。', 'Players identify hidden bonding achievements and Thomas’s NG+ event.')],
    ['https://tababanana.com/sennokiseki2trophy/', text('PS3／Vita 世代的通關紀錄，列出雙龍橋、托利斯塔街道漏箱位置，以及人物筆記和戰鬥筆記各自的終止點。', 'PS3／Vita 世代的通关记录，列出双龙桥、托利斯塔街道漏箱位置，以及人物笔记和战斗笔记各自的截止点。', 'PS3／Vita世代のプレイ記録。双龍橋・トリスタ街道の宝箱と、人物・戦闘ノートの締切を確認できる。', 'A completion report covering easy-to-miss chests at Twin Dragon Bridge and on Trista Highway, plus the different endpoints for character and combat notes.')],
    ['https://steamcommunity.com/app/748490/discussions/0/1762482479179032422/', text('玩家討論二周目與《黑色史書》交付時限。', '玩家讨论二周目和《黑色史书》交付时限。', '周回と黒の史書の引き渡し期限についてのプレイヤー議論。', 'Players discuss NG+ and the deadline for handing over the Black Records.')],
  ],
  'cold-steel-3': [
    ['https://www.reddit.com/r/Falcom/comments/1ln7rhv/', text('白金玩家交流寶箱漏收及照逐章清單打的經驗。', '白金玩家交流宝箱漏收和按逐章列表游玩的经验。', 'プラチナ取得時の宝箱の取り逃しと章別リストの使い方を話すスレッド。', 'Platinum players swap experiences about missed chests and using a chapter checklist.')],
  ],
  'ys-vs-trails': [
    ['https://steamcommunity.com/app/1794880/discussions/0/725768672857077690/', text('玩家討論更新後新增的遊戲內紀錄與 Steam 成就。', '玩家讨论更新后新增的游戏内记录与 Steam 成就。', 'アップデートで追加されたゲーム内記録とSteam実績の議論。', 'Players discuss new in-game records and Steam achievements after the update.')],
  ],
  'daybreak-2': [
    [steamGuide(3427367761), text('玩家測試魔裝鬼和怪盜的戰鬥機制，含實際行動與計數的討論。', '玩家测试魔装鬼和怪盗的战斗机制，讨论实战动作。', 'グレンデルやグリムキャッツの戦闘仕様をプレイヤーが検証した投稿。', 'Player testing and discussion of Grendel, Grimcat and combat mechanics.')],
  ],
};
