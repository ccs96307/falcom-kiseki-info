import { text } from './lore-sources.mjs';

const vitaSource = 'https://trails-game.com/walkthrough/fc-trophy/';
const secondSource = 'https://trocon-syugi.com/sora-the2nd/';
const secondEnglishGuide = 'https://wehunt.gg/guides/trails-in-the-sky-2nd-chapter-trophy-set-cookiemonster33-npwr61169_00-bb39ae2c';
const horizonSource = 'https://www.neoseeker.com/the-legend-of-heroes-trails-beyond-the-horizon/Trophy_List';
const row = (ids, ...copy) => [ids.split(' '), text(...copy)];

const vitaMethods = [
  row('12',
    '用 Normal 以上的獨立存檔挑戰，全員維持 40 級以下（含 40）。接近上限後只打必要戰鬥，並把高等級魔獸寶箱及二周目頭目留給收集檔。',
    '用 Normal 以上的独立存档挑战，全员维持 40 级以下（含 40）。接近上限后只打必要战斗，把高等级魔兽宝箱及二周目首领留给收集档。',
    'ノーマル以上の別セーブで全員Lv.40以下を維持。上限に近づいたら必須戦闘に絞り、高レベルの魔獣宝箱や周回ボスは収集用のデータで倒す。',
    'Use a separate Normal-or-higher run, keeping the full party at level 40 or lower. Stick to mandatory fights near the cap and save high-level chest enemies and NG+ bosses for your collection run.'),
  row('16 24',
    '把四座塔的魔獸寶箱排進當地流程，換地區前開完並記錄敵人。戰鬥手冊還要核對武術大會的分身與二周目的戰乙女。',
    '把四座塔的魔兽宝箱排进当地流程，换地区前开完并登记敌人。战斗手册还要核对武术大会的分身与二周目的战乙女。',
    '四つの塔の魔獣宝箱を地方移動前に開けて敵を登録。戦闘手帳は武術大会の分身と周回限定の戦乙女も照合する。',
    'Open all four tower monster chests before leaving their regions and record the enemies. For the combat log, also check the tournament’s clones and the NG+ Valkyries.'),
  row('20 23',
    '收齊並讀完《Carnelia》和《利貝爾通訊》。終章再用全套《Carnelia》交換最強武器，交出之前確認讀書紀錄已齊。',
    '收齐并读完《Carnelia》和《利贝尔通讯》。终章再用全套《Carnelia》换最强武器，交出之前确认读书记录。',
    '『カーネリア』と『リベール通信』を集めて読了。終章で『カーネリア』全巻を最強武器と交換する前に読了を確認。',
    'Collect and read every Carnelia and Liberl News volume. In the finale, verify the books were read before trading the Carnelia set for an ultimate weapon.'),
  row('21',
    '先確認四座塔魔獸寶箱、女王宮的洛倫斯、準遊擊士最高級與二周目戰乙女的報酬，再到終章工房補合成缺少的迴路。',
    '先核对四座塔魔兽宝箱、女王宫的洛伦斯、准游击士最高级和二周目战乙女的奖励，再在终章工房补合成缺少的回路。',
    '四つの塔の魔獣宝箱、女王宮のロランス、準遊撃士1級、周回の戦乙女の報酬を確認し、終章の工房で不足分を合成。',
    'Check the four tower monster chests, palace Lorence, top junior bracer rank and NG+ Valkyrie rewards. Synthesize missing quartz at the finale workshop.'),
  row('39',
    '保留通關存檔並開二周目，在終章的封印區畫挑戰戰乙女。順便將這些敵人登錄戰鬥手冊。',
    '保留通关存档并开二周目，在终章的封印区域挑战战乙女。顺便将这些敌人登记进战斗手册。',
    'クリアデータから周回を始め、終章の封印区画で戦乙女を撃破。戦闘手帳の敵情報も登録する。',
    'Start NG+ from clear data and defeat the Valkyries in the sealed area in the finale. Record the enemies for the combat log as well.'),
];

