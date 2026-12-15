import { text } from './lore-sources.mjs';

const scSteamGuide = 'https://steamcommunity.com/sharedfiles/filedetails/?id=3786151058';
const scDetailedGuide = 'https://steamcommunity.com/sharedfiles/filedetails/?id=3289483839';
const scEvoGuide = 'https://trocon-syugi.com/sora-sc-evo/';
const thirdSteamGuide = 'https://steamcommunity.com/sharedfiles/filedetails/?id=1583932539';
const thirdChestGuide = 'https://steamcommunity.com/sharedfiles/filedetails/?id=919859226';
const thirdEvoGuide = 'https://trocon-syugi.com/sora-3rd-evo/';
const thirdEvoDoors = 'https://kago.jara-blog.com/sora3_tobira';
const pigeonThread = 'https://steamcommunity.com/app/251290/discussions/0/490125103640543754/';

const row = (keys, hant, hans, ja, en, source) => [keys.split(' '), text(hant, hans, ja, en), source];
const sc = [
  row('FINDPIGEONS', '第 3 章初訪艾爾貝離宮時找 Eggs，再到王都西街區的教堂前找 Golden Toast。第 4 章洛連特第一晚登鐘塔找 Bacon，確認三次對話都計入。',
    '第 3 章初访艾尔贝离宫时找 Eggs，再去王都西街区教堂前找 Golden Toast。第 4 章洛连特第一晚登钟楼找 Bacon，确认三次对话都计入。',
    '第3章、エルベ離宮の初訪問でEggs、王都西街区の礼拝堂前でGolden Toastに話す。第4章ロレント初日の夜は時計塔のBaconを確認。',
    'Speak to Eggs on your first visit to Erbe Royal Villa and Golden Toast outside Grancel Cathedral in Chapter 3. Find Bacon on Rolent’s clock tower on the first night of Chapter 4.', pigeonThread),
  row('FOLLOWANTON', '自第 2 章起按攻略確認安東的各次對話。第 4 章在洛連特接續事件，再於離開洛連特前完成 Diaset’s Secret 的採集與回報。',
    '从第 2 章起按攻略确认安东的各次对话。第 4 章在洛连特接续事件，离开洛连特前完成 Diaset’s Secret 的采集和报告。',
    '第2章以降、攻略に沿ってアントンに都度話す。第4章のロレントで話を進め、街を離れるまでにDiaset’s Secretの依頼を報告。',
    'Follow Anton’s encounters from Chapter 2. Continue his scenes in Rolent and finish the Diaset’s Secret request before leaving the region.', scDetailedGuide),
  row('ALLTREASURETALKS', '取完寶物後再調查一次，讀過空箱訊息才勾除。特別優先核對訓練場、湖畔研究所等限時地圖。',
    '取完宝物后再调查一次，读过空箱消息才勾除。优先核对训练场、湖畔研究所等限时地图。',
    '中身を取った後でもう一度調べ、空箱メッセージを読んでから消し込む。訓練場や湖畔の研究所などの時限マップを優先。',
    'Check each chest off after looting it and then reading its empty-chest message. Prioritize temporary areas such as the training grounds and lakeside lab.'),
  row('ALLFISHING', '第 1 章在飛艇上找羅伊德拿釣竿與手冊。逐章累積魚種；第 8 章拿到後期釣竿後，再依魚餌與地點表補漏。',
    '第 1 章在飞船上找罗伊德拿钓竿与手册。逐章累计鱼种；第 8 章拿到后期钓竿后，再按鱼饵和地点表补漏。',
    '第1章の飛行客船でロイドから竿と手帳を受け取る。各章で魚種を増やし、第8章で竿が揃ったら餌・釣り場の一覧で埋める。',
    'Get the rod and fishing notebook from Lloyd aboard the airliner in Chapter 1. Log fish as you go, then use the Chapter 8 rods and bait chart to fill the gaps.'),
  row('ALLCOOKED', '學得食譜後，每道另做一次並自行勾記。按 68 道食譜核對，在終章無法折返前備齊材料。',
    '学到食谱后，每道再做一次并自行标记。按 68 道食谱核对，终章无法返回前备齐材料。',
    'レシピ習得後に一品ずつ調理して記録。68品の一覧と照合し、終章で引き返せなくなる前に材料を揃える。',
    'Cook each of the 68 recipes at least once after learning it. Keep a checklist and stock up before the finale’s point of no return.'),
  row('FOODKILLS', '第 2 章可回海岸道打弱敵。先削血，再用 Surprise Cookie 或 Perilous Meatballs 等攻擊料理打出最後一擊，累積十隻。',
    '第 2 章可回海岸道打弱敌。先削血，再用 Surprise Cookie 或 Perilous Meatballs 等攻击料理补最后一击，累计十只。',
    '第2章の海岸道などで弱い敵のHPを削り、攻撃料理でとどめを刺す。10体分を積み上げる。',
    'Weaken enemies on Gull Seaside Way in Chapter 2, then finish ten of them with attack food such as Surprise Cookies or Perilous Meatballs.', scDetailedGuide),
  row('MAXBRACERRANK', '用章節清單對照隱藏委託、限時段落與追加 BP。重大選項和限時戰之前另存；回報到 A 級後核對 Steam 成就。',
    '用章节列表核对隐藏委托、限时段落和追加 BP。重要选项及限时战前另存；回报到 A 级后核对 Steam 成就。',
    '章別チャートで隠し依頼・期限・追加BPを確認。重要な選択肢や制限付き戦闘の前に別枠セーブし、A級到達を確認。',
    'Follow the chapter route for hidden requests, deadlines, and bonus BP. Back up before scored choices and timed fights, then verify A rank after reporting.'),
  row('ALLPENGUINS', '完成第 2 章 Missing Guest，打齊石灰岩洞的企鵝。若未跳成就，到托拉特平原道或軍用道找 Grass Hopper 補打一次。',
    '完成第 2 章 Missing Guest，打齐石灰岩洞的企鹅。若未解锁，到托拉特平原道或军用道找 Grass Hopper 补打一次。',
    '第2章の「迷子の捜索」で鍾乳洞のペングーをすべて倒す。未解除ならトラット平原道かソルダート軍用路のGrass Hopperも倒す。',
    'Defeat each penguin type during Chapter 2’s Missing Guest request. If it stays locked, the player guide reports that defeating a Grass Hopper on Tratt Plains or Soldat Army Road can finish the check.'),
  row('GAMBLER', '在盧安賭場拿到撲克四條，再取得二十一點的 21 或拉霸 777。收齊並讀完《賭博師傑克》14 冊，第 2 冊由賭場兌換。',
    '在卢安赌场拿到扑克四条，再取得二十一点的 21 或老虎机 777。收齐并读完《赌博师杰克》14 册，第 2 册由赌场兑换。',
    'ルーアンのカジノでポーカーのフォーカード、さらにブラックジャックの21かスロットの777を出す。景品の第2巻を含む『賭博師ジャック』全14巻を読む。',
    'Get four of a kind in Ruan poker and either 21 in blackjack or 777 on slots. Collect and read all 14 Gambler Jack volumes, including casino prize Vol. 2.', scDetailedGuide),
  row('ALLDOLLKNIGHT', '第 3 章能進卡爾瓦德大使館時，到樓梯中段旁的房間讀完書架的《人偶騎士》22 篇，再繼續調查。',
    '第 3 章能进卡尔瓦德大使馆时，到楼梯中层旁的房间读完书架的《人偶骑士》22 篇，再继续调查。',
    '第3章でカルバード大使館に入れる間に、階段途中の部屋の書架で『人形の騎士』22編を読んでおく。',
    'In Chapter 3, read all 22 Doll Knight entries in the Calvardian Embassy room off the staircase before continuing the investigation.', scDetailedGuide),
  row('RECIPEQUEST', '第 4 章到洛連特的酒館接 Nostalgic Recipe，向雜貨店二樓的 Bloom 問線索，再到酒館隔壁住家找 Rhett、調查書架。把食譜與食材交回酒館。',
    '第 4 章去洛连特酒馆接 Nostalgic Recipe，向杂货店二楼的 Bloom 问线索，再到酒馆隔壁住家找 Rhett、调查书架。把食谱与食材交回酒馆。',
    '第4章にロレントの酒場でNostalgic Recipeを受け、雑貨屋2階でブルームに聞き、酒場隣のレトラ宅の本棚を調べる。レシピと材料を酒場に渡す。',
    'Take Nostalgic Recipe at Rolent’s bar in Chapter 4. Ask Bloom above the general store, then check the bookshelf at Rhett’s place beside the bar. Return with the recipe and ingredients.', 'https://game.midoshiro.com/trails_in_the_sky/sc/4/quests/'),
  row('NOGILBERTLOSS', '三戰都要贏。第 6 章古羅力亞斯甲板的限時戰先另存；第 8 章到盧安觸發隱藏委託，終章再於古羅力亞斯打贏。',
    '三战都要赢。第 6 章古罗力亚斯甲板的限时战先另存；第 8 章去卢安触发隐藏委托，终章再在古罗力亚斯打赢。',
    '第6章のグロリアス甲板、第8章ルーアンの隠し依頼、終章グロリアスの3戦に勝つ。特に第6章の制限付き戦闘は直前に別セーブ。',
    'Win all three Gilbert fights: the timed Glorious deck battle in Chapter 6, the hidden Ruan request in Chapter 8, and the Glorious encounter in the finale. Save before the timed fight.', 'https://steamcommunity.com/sharedfiles/filedetails/?id=1165654312'),
  row('KILLALLBIGMONSTERS', '每地區按告示板及章節清單擊倒通緝魔獸。第 8 章回訪各地和四塔時逐一完成新目標，再推進終章。',
    '每个地区按公告板和章节清单击败通缉魔兽。第 8 章回访各地与四座塔时做完新目标，再推进终章。',
    '掲示板と章別表で各地方の手配魔獣を討伐。第8章の再訪では四輪の塔も回り、新しい対象を倒してから終章へ。',
    'Defeat each region’s wanted monsters using the boards and walkthrough. In Chapter 8, revisit the regions and four towers for new targets before starting the finale.'),
];