const secondMethods = [
  row('TROPHY_BRAVE_RUSH_COUNT 30',
    '在即時戰鬥花兩格勇氣量表，對敵群發動 Brave Rush。Steam 要 250 次，PS5 要 100 次；遊戲內獎勵最高要 400 次。',
    '在即时战斗花两格勇气量表，对敌群发动 Brave Rush。Steam 要 250 次，PS5 要 100 次；游戏内奖励最高要 400 次。',
    'クイックバトルでブレイブゲージを2消費し、敵集団にブレイブラッシュを使う。Steamは250回、PS5は100回、ゲーム内リワードは最大400回。',
    'In Quick Battles, spend two Brave Gauge segments on a Brave Rush against enemy groups. Steam requires 250, PS5 requires 100, and in-game Rewards go up to 400.'),
  row('TROPHY_ACHIEVE_COMP 2',
    '逐項清空 REWARD 主選單中的四個分類。賭場小遊戲、砍草、打破物件和精準迴避也算。就算已跳戰鬥獎盃，仍要按遊戲內各級門檻補齊。',
    '逐项完成 REWARD 主菜单的四个分类。赌场小游戏、砍草、破坏物件和精准闪避也算。已跳战斗奖杯后，仍要按游戏内各级门槛补齐。',
    'メインメニューREWARDの4分類を埋める。カジノ、草刈り、オブジェ破壊、ジャスト回避も対象。戦闘トロフィー達成後もゲーム内の残りの段階を埋める。',
    'Finish all four sections in REWARD. Include casino games, cutting grass, breakables and perfect dodges. Check milestones still outstanding after the platform trophies unlock.'),
  row('TROPHY_BOOK_NOTE_COMP 9',
    '逐章收齊 14 冊《賭博師傑克》和 12 期《利貝爾通訊》。第 1 章賭場可換《傑克》第 2 冊。第 8 章在王都西街區咖啡館用全套《傑克》換塞姆利亞石。',
    '逐章收齐 14 册《赌博师杰克》和 12 期《利贝尔通讯》。第 1 章赌场可换《杰克》第 2 册。第 8 章在王都西街区咖啡馆用整套《杰克》换塞姆利亚石。',
    '『賭博師ジャック』14巻と『リベール通信』12号を集める。第1章のカジノで第2巻を交換し、第8章の王都西街区の喫茶店で全巻をゼムリアストーンに交換できる。',
    'Collect all 14 Gambler Jack volumes and 12 Liberl News issues. Exchange casino medals for Jack Vol. 2 in Chapter 1. In Chapter 8, trade the full set at the Grancel West Block coffeehouse for Zemurian Ore.'),
  row('TROPHY_KILL_WEISMAN_LV175 37',
    '用通關資料開 New Game+，選擇敵人等級 +75。推到終章並擊倒 Lv. 175 的最終形態。',
    '用通关资料开 New Game+，选择敌人等级 +75。推进终章并击败 Lv. 175 的最终形态。',
    'クリアデータで周回を開始し、敵レベル＋75を選択。終章まで進み、Lv.175の最終形態を倒す。',
    'Start New Game+ from clear data and enable Enemy Level +75. Reach the finale and defeat the level 175 final form.'),
  row('TROPHY_BRACER_LV_MAX 3',
    '目標 450 BP；全流程可取得 452 BP。逐章留存回報和選項前的存檔，第 6 章強化獵兵戰要勝出。',
    '目标 450 BP；全流程可获得 452 BP。逐章保留报告和选择前的存档，第 6 章强化猎兵战要获胜。',
    '目標450BP、最大452BP。報告や選択肢の直前に別枠セーブを残し、第6章の強化猟兵戦に勝つ。',
    'Aim for 450 BP out of the available 452. Keep backups before chapter reports and choices, and win the enhanced jaeger fight in Chapter 6.'),
  row('TROPHY_GET_STRONG_WEAPON 20',
    '第 8 章先交齊賭博師傑克，並依來源查找兩顆塞姆利亞石的位置。取得素材後到工房製作三把武器。',
    '第 8 章先交齐赌博师杰克，并按来源查找两颗塞姆利亚石的位置。获得素材后到工房制作三把武器。',
    '第8章で賭博師ジャックの全巻交換を済ませ、出典で残りのゼムリアストーン2個の入手先を確認。工房で武器を3本作る。',
    'Trade the Gambler Jack set in Chapter 8 and use the guide to locate two more pieces of Zemurian Ore. Use the workshop to craft three weapons.'),
  row('TROPHY_ADVANTAGE_ATTACK_COUNT 26',
    '在即時戰鬥打暈敵人後切換指令戰鬥，觸發先制勇猛攻擊。可先用 Brave Rush 累積暈眩。',
    '在即时战斗打晕敌人后切换指令战斗，触发先制勇猛攻击。可先用 Brave Rush 累积眩晕。',
    'クイックバトルでスタンさせてからコマンドバトルに移行して先制を取る。ブレイブラッシュもスタン蓄積に使える。',
    'Stun an enemy in Quick Battle, then enter Command Battle for a preemptive Brave Attack. Brave Rush helps build stun.'),
  row('TROPHY_SCRAFT_COUNT 24',
    '用亞加特的 Wild Rage 或回復 CP 的支援能力維持戰技周轉，對普通敵群也可使用 S 戰技累積。',
    '用阿加特的 Wild Rage 或回复 CP 的支援能力维持战技循环，对普通敌群也可使用 S 战技累计。',
    'アガットのワイルドレイジやCP回復のサポートで回転を上げ、通常の敵集団にもSクラフトを使う。',
    'Use Agate’s Wild Rage or CP-restoring support abilities to keep CP available. Use S-Crafts on ordinary enemies to build the count.'),
  row('TROPHY_SPOM_KILL_COUNT 32',
    '保留 CP，遇到閃耀波姆時立即用 S 戰技阻止牠逃跑。部分可破壞物也可能出現波姆。',
    '保留 CP，遇到闪耀波姆时立即用 S 战技阻止它逃跑。部分可破坏物也可能出现波姆。',
    'CPを温存し、シャイニングポムには逃走前にSクラフトを撃つ。破壊オブジェから出現することもある。',
    'Keep CP ready and use an S-Craft before a Shining Pom can flee. Some breakable objects can also spawn Poms.'),
  row('TROPHY_PLATINUM 0',
    '完成其他 48 項後，回到清單確認是否仍有灰色條目。尤其留意 Nightmare、Lv. 175 最終形態與全 REWARD 是三個獨立條件。',
    '完成其他 48 项后，回到列表确认是否还有灰色条目。留意 Nightmare、Lv. 175 最终形态和全 REWARD 是三个独立条件。',
    '残り48件を確認。ナイトメア、Lv.175の最終形態、全リワードはそれぞれ別項目。',
    'Unlock the other 48 entries. Check Nightmare, the level-175 final form and the full REWARD list separately.'),
];