const third = [
  row('CLEARSTARDOORS', '在終章深淵底帶蕾恩開星之門 15。其餘門都完成後，到第 6 話黑色方舟的聖堂回收星之門 14。',
    '在终章深渊底带玲开星之门 15。其余门全部完成后，到第 6 话黑色方舟圣堂补星之门 14。',
    '終章の深淵最下部でレンを連れ星の扉15へ。他の扉をすべて終えたら黒の方舟の聖堂で星の扉14を開く。',
    'Bring Renne to Star Door 15 at the bottom of the Abyss. Once the other doors are clear, return to the Black Ark sanctuary for Star Door 14.'),
  row('CLEARMOONDOORS', '逐一查看五扇月之門及其角色需求。月之門 1 有上下兩段，後段也要補，Steam 進度會計到六。',
    '逐一查看五扇月之门及所需角色。月之门 1 有前后两段，后段也要补，Steam 进度会计到六。',
    '月の扉5つを指定メンバーで攻略。月の扉1の前後編を両方終えるとSteamの記録は計6になる。',
    'Visit all five Moon Doors with their required characters. Finish both halves of Moon Door 1 for the six Steam entries.'),
  row('CLEARSUNDOORS CLEARMINIGAMES', '按章節攻略找五扇太陽之門，通過各自的小遊戲。補門前確認要求的隊員，武術大會和問答的最高難度各有額外成就。',
    '按章节攻略找五扇太阳之门，通过各自的小游戏。补门前确认所需队员，武术大会和问答最高难度另有成就。',
    '章別攻略で太陽の扉5つを探して各ミニゲームをクリア。入場メンバーを確認し、闘技場・クイズの最高難度実績も別途狙う。',
    'Find the five Sun Doors and clear their minigames. Check each door’s party requirement and treat the top arena and quiz difficulties as separate goals.'),
  row('CLEARARENA_NIGHTMARE', '終章到深淵第 17 層取得武術大會邀請函，再回太陽之門 3 挑戰 Nightmare，擊敗最後的黑騎士。',
    '终章到深渊第 17 层取得武术大会邀请函，再回太阳之门 3 挑战 Nightmare，击败最后的黑骑士。',
    '終章の深淵17階で招待状を取り、太陽の扉3のナイトメアに挑戦。最後の黒騎士を倒す。',
    'Get the tournament invitation on Abyss B17 in the finale. Enter Sun Door 3 on Nightmare and defeat Schwarzritter.'),
  row('CLEARQUIZ_MANIAC', '第 6 話找到太陽之門 5，依序通過前置題庫，解鎖 Maniac 後完成該難度。',
    '第 6 话找到太阳之门 5，依次通过前置题库，解锁 Maniac 后完成该难度。',
    '第6話の太陽の扉5へ。先に下位の出題モードを攻略し、解放したマニアックをクリア。',
    'Find Sun Door 5 in Chapter 6, clear the preceding quiz tiers, and win the unlocked Maniac round.'),
  row('BEATABYSSBOSSES', '終章進深淵後，在同一次探索連打前三位頭目，中途留在深淵。最後一位出現後再打倒。',
    '终章进深渊后，在同一次探索连打前三位首领，中途留在深渊。最后一位出现后再击败。',
    '終章の深淵で庭園へ戻らず最初の3体を連続撃破し、出現した4体目も倒す。',
    'In the finale, beat the first three Abyss bosses without returning to the garden. Defeat the fourth after it appears.'),
  row('READALLBOOKS', '回隱者庭園後去圖書室逐冊讀完，按章節的 52 冊清單核對。第 2 話回庭園時補讀《Carnelia》。',
    '回隐者庭园后去图书室逐册读完，按章节的 52 册清单核对。第 2 话回庭园时补读《Carnelia》。',
    '隠者の庭園の図書室で52冊の一覧を見て一冊ずつ読む。『カーネリア』は第2話で庭園に戻った際に読む。',
    'Use the 52-book chapter checklist for the Garden library. Read Carnelia when you return to the Garden in Chapter 2.'),
  row('READGILBERTBOOK', '第 6 話回隱者庭園與雪拉扎德交談，拿到並閱讀 From Fat to Fit。',
    '第 6 话回隐者庭园与雪拉扎德交谈，拿到并阅读 From Fat to Fit。',
    '第6話で隠者の庭園に戻り、シェラザードから『肉体改造論』を受け取って読む。',
    'Speak to Scherazard in the Garden in Chapter 6 and read From Fat to Fit.', 'https://www.neoseeker.com/legend-of-heroes-trails-in-the-sky-3rd/walkthrough/Chapter_6'),
  row('SPECIALQUARTZ1 SPECIALQUARTZ2', '在終章向庭園水池領取對應迴路。Fierce Fighter 要滿 300 場戰鬥且零撤退，Flighty Fighter 要撤退至少 300 次。玩家回報可先拿零撤退分支，再讀回領獎前的檔改刷撤退。',
    '在终章向庭园水池领取对应回路。Fierce Fighter 要满 300 场战斗且零撤退，Flighty Fighter 要撤退至少 300 次。玩家反馈可先拿零撤退分支，再读回领奖前的档改刷撤退。',
    '終章に庭園の泉で対象クオーツを受け取る。Fierce Fighterは戦闘300回以上かつ退却0、Flighty Fighterは退却300回以上。前者の取得後、受取前をロードして退却を稼げたという報告あり。',
    'Claim the quartz at the Garden fountain in the finale. Fierce Fighter needs 300 battles with zero retreats; Flighty Fighter needs 300 retreats. Players report unlocking the first, then reloading a pre-reward save to grind the second.'),
  row('CLEARGAME_EASY CLEARGAME_NORMAL CLEARGAME_HARD CLEARGAME_NIGHTMARE', '以目標難度開檔並打完整個終章。直接通過 Nightmare 可一起解鎖較低的三項。',
    '以目标难度开档并打完整个终章。直接通过 Nightmare 可一起解锁较低的三项。',
    '対象難易度で始めて終章をクリア。ナイトメアをクリアすると下位難易度3件も解除。',
    'Start on the target difficulty and finish the finale. Clearing Nightmare also unlocks the three lower difficulty achievements.'),
  row('BEATCASSIUS_NIGHTMARE', '用 Nightmare 存檔到第 6 話擊倒卡西烏斯，重試時維持難度。開場可用凱文的全體防護擋鳳凰烈波。',
    '用 Nightmare 存档到第 6 话击败卡西乌斯，重试时维持难度。开场可用凯文的全体防护挡凤凰烈波。',
    'ナイトメアで第6話のカシウスに勝つ。リトライで戦闘を易しくせず、開幕はケビンの全体防御で鳳凰烈波に備える。',
    'Beat Chapter 6 Cassius on Nightmare without making the battle easier on retry. Open with Kevin’s party-wide guard to cover Phoenix Wave.'),
  row('ALLTREASURETALKS', '進終章前對照逐區清單，拿物後再調查空箱。玩家清單以 246 段空箱訊息為目標，終章深淵與幻影城的箱子不拿來補這項。',
    '进终章前按区域清单核对，拿物后再调查空箱。玩家清单以 246 段空箱消息为目标，终章深渊和幻影城的箱子不用于补这项。',
    '終章の前に地域別リストを照合し、中身を取った箱を再調査。攻略の目安は空箱メッセージ246件で、終章の深淵・幻影城は対象外。',
    'Use the area checklist before the finale and re-examine emptied chests. The player guide targets 246 chest messages and excludes finale Abyss and Phantasmagoria chests.', thirdChestGuide),
];

const scVita = [
  row('1', '依序章主線完成訓練場開頭的事件，領到新型導力器。', '按序章主线完成训练场开头的事件，领取新型导力器。', '序章の訓練場で本編イベントを進め、新型オーブメントを受け取る。', 'Follow the prologue’s training-ground events to receive the new orbment.'),
  row('2 19', '按章節清單查協會告示板與隱藏委託。回報完成項目並核對追加 BP，第 8 章進終章前補各地委託。', '按章节清单查协会公告板与隐藏委托。回报完成项目并核对追加 BP，第 8 章进终章前补各地委托。', '協会掲示板と章別一覧で隠し依頼・追加BPを照合し、報告する。第8章で各地方の依頼を済ませてから終章へ。', 'Check guild boards and the chapter list for hidden requests and bonus BP. Report your work and finish the regional requests in Chapter 8 before the finale.'),
  row('15', '敗北時讀取戰前檔。玩家回報繼承魔獸手冊可能把重試次數帶入下一輪，建議首輪就完成零重試。', '战败时读取战前档。玩家反馈继承魔兽手册可能把重试次数带入下一轮，建议首轮就完成零重试。', '敗北時は戦闘前のデータから再開。魔獣手帳の引き継ぎでリトライ回数も残るとの報告があるため、初回で狙う。', 'Reload a pre-fight save after losses. Aim for zero retries on the first run: a player reports that carrying over the monster notebook can also carry the retry count.'),
  row('16', '以 Normal 以上開檔，接近 90 級時停止非必要戰鬥。萊維和懷斯曼戰經驗值高，戰前另存並預留升等空間。', '以 Normal 以上开档，接近 90 级时停止非必要战斗。莱维和怀斯曼战经验值高，战前另存并预留升级空间。', 'ノーマル以上で開始。Lv.90に近づいたら寄り道戦闘を控え、経験値の多いレーヴェ・ワイスマン戦の前に別枠セーブ。', 'Start on Normal or above. Limit optional battles as you approach Lv. 90 and save separately before Loewe and Weissmann, whose fights award substantial experience.'),
  row('20', '第一次遇見敵人就解析。第 7 章琥珀之塔異空間的閃耀波姆、第 8 章兩種次元蟲和二周目的強化頭目要分開登錄。', '初次遇到敌人就解析。第 7 章琥珀塔异空间的闪耀波姆、第 8 章两种次元虫与二周目的强化首领要分开登记。', '初遭遇で解析。第7章の琥珀の塔・異空間のシャイニングポム、第8章の2種の次元蟲、周回の強化ボスを個別に登録。', 'Analyze enemies on first encounter. Record the Amber Tower otherworld Shining Pom, both Chapter 8 dimensional insect entries, and the NG+ enhanced bosses separately.'),
  row('21 32', '終章讓喬絲特、穆拉和尤莉亞加入後也逐人檢查。按目標把全員插槽升到第三階，或在另一檔練到全員至少 90 級。', '终章让乔丝特、穆拉和尤莉亚加入后也逐人检查。按目标把全员插槽升到第三阶，或在另一档练到全员至少 90 级。', '終章に加入するジョゼット・ミュラー・ユリアも確認。条件に応じ、全員のスロットを3段目まで上げるか、別データで全員Lv.90まで育成。', 'Include Josette, Mueller, and Julia after they join in the finale. Upgrade everyone’s slots to tier three, or reach Lv. 90 with every member on the leveling file.'),
  row('22', '終章輪替上場隊員，逐一查狀態頁的習得戰技。把未取得最後一招的角色升等，並把練等檔與低等通關分開。', '终章轮换出战队员，逐一查状态页的习得战技。把没取得最后一招的角色升级，把练级档与低等级通关分开。', '終章で編成を入れ替えながら各キャラの習得クラフトを確認。残りはレベルを上げて取得し、低レベルクリアとは別のデータで進める。', 'Rotate the finale roster and check each character’s learned Crafts in the status menu. Level anyone still missing a Craft separately from the low-level clear.'),
  row('24 28', '同一輪讀齊《賭博師傑克》和《利貝爾通訊》。第 8 章可在盧安賭場補傑克第 1 至 10 冊，讀完再交王都咖啡館。終章把居住區的資料結晶 Z 交給拉賽爾製作武器。', '同一轮读齐《赌博师杰克》和《利贝尔通讯》。第 8 章可在卢安赌场补杰克第 1 至 10 册，读完再交王都咖啡馆。终章把居住区的数据结晶 Z 交给拉赛尔制作武器。', '同一周で『賭博師ジャック』と『リベール通信』を読了。第8章にカジノでジャック1〜10巻を補い、読んでから王都の喫茶店へ。終章は居住区画のデータクリスタルZをラッセルに届けて武器を作る。', 'Read all Gambler Jack and Liberl News issues on one run. In Chapter 8, use Ruan casino prizes for missing Jack volumes 1–10, then read them before the Grancel trade. Bring the residential district’s Data Crystal Z to Russell in the finale to craft the weapon.'),
  row('25', '先核對古羅力亞斯魔獸寶箱內的三種迴路，並釣瓦雷利亞湖的湖主 Dynatrad 取得天王鈴，再查工房缺項。', '先核对古罗力亚斯魔兽宝箱内的三种回路，并钓瓦雷利亚湖的湖主 Dynatrad 取得天王铃，再查工房缺项。', 'グロリアスの魔獣宝箱3種とダイナトラードの天王鈴を回収してから、工房の合成リストで不足を調べる。', 'Collect the three quartz from Glorious monster chests and the quartz reward from catching Dynatrad, then check the workshop for any missing entries.'),
  row('26', '逐章買料理並學食譜，第 6 章去瓦雷利亞湖前先到霧降峽谷山小屋拿料理，並核對委託與寶箱的食譜。', '逐章买料理并学食谱，第 6 章去瓦雷利亚湖前先到雾降峡谷山小屋拿料理，并核对委托与宝箱的食谱。', '購入・宝箱・依頼報酬でレシピを集める。第6章は湖畔に行く前に霧降り峡谷の山小屋の料理も回収。', 'Learn recipes from shops, requests, and chests. In Chapter 6 get the dish from the Nebel Valley cabin before leaving for Valleria Lake.'),
  row('27', '預先收齊釣竿，第 8 章可回各地補完 26 種。照魚種表用對應釣竿和餌，並從釣魚筆記逐一核對。', '预先收齐钓竿，第 8 章可回各地补完 26 种。按鱼种表用对应钓竿与饵，从钓鱼笔记逐一核对。', '竿を確保したうえで第8章に各地を回り、26種を補完。対応する竿・餌を使い釣り手帳で確認。', 'Gather the rods in advance. In Chapter 8, revisit fishing spots to finish the 26 species, using the species guide for rod and bait combinations.'),
  row('29', '開箱後勾記。優先清完第 8 章回不去的訓練場、湖畔研究所和舊空賊砦，終章留心古羅力亞斯的魔獸箱。', '开箱后勾记。优先清完第 8 章回不去的训练场、湖畔研究所与旧空贼据点，终章留心古罗力亚斯的魔兽箱。', '開封で記録。第8章に戻れないル＝ロックル、湖畔の研究所、旧空賊砦を優先し、終章のグロリアスの魔獣箱も確認。', 'Check chests off when opened. Prioritize Le Locle, the lakeside lab, and the former sky bandit stronghold, which Chapter 8 cannot recover. Include the finale Glorious monster chests.'),
  row('40', '翡翠之塔異空間留一台會反覆詠唱的 Guard Minion。利用刻耀珠或妨害 4 打斷，卸下高攻擊武器以免太早擊倒。', '翡翠塔异空间留一台会反复咏唱的 Guard Minion。用刻耀珠或妨害 4 打断，卸下高攻击武器以免过早击败。', '翡翠の塔・異空間のガードミニオンに刻耀珠か妨害4で駆動解除。武器を外せば倒す前に回数を稼げる。', 'Interrupt a casting Guard Minion in the Jade Tower otherworld with the appropriate Impede quartz. Unequip a strong weapon to keep it alive for repeat casts.'),
  row('42', '在洛連特或王都下水道等地找八敵同場的魔獸寶箱，先準備 CP，用奧利維爾或約書亞的範圍 S 戰技一次擊倒。', '在洛连特或王都下水道等地找八敌同场的魔兽宝箱，先准备 CP，用奥利维尔或约书亚的范围 S 战技一次击败。', 'ロレント・王都地下水路などの8体出る魔獣箱を利用。CPを準備してオリビエかヨシュアの範囲Sクラフトで同時に倒す。', 'Find an eight-enemy monster chest in Rolent or Grancel sewers. Build CP and finish all eight with one wide S-Craft from Olivier or Joshua.'),
  row('43', '第 4 章開頭由約書亞和喬絲特出戰。進空賊砦戰前另存並把穆拉打倒，再回主線。', '第 4 章开头由约书亚与乔丝特出战。进空贼据点战前另存并打败穆拉，再回主线。', '第4章冒頭、空賊砦でヨシュアとジョゼットがミュラーに挑む前に別枠にセーブし、勝利してから進む。', 'Save before the Chapter 4 sky bandit stronghold fight. Defeat Mueller with Joshua and Josette before proceeding.'),
  row('44 45 46 47 48 49 50 51', '二周目選 Hard 以上。打布盧布蘭帶克蘿賽或奧利維爾，打瓦爾特帶陣、露西歐拉帶雪拉扎德、蕾恩帶緹妲；萊維前升 A 級。要打強化懷斯曼，沿途先打齊強化執行者並逐一解析。',
    '二周目选 Hard 以上。打布卢布兰带克洛赛或奥利维尔，瓦尔特带阵、露西欧拉带雪拉扎德、玲带提妲；莱维前升 A 级。要打强化怀斯曼，沿途先打齐强化执行者并逐一解析。',
    '周回でハード以上。ブルブランはクローゼかオリビエ、ヴァルターはジン、ルシオラはシェラザード、レンはティータを編成。レーヴェ前にA級へ。強化ワイスマンを狙う周で強化執行者全員を倒し、解析も行う。',
    'Play NG+ on Hard or above. Bring Kloe or Olivier for Bleublanc, Zin for Walter, Scherazard for Luciola, and Tita for Renne. Reach A rank before Loewe. Defeat all enhanced Enforcers on the way to the enhanced Weissmann and analyze them as you go.'),
];