const horizonMethods = [
  row('TROPHY3_TBOX_COUNT 14',
    '只把主線各路線區域的 187 箱列入這項。切換范恩、黎恩和凱文路線前核對小計；黑色庭園的箱子另追蹤。',
    '只把主线各路线区域的 187 箱列入这项。切换范恩、黎恩和凯文路线前核对小计；黑色庭园的箱子单独追踪。',
    '本編の各ルートで187個を集める。ヴァン・リィン・ケビンのルート切り替え前に小計を確認し、グリムガルテン分は別に管理。',
    'Count the 187 story-route chests. Check subtotals before switching among Van, Rean and Kevin; track Grim Garten chests separately.'),
  row('TROPHY3_DUAL_ARTS_COUNT 39',
    '在導力器裝上內建雙重魔法的 Arts Driver 或裝相應插件。對照 14 招清單逐項在戰鬥中施放，確認紀錄增量。',
    '在导力器装上内置双重魔法的 Arts Driver 或装对应插件。对照 14 招列表逐项在战斗中施放，确认记录增加。',
    'デュアルアーツ内蔵のアーツドライバか対応プラグインをセット。14種の一覧を見ながら戦闘中に一つずつ使う。',
    'Equip an Arts Driver with a Dual Art or install its plugin. Use each of the 14 spells in battle while checking the count.'),
  row('TROPHY3_ACHIEVE_COMP 1',
    '從主選單打開 ACHIEVEMENT，核對所有一般成就。把 EX 挑戰另外列帳，優先補齊對應金盃的一般目標。',
    '从主菜单打开 ACHIEVEMENT，核对所有普通成就。单独记录 EX 挑战，优先补齐对应金杯的普通目标。',
    'メインメニューのACHIEVEMENTで通常項目を確認。EXは別管理し、ゴールドの対象である通常目標を優先する。',
    'Open ACHIEVEMENT from the main menu and check every standard objective. Track EX challenges separately from the gold trophy requirements.'),
  row('TROPHY3_CONNECT_MAX_COMP 9',
    '有空檔時查看角色連結事件，送禮增加階段。優先用黑色庭園取得的牌補回未看場次，再逐一確認所有角色。',
    '有空档时查看角色连接事件，送礼增加阶段。优先用黑色庭园取得的卡补回没看的场次，再逐一确认所有角色。',
    '自由時間にコネクトイベントを確認し、ギフトで段階を上げる。見逃した回はグリムガルテンのカードを使い、各キャラを照合する。',
    'Check Connection events during free time and use gifts to build stages. Use the Grim Garten cards to catch missed events and verify every character.'),
];