const thirdVita = [
  row('1 2', '以凱文推進主線至第 7 話，兩招分別在劇情事件後習得，聖槍在煉獄。用戰技列表確認。', '以凯文推进主线至第 7 话，两招分别在剧情事件后习得，圣枪在炼狱。用战技列表确认。', 'ケビンの本編を第7話まで進める。2つはイベント習得で、聖槍ウルは煉獄。', 'Follow Kevin’s story through Chapter 7. The spear Crafts are story unlocks; he learns the holy spear in Purgatory.'),
  row('15', '另開 Normal 以上的低等檔，避免在深淵刷頭目和後期怪。進幻影城前核對所有隊員都在 140 級以下（含 140），給終戰經驗留空間。', '另开 Normal 以上的低等级档，避免刷深渊和后期怪。进幻影城前核对所有队员不超过 140 级，给最终战经验留空间。', 'ノーマル以上の低レベル用データを作り、深淵のボスや終盤の稼ぎを避ける。幻影城前に全員Lv.140以下を確認し、終盤の経験値分も見込む。', 'Keep a Normal-or-higher low-level save. Skip Abyss boss grinding and check all party members before Phantasmagoria, leaving room below Lv. 140 for the final battles.'),
  row('18', '遇門先調查以開傳送，按角色與道具條件回來補月、星、太陽三類。進幻影城前逐一核對已看過的事件與分段。', '遇门先调查以开传送，按角色与道具条件回头补月、星、太阳三类。进幻影城前逐一核对已看的事件和分段。', '扉を調べて転移先を確保し、指定の仲間・アイテムを揃えて月・星・太陽を巡る。幻影城前に閲覧済みと前後編を確認。', 'Activate doors for return travel, then revisit Moon, Star, and Sun Doors with the required party or items. Check that all segments were viewed before Phantasmagoria.', thirdEvoDoors),
  row('19', '首次遇敵就解析，特別留意序章船上及煉獄。二周目另登錄強化守護者和裏武術大會的雅里安洛德。', '初次遇敌就解析，特别留意序章船上和炼狱。二周目再登记强化守护者与里武术大会的亚莉安赫德。', '初遭遇でアナライズし、序章の船内と煉獄に注意。周回では強化守護者と裏武術大会のアリアンロードも登録。', 'Analyze on first encounter, paying special attention to the prologue ship and Purgatory. In NG+, record the enhanced guardians and Arianrhod from the arena.'),
  row('21', '在同一輪領取記憶之門授予的 S 戰技，再升等讓每位隊員學齊一般戰技。玩家回報門的 S 戰技在周回會消失。', '在同一轮领取记忆之门授予的 S 战技，再升级让每位队员学齐普通战技。玩家反馈门的 S 战技在周回会消失。', '扉報酬のSクラフトを同じ周で取得し、全員を育ててレベル習得分も埋める。扉報酬のSクラフトは周回で消えるとの報告あり。', 'Claim door-awarded S-Crafts and level all characters for their remaining Crafts in the same run. The player guide reports that door-awarded S-Crafts are lost when starting NG+.'),
  row('23', '到第七星層的深淵擊倒頭目取塞姆利亞石，再回庭園向賽雷斯特製作。想另開第四位頭目時，前三位要連戰且中途不回庭園。', '去第七星层的深渊击倒首领取塞姆利亚石，再回庭园找塞雷斯特制作。想解锁第四位首领时，前三位要连战且中途不回庭园。', '第七星層の深淵のボスでゼムリアストーンを取り、庭園でセレストに作成を依頼。4体目を出すには最初の3体を庭園に戻らず倒す。', 'Defeat an Abyss boss for Zemurian Ore and ask Celeste to craft in the Garden. For the fourth boss, beat the first three without returning to the Garden.'),
  row('24 25', '逐層核對工房、寶箱、門的報酬和場景可互動物。先查缺漏再進幻影城；料理成就要登錄食譜，迴路則按取得種類算。', '逐层核对工房、宝箱、门的奖励和场景可互动点。先查缺漏再进幻影城；料理成就登记食谱，回路按获得种类统计。', '各層で工房、宝箱、扉報酬、調べられる料理を確認。幻影城前にレシピと入手したクオーツの種類を照合。', 'Check workshops, chests, door rewards, and interactive spots. Before Phantasmagoria, check learned recipes and acquired quartz types separately.'),
  row('26', '每話開始就回隱者庭園收書架發光點。第 6 話再找雪拉扎德，鏡之藏身處完成後看東側書架；終章也回東側領新刊。', '每话开始就回隐者庭园收书架发光点。第 6 话再找雪拉扎德，镜之藏身处完成后查看东侧书架；终章也回东侧领新刊。', '各話の開始時に庭園の発光する本棚を調べる。第6話はシェラザードと会話し、鏡の隠れ家後に東の本棚へ。最終話も東の本棚を確認。', 'Collect the glowing bookshelf entries at each chapter transition. In Chapter 6, also speak to Scherazard and check the east shelf after the mirror hideout. Check the east shelf again in the finale.'),
  row('27', '序章遊輪與煉獄在離開前開完。另查飛船、月之門 2 和星之門 6 的箱子，再進幻影城。', '序章游轮与炼狱在离开前开完。另查飞船、月之门 2 和星之门 6 的箱子，再进幻影城。', '序章のルシタニア号と煉獄は退出前に開封。アルセイユ内、月の扉2、星の扉6も確認して幻影城へ。', 'Open all chests on the prologue liner and in Purgatory before leaving. Check the airship, Moon Door 2 and Star Door 6 on the way to Phantasmagoria.'),
  row('30', '終章在深淵等高等區換人練到全員 140 級。先複製存檔，保留適用於低等通關的進度。', '终章在深渊等高等级区换人练到全员 140 级。先复制存档，保留低等级通关所用进度。', '終章の深淵などで仲間を入れ替えて全員をLv.140まで育てる。低レベル用のセーブは別に残す。', 'Rotate the roster through late-game areas such as the Abyss until every member is Lv. 140. Keep a separate file for the level-capped clear.'),
  row('38', '第 6 話艾爾貝周遊道找會詠唱的 Talos。裝備絕耀珠、卸下高傷害武器，讓敵人重複詠唱並打斷。', '第 6 话艾尔贝周游道找会咏唱的 Talos。装备绝耀珠、卸下高伤害武器，让敌人重复咏唱并打断。', '第6話のエルベ周遊道でスードルード・タロスと戦い、絶耀珠を付けて武器を外す。詠唱と駆動解除を繰り返す。', 'Fight the casting Talos in Chapter 6 on the Erbe Scenic Route. Equip interrupt quartz and remove high-damage weapons to repeat the interruption.'),
  row('40', '第 2 話王城前的強制戰或第三星層金之道可遇八敵。存滿 CP，讓莉絲或約書亞用全體 S 戰技一次擊倒。', '第 2 话王城前的强制战或第三星层金之道可遇八敌。攒足 CP，让莉丝或约书亚用全体 S 战技一次击败。', '第2話の王城前の強制戦、または第三星層の金の道で敵8体を探す。CPをため、リースかヨシュアの全体Sクラフトで同時撃破。', 'Find eight enemies in the Chapter 2 castle encounter or on the Golden Road. Fill CP, then finish the group with Ries or Joshua’s all-target S-Craft.'),
  row('41', '帶喬絲特開太陽之門 1，射擊關卡可從簡單難度開始。先擊破逼近的敵人，完成時保留至少一半 HP。', '带乔丝特开太阳之门 1，射击关卡可从简单难度开始。先击破逼近的敌人，完成时保留至少一半 HP。', 'ジョゼットを連れて太陽の扉1へ。イージーでも可。接近する敵を優先して撃ち、HPを半分以上残す。', 'Bring Josette to Sun Door 1. Easy is valid. Prioritize approaching enemies and finish the shooting stage with at least half your HP.'),
  row('42', '打到太陽之門 2 釣魚的最後一輪。用 Marine Star 配小蝦先釣可作餌的大魚，再換三叉竿與這些魚衝 1,500 分。', '打到太阳之门 2 钓鱼最后一轮。用 Marine Star 配小虾先钓可做饵的大鱼，再换三叉竿与这些鱼冲 1,500 分。', '太陽の扉2の最終戦でマリンスターとコエビでシヴァスを確保。トライデントに替えてシヴァスを餌に高得点の大物を狙う。', 'Reach the last round of Sun Door 2. Use Marine Star and shrimp to catch fish for bait, then switch to the trident rod and use those fish to aim for 1,500.'),
  row('43', '拿深淵的邀請函後回太陽之門 3，選裏武術大會的 Nightmare 並打完。首輪可先解這項，二周目再開追加對手。', '拿深渊邀请函后回太阳之门 3，选择里武术大会的 Nightmare 并打完。首轮可先解这项，二周目再开追加对手。', '深淵で招待状を拾い、太陽の扉3で裏武術大会のナイトメアを選択して勝つ。初周で通常分、周回で追加戦を狙える。', 'Collect the Abyss invitation and win Sun Door 3’s Nightmare arena. You can clear this first, then challenge the extra opponent in NG+.'),
  row('44', '在太陽之門 4 的後半對傑克。留好牌再加注，五輪內結束；卡關時可用小遊戲敗北後的難度調整。', '在太阳之门 4 的后半对战杰克。留好牌再加注，五轮内结束；卡关时可用小游戏战败后的难度调整。', '太陽の扉4後半のジャック戦で好手にレイズし、5ラウンド以内に勝つ。苦戦時は敗北後のミニゲーム難度調整も利用可。', 'In the second half of Sun Door 4, raise with strong hands to beat Jack within five rounds. Use the minigame’s post-loss difficulty adjustment if needed.'),
  row('45', '在太陽之門 5 選問答難度，一關一關解鎖，解鎖 Maniac 後提高答對率，結算時確認達 Rank 1。', '在太阳之门 5 选择问答难度，逐关解锁，解锁 Maniac 后提高答对率，结算时确认达 Rank 1。', '太陽の扉5のクイズ難度を順に解放し、マニアックで正答を重ねて結果のRank 1を狙う。', 'Work through the quiz tiers at Sun Door 5 and aim for a Rank 1 result on Maniac.'),
  row('46 47 48 49 50', '二周目開 Hard 以上。第 6 話四個守護者都可用艾絲蒂爾觸發強化版；開打前看有沒有強化演出，同一輪擊倒並解析四位。', '二周目开 Hard 以上。第 6 话四位守护者均可用艾丝蒂尔触发强化版；开打前确认强化演出，同一轮击倒并解析四位。', '周回でハード以上。第6話はエステルを入れると4人すべての強化版を出せる。演出を確認して同じ周で全員を解析・撃破。', 'Start NG+ on Hard or above. Estelle qualifies for all four enhanced guardian fights in Chapter 6. Verify the enhanced effect, then analyze and defeat all four in that run.'),
  row('51', '二周目第 6 話打倒黑騎士後，在離開地圖前撿鐵騎隊之證。持證進 Nightmare 裏武術大會，在末戰選擇追加對手雅里安洛德並擊倒。', '二周目第 6 话击败黑骑士后，在离开地图前捡铁骑队之证。持证进入 Nightmare 里武术大会，在末战选择追加对手亚莉安赫德并击败。', '周回の第6話で黒騎士を倒し、マップを離れる前に鉄騎隊の証を拾う。裏武術大会ナイトメアの最終戦で「はい」を選び、アリアンロードを倒す。', 'After the Black Knight in Chapter 6 of NG+, pick up the Ironblood Knights proof before leaving the map. At the Nightmare arena finale, accept the extra Arianrhod fight and win.'),
];

const commonVita = [
  row('3879:0 4483:0', '先完成其餘獎盃，保留首輪的終章存檔以補累計項目，再用二周目處理強化戰。', '先完成其余奖杯，保留首轮的终章存档补累计项目，再用二周目处理强化战。', '残りのトロフィーを取得する。累計項目は初周の終盤データ、強化戦は周回データを用意。', 'Earn the other trophies. Keep a late first-run save for cumulative objectives and use NG+ for enhanced fights.'),
  row('3879:13 3879:14 4483:12 4483:13', '在較早且短的章或星層挑戰。分開留存戰前檔；有隊員倒下或撤退時，讀回本章入口或戰前重打。', '在较早且短的章节或星层挑战。单独保留战前档；有队员倒下或撤退时，读回本章入口或战前重打。', '短い章・星層で狙い、戦闘前に別枠セーブ。戦闘不能や退却が発生したら開始時か戦闘前のデータから再開。', 'Use a short early chapter or plane. Save before battles and reload if a knockout or retreat would break the relevant counter.'),
  row('4483:14', '頭目戰前另存。戰敗後讀檔，整輪避免用戰敗選單的重新戰鬥。', '首领战前另存。战败后读档，整轮避免用战败菜单的重新战斗。', 'ボスの前に別枠セーブし、全滅後はリトライを選ばずロードする。', 'Keep a backup before bosses. If the party wipes, reload it instead of choosing Retry.'),
  row('3879:23 4483:22', '按手冊屬性需求配好迴路，將未用過的法術逐項配出並在戰鬥中施放。可在同一個有工房的據點換裝測試。', '按手册属性需求配置回路，将没用过的魔法逐项配出并在战斗中施放。可在同一个有工房的据点换装测试。', '手帳の属性値を参照してクオーツを組み替え、未使用のアーツを戦闘で一つずつ発動。工房のある拠点を使うと便利。', 'Use notebook element requirements to build each outstanding Art and actually cast it in battle. Work near a hub where you can adjust your equipment.'),
  row('4483:20', '用庭園的強化功能按角色逐一升級所有插槽，等最後幾位隊員加入後再對完整名單。', '用庭园的强化功能逐一升级所有角色的插槽，等最后几位队员加入后再核对完整名单。', '庭園で各キャラのスロットを強化し、最後の仲間が揃ってから全員分を照合。', 'Use the Garden to upgrade each character’s slots. Audit the full roster once the last members join.'),
  row('3879:30 4483:28', '終章先另存，用工房換掉剩餘晶片或賣多餘道具，確認當下持有 100 萬米拉，解鎖後可讀檔還原。', '终章先另存，用工房换掉剩余晶片或卖多余物品，确认当前持有 100 万米拉，解锁后可读档还原。', '終章で別保存し、余ったセピスや装備を売って所持ミラを100万まで増やす。解除後は売却前のデータへ戻せる。', 'Save first, then sell spare sepith or gear until your current balance reaches one million mira. After the unlock, you can reload the pre-sale save.'),
  row('3879:31 4483:29', '保留同一個進度，查看遊戲內存檔的計時。SC 要超過 100 小時，the 3rd 要超過 50 小時。', '保留同一进度，查看游戏内存档的计时。SC 要超过 100 小时，the 3rd 要超过 50 小时。', '同じ進行データを進め、セーブのプレイ時間を確認。SCは100時間超、the 3rdは50時間超。', 'Keep progressing on a single file and check the in-game playtime. SC requires over 100 hours; the 3rd requires over 50.'),
  row('3879:38 4483:36', '從敵人背後接觸，確認實際出現先制或奇襲。可趁前期清圖累積，避開會在接觸前逃走的弱敵。', '从敌人背后接触，确认实际出现先制或奇袭。可在前期清图时累计，避开接触前就逃走的弱敌。', '背後から接触して先制・奇襲の表示を確認。序盤の探索から積み上げ、接触前に逃げる敵は避ける。', 'Enter encounters from behind and verify the advantage or surprise indicator. Build the counter during early exploration.'),
  row('3879:39 4483:37', '累積足夠 CP 後從行動順序用 S-Break 插隊，和普通戰技分開記。遇到免 CP 的回合獎勵可趁機再用。', '累计足够 CP 后从行动顺序用 S-Break 插队，与普通战技分开记。遇到免 CP 的回合奖励可趁机再用。', 'CPをためて行動順への割り込みでSブレイクを発動。通常クラフトは別扱い。消費なしのターンボーナスも活用。', 'Spend CP to interrupt turn order with S-Breaks, and track those separately from ordinary Crafts. Take advantage of zero-CP turns when available.'),
  row('3879:41 4483:39', '先存檔並備全體回復。讓全隊低血至戰鬥音樂切換，再把隊員血量拉起來，直到切回原本的音樂。', '先存档并备全体回复。让全队低血至战斗音乐切换，再把队员血量拉起来，直到恢复原来的音乐。', '事前にセーブし全体回復を用意。味方のHPが低くBGMが変わった状態から回復し、曲を元に戻す。', 'Save and prepare party-wide healing. Let HP fall until the battle music changes, then heal the party until the regular music returns.'),
  row('3879:33 3879:34 3879:35 3879:36 3879:37 4483:31 4483:32 4483:33 4483:34 4483:35', '要補勝場可反覆打弱敵；要補擊倒數就選多敵編成。留用同一進度並查看遊戲內戰績，確認哪一個數值在增加。', '补胜场可反复打弱敌；补击倒数就选多敌队伍。使用同一进度并查看游戏内战绩，确认哪项数值在增加。', '勝利数は弱い敵、撃破数は多数編成で稼ぐ。同じ進行で手帳を見て対象の数値が増えたか確認。', 'Fight weak encounters for wins and larger groups for kills. Keep the same save and check which number increases in the battle record.'),
];