const steelMedal = row('STROPHY_DECORATION',
  '第 5 章起找馬卡洛夫、瑪麗與貝翠絲領獎章，分別核對 100 筆敵人、過半人物筆記及超過 40 件委託。終章向范戴克校長領最後一枚。',
  '第 5 章起找马卡洛夫、玛丽和贝翠丝领奖章，分别核对 100 笔敌人、过半人物笔记与超过 40 件委托。终章向范戴克校长领最后一枚。',
  '第5章以降、マカロフ・メアリー・ベアトリクスから勲章を受け取る。敵100種、人物ノート半数、依頼40件超を確認し、終章でヴァンダイクに話す。',
  'From Chapter 5, speak to Makarov, Mary and Beatrix after recording 100 enemy types, at least half the character notes and over 40 quests. Take the medals to Vandyck in the finale.');

const blackRecords = row('TROPHY2_BLACKBOOK',
  '用通關資料開二周目，依進度收齊五冊《黑色史書》。12 月 31 日在卡雷賈斯二樓交給托馬斯，在後日譚領取並閱讀解讀報告，再完成後續事件。',
  '用通关资料开二周目，按进度收齐五册《黑色史书》。12 月 31 日在卡雷贾斯二楼交给托马斯，在后日谈领取并阅读解读报告，再完成后续事件。',
  'クリアデータで周回を開始して「黒の史書」5冊を回収。12月31日にカレイジャス2階でトマスに渡し、後日譚で解読報告書を読んでイベントを進める。',
  'Collect all five Black Records in NG+. On December 31, give them to Thomas on the Courageous’s second floor. In the epilogue, read the decoding report and follow the resulting encounter.');

const reverieDaydream = row('TROPHY5_COMP_QUEST',
  '打迴廊的強敵取得藍色封印石，回據點解封後看完白日夢。就算主線通關，也要回迴廊補一般篇目；後日談和 DLC 的附加內容另計。',
  '打回廊的强敌获得蓝色封印石，回据点解封后看完白日梦。主线通关后也要回回廊补普通篇目；后日谈和 DLC 的附加内容另计。',
  '回廊の強敵から青の封印石を集め、拠点で解放してエピソードを閲覧。クリア後も通常エピソードを確認し、追加シナリオやDLCは別扱い。',
  'Collect blue sealing stones from strong corridor enemies. Open them at the hub and watch the Daydreams. Check unresolved base episodes after the story; Coda and DLC episodes are separate.');

const arena = row('TROPHY2_ALIGNMENT_COMP',
  '劇情分支和委託的選擇會給不同屬性的點數。推進前記下目前等級，優先補落後的一欄；三項需在同一份遊戲進度都達最高。',
  '剧情分支和委托的选择会给不同属性的点数。推进前记下目前等级，优先补落后的一栏；三项需在同一份游戏进度都达最高。',
  '分岐・依頼の選択で各属性のポイントが変わる。進行前に現在の段階を記録し、低い属性を優先。同じ進行データで3属性を最大まで上げる。',
  'Story and request choices award different alignment points. Track the three levels before advancing and favor the lowest alignment until all three reach the cap on the same file.');

const guides = {
  'sky-fc': { sets: [3264], src: vitaSource, entries: vitaMethods },
  'sky-2nd': { sets: [41962, 42136], src: secondSource, entries: secondMethods },
  horizon: { sets: [38637], src: horizonSource, entries: horizonMethods },
  'cold-steel': { sets: [], src: 'https://steamcommunity.com/sharedfiles/filedetails/?id=2257832132', entries: [steelMedal] },
  'cold-steel-2': { sets: [], src: 'https://www.neoseeker.com/the-legend-of-heroes-trails-of-cold-steel-ii/walkthrough/Epilogue', entries: [blackRecords] },
  reverie: { sets: [], src: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3459460945', entries: [reverieDaydream] },
  'daybreak-2': { sets: [], src: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3749449911', entries: [arena] },
};

export function specificMethod(gameId, key) {
  const guide = guides[gameId];
  if (!guide) return null;
  const psnMatch = /^psn-(\d+)-(\d+)$/.exec(key);
  if (psnMatch && !guide.sets.includes(Number(psnMatch[1]))) return null;
  const match = guide.entries.find(([keys]) => keys.includes(psnMatch?.[2] ?? key));
  const source = gameId === 'sky-2nd' && !match?.[0].includes('TROPHY_BRACER_LV_MAX') ? secondEnglishGuide : guide.src;
  return match ? { tip: match[1], source } : null;
}