const story = text('依逐章攻略推進主線，完成條件指定的段落。離開本章前核對限時收集並保留獨立檔位。',
  '按逐章攻略推进主线，完成条件指定的段落。离开本章前核对限时收集并保留单独存档。',
  '章別攻略に沿って指定区間を進める。章を移る前に時限収集を確認し、別枠にセーブ。',
  'Follow the chapter walkthrough through the named story segment. Before moving on, check missables and keep a separate save.');
const hard = text('依條件從 Hard 或 Nightmare 開檔並維持難度到結局。戰前另存，失敗時用存檔調整隊伍。',
  '按条件从 Hard 或 Nightmare 开档并维持难度到结局。战前另存，失败时用存档调整队伍。',
  '条件に合わせてハードかナイトメアで始め、難易度を維持してクリア。戦闘前に別枠保存して編成を調整できるようにする。',
  'Start on the required Hard or Nightmare setting and keep it through the ending. Save ahead of major fights so you can adjust your party.');

export function originalSkyMethod(gameId, key) {
  const isSc = gameId === 'sky-sc';
  if (!isSc && gameId !== 'sky-3rd') return null;
  const ps = /^psn-(3879|4483)-(\d+)$/.exec(key);
  if (!ps && key.startsWith('psn-')) return null;
  const source = ps ? (isSc ? scEvoGuide : thirdEvoGuide) : (isSc ? scSteamGuide : thirdSteamGuide);
  const rows = ps ? (isSc ? scVita : thirdVita) : (isSc ? sc : third);
  const match = rows.find(([keys]) => keys.includes(ps ? ps[2] : key))
    ?? (ps && commonVita.find(([keys]) => keys.includes(`${ps[1]}:${ps[2]}`)));
  if (match) return { tip: match[1], source: match[2] ?? source };
  const storyTrophy = ps
    ? Number(ps[2]) >= 3 && Number(ps[2]) <= (isSc ? 12 : 11)
    : /^CLEAR(?:PROLOGUE|CHAPTER\d)$/.test(key);
  if (storyTrophy) {
    return { tip: story, category: 'chapters', source };
  }
  if (ps && (isSc ? ['17', '18'] : ['16', '17']).includes(ps[2])) return { tip: hard, source };
  return null;
}

export const originalSkyDiscussions = {
  'sky-sc': [
    [pigeonThread, text('玩家分享三隻鴿子的時間與位置，也討論鐘塔上怎樣接近 Bacon。', '玩家分享三只鸽子的时间和位置，也讨论怎么在钟楼接近 Bacon。', '3羽の出現時期・場所と、時計塔でBaconに話すコツ。', 'Players share the pigeons’ time windows and how to approach Bacon at the clock tower.')],
    ['https://www.reddit.com/r/Falcom/comments/wfc6z4/', text('玩家對照賭場兩項判定、四條牌型與書籍進度。', '玩家核对赌场两项判定、四条牌型和书籍进度。', 'カジノ条件、フォーカード、書物の進捗を照合するスレッド。', 'Players compare casino triggers, four of a kind, and book tracking.')],
    ['https://steamcommunity.com/app/251290/discussions/0/490125737456281601/', text('第 6 章限時戰討論，玩家分享攻擊料理與導力魔法打法。', '第 6 章限时战讨论，玩家分享攻击料理与导力魔法打法。', '第6章の制限付き戦闘で攻撃料理・アーツを使うプレイヤーの手順。', 'Players discuss attack-food and Arts tactics for the timed Chapter 6 battle.')],
  ],
  'sky-3rd': [
    [thirdSteamGuide + '#comments', text('玩家留言回報跨存檔補讀書籍，以及同一輪靠讀檔取得兩個撤退分支。', '玩家评论反馈跨存档补读书籍，以及同一轮靠读档取得两个撤退分支。', 'コメント欄に別セーブを使った読書の補完と退却分岐の両取りの報告。', 'Comments report book cleanup across saves and obtaining both retreat outcomes by reloading.')],
    ['https://www.yukkun20.com/index.php/news/26379/', text('Vita 玩家逐項記錄先制攻擊與詠唱打斷的計數方式。', 'Vita 玩家逐项记录先制攻击和咏唱打断的计数方式。', 'Vitaでの先制攻撃と駆動解除のカウントに関するプレイ検証。', 'Vita player testing of advantage attacks and cast interrupts.')],
  ],
};

const scConditions = {
  FINDPIGEONS: ['找到三隻鴿子 Eggs、Golden Toast 與 Bacon。', '找到三只鸽子 Eggs、Golden Toast 与 Bacon。', '3羽のハト、Eggs・Golden Toast・Baconを見つける。'],
  FOLLOWANTON: ['追蹤安東在利貝爾各地的事件並完成他的故事。', '追踪安东在利贝尔各地的事件并完成他的故事。', 'リベール各地でアントンを追い、彼のイベントを完了。'],
  ALLTREASURETALKS: ['開啟寶箱並讀取空箱訊息。', '开启宝箱并读取空箱消息。', '宝箱を開けて空箱メッセージも読む。'],
  ALLFISHING: ['完成利貝爾的釣魚收集。', '完成利贝尔的钓鱼收集。', 'リベールの魚の収集を達成。'],
  ALLCOOKED: ['把食譜上的料理全部做過一次。', '把食谱上的料理全部做过一次。', 'レシピ帳の料理をすべて作る。'],
  FOODKILLS: ['用攻擊料理擊倒十隻敵人。', '用攻击料理击倒十只敌人。', '攻撃料理で敵10体を倒す。'],
  MAXBRACERRANK: ['取得最高遊擊士階級。', '取得最高游击士等级。', '遊撃士の最高ランクに達する。'],
  ALLPENGUINS: ['擊倒所有計入的企鵝系敵人。', '击倒所有计入的企鹅系敌人。', '対象となるペングー系の敵をすべて倒す。'],
  GAMBLER: ['讀完《賭博師傑克》並達成指定賭場戰績。', '读完《赌博师杰克》并达成指定赌场战绩。', '『賭博師ジャック』を読了し、カジノで指定の成績を残す。'],
  ALLDOLLKNIGHT: ['讀完《人偶騎士》全篇。', '读完《人偶骑士》全篇。', '『人形の騎士』の全編を読む。'],
  RECIPEQUEST: ['完成尋找懷舊食譜的 Nostalgic Recipe 委託。', '完成寻找怀旧食谱的 Nostalgic Recipe 委托。', '懐かしのレシピを探すNostalgic Recipeを達成。'],
  NOGILBERTLOSS: ['與基爾巴特交戰時全數獲勝。', '与基尔巴特交战时全部获胜。', 'ギルバートとの戦闘にすべて勝利。'],
  KILLALLBIGMONSTERS: ['擊倒所有通緝魔獸。', '击倒所有通缉魔兽。', '手配魔獣をすべて倒す。'],
};

const thirdConditions = {
  CLEARSTARDOORS: ['通過全部星之門。', '通过全部星之门。', '星の扉をすべてクリア。'],
  CLEARMOONDOORS: ['通過全部月之門的劇情段落。', '通过全部月之门的剧情段落。', '月の扉の全エピソードをクリア。'],
  CLEARSUNDOORS: ['通過全部太陽之門。', '通过全部太阳之门。', '太陽の扉をすべてクリア。'],
  CLEARARENA_NIGHTMARE: ['以 Nightmare 通過裏武術大會。', '以 Nightmare 通过里武术大会。', '裏武術大会をナイトメアでクリア。'],
  CLEARQUIZ_MANIAC: ['以 Maniac 通過問答遊戲。', '以 Maniac 通过问答游戏。', 'クイズをマニアックでクリア。'],
  CLEARMINIGAMES: ['以任意難度通過所有小遊戲。', '以任意难度通过所有小游戏。', 'すべてのミニゲームを任意の難易度でクリア。'],
  BEATABYSSBOSSES: ['擊倒深淵所有頭目。', '击倒深渊所有首领。', '深淵のボスをすべて撃破。'],
  READALLBOOKS: ['讀完隱者庭園圖書室的書籍。', '读完隐者庭园图书室的书籍。', '隠者の庭園の図書室の本をすべて読む。'],
  READGILBERTBOOK: ['讀到一本令人想忘掉的書。', '读到一本令人想忘掉的书。', '忘れたくなるような本を読む。'],
  SPECIALQUARTZ1: ['獲得勇戰分支的特殊迴路。', '获得勇战分支的特殊回路。', '勇敢に戦った報酬の特殊クオーツを入手。'],
  SPECIALQUARTZ2: ['獲得撤退分支的特殊迴路。', '获得撤退分支的特殊回路。', '退却の記録に対応する特殊クオーツを入手。'],
  BEATCASSIUS_NIGHTMARE: ['以最高難度擊敗卡西烏斯。', '以最高难度击败卡西乌斯。', '最高難度でカシウスを撃破。'],
  ALLTREASURETALKS: ['在終章前調查足夠的空箱訊息。', '在终章前调查足够的空箱消息。', '最終章に入る前に空箱メッセージを必要数確認。'],
};

export function originalSkyCondition(gameId, id, locale) {
  if (gameId !== 'sky-sc' && gameId !== 'sky-3rd') return undefined;
  const language = ['zh-Hant', 'zh-Hans', 'ja'].indexOf(locale);
  if (language < 0) return undefined;
  const record = (gameId === 'sky-sc' ? scConditions : thirdConditions)[id];
  if (record) return record[language];
  if (id === 'CLEARPROLOGUE') return ['完成序章。', '完成序章。', '序章をクリア。'][language];
  const chapter = /^CLEARCHAPTER(\d)$/.exec(id)?.[1];
  if (chapter) {
    if (chapter === (gameId === 'sky-sc' ? '9' : '8')) {
      return ['完成終章。', '完成终章。', '最終章をクリア。'][language];
    }
    return [`完成第 ${chapter} 章。`, `完成第 ${chapter} 章。`, `第${chapter}章をクリア。`][language];
  }
  const difficulty = /^CLEARGAME_(EASY|NORMAL|HARD|NIGHTMARE)$/.exec(id)?.[1];
  if (difficulty === 'NIGHTMARE') return ['以 Nightmare 難度通關。', '以 Nightmare 难度通关。', 'ナイトメアでクリア。'][language];
  if (difficulty) return [`以 ${difficulty} 以上難度通關。`, `以 ${difficulty} 以上难度通关。`, `${difficulty}以上でクリア。`][language];
  return undefined;
}
