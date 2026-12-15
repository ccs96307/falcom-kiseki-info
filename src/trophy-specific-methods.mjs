import { text } from './lore-sources.mjs';

const vitaSource = 'https://himatrophy.com/trophy-matome/psvita/%E8%8B%B1%E9%9B%84%E4%BC%9D%E8%AA%AC-%E7%A9%BA%E3%81%AE%E8%BB%8C%E8%B7%A1fc-evolution';
const secondSource = 'https://trocon-syugi.com/sora-the2nd/';
const secondEnglishGuide = 'https://wehunt.gg/guides/trails-in-the-sky-2nd-chapter-trophy-set-cookiemonster33-npwr61169_00-bb39ae2c';
const horizonSource = 'https://www.neoseeker.com/the-legend-of-heroes-trails-beyond-the-horizon/Trophy_List';
const row = (ids, ...copy) => [ids.split(' '), text(...copy)];

const vitaMethods = [
  row('0', '完成其餘 39 項，保留一周目的終戰前存檔來補累計條件，另用二周目處理戰乙女與缺漏。', '完成其余 39 项，保留一周目的终战前存档补累计条件，另用二周目处理战乙女与缺漏。', '残り39件を解除。累計系は1周目の最終戦前データを残して補い、戦乙女は周回で狙う。', 'Unlock the other 39 trophies. Keep your first-run pre-finale save for cumulative objectives and use NG+ for the Valkyries.'),
  row('1 3', '完成協會的劇情任務和對話推進主線。領到準遊擊士資格或終章轉為正遊擊士時會解鎖對應獎盃。', '完成协会的剧情任务和对话推进主线。获得准游击士资格或终章升为正游击士时解锁对应奖杯。', '協会の任務と会話で本編を進め、準遊撃士の資格取得および終章の正遊撃士昇格で解除。', 'Follow the main guild missions through the junior bracer appointment and the senior bracer promotion in the finale.'),
  row('2', '每區完成並回報委託，手冊漏了一項就查上一個劇情節點。優先取追加 BP，再向協會確認準遊擊士 1 級。', '每区完成并回报委托，手册漏了一项就回查前一剧情节点。优先取得追加 BP，再向协会确认准游击士 1 级。', '地方ごとの依頼を報告し、追加BPを確保。進行の区切りで手帳を見て、協会で準遊撃士1級を確認。', 'Report each region’s requests and collect their bonus BP. Check the notebook at story transitions and verify Junior Bracer Rank 1 at the guild.'),
  row('9 10', '可在較短的序章完成。各戰前存檔，隊員倒下或必須撤退時讀回去重打。通過該章時核對獎盃。', '可在较短的序章完成。每战前存档，队员倒下或必须撤退时读档重打。通关该章时核对奖杯。', '短い序章で狙える。戦闘前にセーブし、戦闘不能や退却が発生したらロードしてやり直す。', 'Use the short prologue. Save before fights and reload after any knockout or retreat. Check the trophies when the chapter ends.'),
  row('11', '頭目戰前留獨立存檔；敗北時讀取前一個檔位，整輪避免選「重新戰鬥」。', '首领战前留单独存档；战败时读取前一个档位，整轮避免选「重新战斗」。', '各ボス前に別枠セーブ。全滅時は保存データを読み直し、リトライを選ばずクリアする。', 'Keep separate pre-boss saves. On a wipe, reload from your save and never use the Retry option on that run.'),
  row('17', '先在工房把艾絲蒂爾與約書亞的插槽開齊。終章隊員重新加入後確認插槽，並進工房的 SLOT 選單。', '先在工房把艾丝蒂尔和约书亚的插槽开齐。终章队员重新加入后确认插槽，并进入工房的 SLOT 菜单。', '工房でエステル・ヨシュアのスロットを開ける。終章の再加入後に全員を確認し、工房でSLOTを開く。', 'Open Estelle and Joshua’s slots at the workshop. Check the rejoining members in the finale and open the workshop’s SLOT menu.'),
  row('18', '讓每位終章隊員升到最後一個戰技的習得等級，切換上場與替補，以狀態頁逐一核對。和低等通關分檔。', '让每位终章队员升到最后一个战技的习得等级，轮换出战和替补，以状态页逐一核对。与低等级通关分档。', '終章の各メンバーを最終クラフトの習得レベルまで育ててステータスを照合。低レベルクリアとは別セーブで行う。', 'Level the finale party members until each has learned their last Craft. Check them in the status menu and keep this separate from your low-level clear save.'),
  row('19', '按手冊的屬性需求重配各隊員迴路，把未使用的魔法逐一配出並在戰鬥中施放。保留可調整裝備的檔位。', '按手册的属性需求重配队员回路，把未使用的魔法逐一配出并在战斗中施放。保留能调整装备的档位。', '手帳の属性値を参照してクオーツを組み替え、未使用アーツを発現させて戦闘で一つずつ使う。', 'Use the notebook’s element requirements to reconfigure quartz, then cast each missing Art in battle. Keep a save where you can change your loadout.'),
  row('25', '終章保留一個備份。出售多餘裝備或晶片，等持有金額滿 100 萬米拉跳盃後，可讀回不出售的檔位。', '终章保留一个备份。出售多余装备或晶片，等持有金额满 100 万米拉跳杯后，可读回未出售的档位。', '終章で別セーブし、余剰装備やセピスを売って所持ミラを100万以上にする。解除後に元のデータへ戻せる。', 'Keep a finale backup. Sell spare gear or sepith until you hold one million mira, then reload your original inventory if needed.'),
  row('26', '在同一存檔把遊戲時間累積到超過 100 小時。玩家回報周回不繼承此計時，請保留一周目檔位。', '在同一存档把游戏时间累计到超过 100 小时。玩家反馈周回不继承此计时，请保留一周目档位。', '同じセーブのプレイ時間を100時間超まで進める。周回では時間を引き継がないという報告があるので初回データを残す。', 'Accumulate more than 100 in-game hours on one file. Keep the first-run save because players report that its timer does not carry over.'),
  row('27', '在終章封印區畫第四層輪替隊員練等，直到每人都至少 40 級。另存後再練超過 40 級，保留原本可拿低等通關的存檔。', '在终章封印区域第四层轮换队员练级，直到每人都到 40 级。另存后再练超过 40 级，保留能拿低等级通关的原档。', '封印区画四層で仲間を交代させながら全員をLv.40にする。低レベルクリア用の元データは別枠に残す。', 'Level every party member to 40 using battles on the fourth floor of the sealed area. Keep an independent file for the level-capped clear.'),
  row('33', '從地圖敵人的背面接近，反覆觸發先制或奇襲。只有戰鬥開場實際顯示對應狀態才計入。', '从地图敌人的背面接近，反复触发先制或奇袭。只有开战时实际显示对应状态才计入。', 'フィールドで敵の背面から接触し、先制か奇襲の表示が出た戦闘を積み上げる。', 'Approach field enemies from behind and check that the opening of battle registers an advantage or surprise attack.'),
  row('35', '在封印區畫三、四層留一個會詠唱的 Doom M 型，用可打斷的戰技阻止它出手，再等它重開詠唱。', '在封印区域三、四层留一个会咏唱的 Doom M 型，用能打断的战技阻止出手，再等它重新咏唱。', '封印区画三・四層でドゥームM型を残し、駆動を妨害クラフトで止めて次の詠唱を待つ。', 'Keep a casting Doom M alive on the sealed area’s third or fourth floor. Cancel its cast with an interrupting Craft, then wait for it to cast again.'),
  row('36', '先存檔並帶全體回復。讓隊伍血量降低到戰鬥音樂切換，再用回復能力拉回全隊血量，確認音樂切回。', '先存档并带全体回复。让队伍血量降到战斗音乐切换，再用回复能力拉回全队血量，确认音乐切回。', 'セーブして全体回復を準備。パーティーのHPが下がって戦闘曲が変わったら回復し、曲が戻るまで立て直す。', 'Save and bring party-wide healing. Let the party’s HP drop until the battle music changes, then heal until the normal music returns.'),
  row('37', '在第三章托拉特平原道留著八隻羊型魔獸的寶箱。開戰後用約書亞的全體 S 戰技一次擊倒八隻。', '在第三章托拉特平原道保留八只羊型魔兽的宝箱。开战后用约书亚的全体 S 战技一次击倒八只。', '第3章トラット平原道のヒツジン8体の魔獣宝箱を使う。ヨシュアの全体Sクラフトでまとめて倒す。', 'Use the Chapter 3 Tratt Plains Road chest with eight sheep enemies. Take all eight out at once with Joshua’s all-enemy S-Craft.'),
  row('38', '王城女王宮前另存，備好回復與打斷戰技。實際擊敗洛倫斯，並確認戰鬥結算後跳盃再前進。', '在王城女王宫前另存，备好回复和打断战技。实际击败洛伦斯，确认战斗结算后跳杯再前进。', '女王宮前で別枠にセーブし、回復手段と駆動妨害を用意。ロランスに勝って解除を確認してから進む。', 'Save before the palace fight and prepare healing and interrupts. Defeat Lorence and confirm the trophy before moving on.'),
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
  row('TROPHY_BRACER_1ST 1', '按序章目標進巴魯斯塔爾水道完成訓練。在 PS5 想拿這項，從正式版開新檔。', '按序章目标进入巴鲁斯塔尔水道完成训练。在 PS5 想拿这项，从正式版开新档。', '序章の目標に沿ってバルスタール水道の訓練を終える。PS5は製品版で新規開始。', 'Complete the prologue’s tutorial in Balstar Channel. Start fresh in the full PS5 release for this trophy.'),
  row('TROPHY_SUPPORT_LV 11', '在前期就持續做戰鬥和收集，從 REWARD 確認艾絲蒂爾的支援等級，未到 Lv. 9 就在周回繼續累積經驗。', '前期就持续战斗和收集，在 REWARD 确认艾丝蒂尔的支援等级，未满 Lv. 9 就在周回继续累积经验。', '序盤から戦闘と収集を進めてREWARDでエステルのサポートLvを確認。Lv.9に届かなければ周回で経験値を稼ぐ。', 'Build progress through battles and collections. Check Estelle’s support level in REWARD and continue earning experience in NG+ if still below Lv. 9.'),
  row('TROPHY_MONEY 12', '完成委託、領取獎勵，將不需要的七耀石塊在商店兌成米拉。看 REWARD 的累計進帳，不必把現金留在身上。', '完成委托、领取奖励，把不需要的七耀石块在商店换成米拉。看 REWARD 的累计收入，不必一直持有现金。', '依頼とリワードを回収し、セピス塊を店で換金。所持金ではなくREWARDの累計獲得ミラを確認する。', 'Earn quest and reward payouts, and exchange Sepith Mass at shops. Track lifetime earnings in REWARD. You can spend the mira.'),
  row('TROPHY_WEAPON_CUSTOM_COUNT TROPHY_ARMOR_CUSTOM_COUNT TROPHY_ACCESSORY_CUSTOM_COUNT TROPHY_QUARTZ_CUSTOM_COUNT 13 14 15 16',
    '在工房的強化功能用低階素材補次數，各類分開計。從 REWARD 核對四個分類；平台成就門檻為各 15 次。',
    '在工房的强化功能用低阶材料补次数，各类单独计。到 REWARD 核对四个分类；平台成就门槛为各 15 次。',
    '工房で低コストの強化を行い、4カテゴリの回数をREWARDで個別に確認。各プラットフォーム実績の条件は各15回。',
    'Use low-cost workshop upgrades to fill out the four separate equipment counters. Verify each in REWARD. The platform unlock is 15 per category.'),
  row('TROPHY_QUARTZ_COMP 17', '先按工房合成清單補普通迴路，再對照寶箱、委託與 REWARD 領獎的缺項。以取得的種類追蹤。', '先按工房合成列表补普通回路，再核对宝箱、委托和 REWARD 领奖的缺项。按取得的种类追踪。', '工房で通常クオーツを合成してから、宝箱・依頼・REWARD報酬の不足分を照合。入手した種類で管理する。', 'Synthesize standard quartz at the workshop, then check chests, requests and unclaimed REWARD prizes for missing types.'),
  row('TROPHY_ARTS_COMP 18', '打開導力魔法列表，配迴路補足同一導力器路線所需的元素值。各隊員可分工開出不同法術，每調完一組就核對進度。', '打开导力魔法列表，配回路补足同一导力器路线所需的元素值。各队员可分开解锁不同法术，每调完一组就核对进度。', 'アーツ一覧の必要属性値を見て、同じ導力器ラインの値をクオーツで満たす。複数の仲間で分担して発現を照合する。', 'Check each Art’s element requirements and configure a single orbment line to meet them. Spread the loadouts across party members and verify progress.'),
  row('TROPHY_ORBMENT_SLOT_COMP 19', '預留各屬性素材。隊員可用時在工房逐一將插槽升到 Lv. 3，最後用 REWARD 的 12 位隊員記錄查缺。', '预留各属性材料。队员可用时在工房逐一将插槽升到 Lv. 3，最后用 REWARD 的 12 位队员记录查缺。', '各属性の素材を確保し、仲間がいる間に工房で全スロットをLv.3へ。REWARDで12人分を確認する。', 'Reserve materials of each element and upgrade slots to Lv. 3 while members are available. Check all 12 party members in REWARD.'),
  row('TROPHY_COOK_SUCCESS_COMP TROPHY_COOK_STRANGE_COMP 6 7', '逐章從商家與寶箱學食譜。烹調前查看隊員對該菜的適性，分別做出成功與珍奇成品，按料理筆記核對。', '逐章从商店和宝箱学食谱。烹调前看队员对该菜的适性，分别做出成功和珍奇成品，按料理笔记核对。', '各章の店や宝箱からレシピを習得。適性に応じて作り手を変え、成功料理・珍妙料理をそれぞれ手帳で照合。', 'Learn recipes from shops and chests as you go. Check each cook’s aptitude for the dish and track successful and peculiar variants separately.'),
  row('TROPHY_CHASE_COUNT TROPHY_CHAIN_COUNT TROPHY_BURST_COUNT 21 22 23', '在指令戰鬥打出破綻，按勇氣量表選追擊、連鎖或爆發，想補其中一個時就優先選它。三種分開計，爆發也可用 Full Burst 累積。', '在指令战斗打出破绽，按勇气量表选追击、连锁或爆发。想补其中一项时优先选它。三种单独计，Full Burst 也计入爆发。', 'コマンドバトルで崩しを取り、ゲージに応じて追撃・チェイン・バーストを選ぶ。各行動は別カウントで、フルバーストはバーストに含まれる。', 'Trigger a Brave Attack in Command Battle and use the gauge for a Follow-Up, Chain or Burst. Track them separately. Full Burst counts toward Burst.'),
  row('TROPHY_ONE_ATTACK_KILL_COUNT 27', '找至少八隻敵人同場的戰鬥並進入指令模式。以移動或拉怪讓牠們集中，保留可覆蓋全隊敵人的範圍攻擊一次收掉。', '找至少八只敌人的战斗并进入指令模式。通过移动或拉怪集中它们，保留能覆盖全部敌人的范围攻击一次击败。', '敵が8体以上いる編成でコマンドバトルに入る。敵をまとめ、全員に届く範囲攻撃で同時に撃破する。', 'Enter Command Battle against at least eight enemies. Group them and finish all eight with a single wide-area attack.'),
  row('TROPHY_TAC_BONUS_COUNT 29', '挑可先制的大敵群，用不同類的戰術觸發加分，例如先制、打斷、連鎖及多體同時擊倒。對照結算有沒有 ×3.0。', '挑能先制的大敌群，用不同战术触发加分，例如先制、打断、连锁和多目标同时击倒。对照结算是否达到 ×3.0。', '先制できる大きめの敵集団を選び、先制、駆動妨害、チェイン、複数撃破など異なる加点を重ねる。結果で×3.0を確認。', 'Start with advantage against a bigger enemy group. Combine different bonuses, such as interrupts, Chains and simultaneous kills. Check the result for ×3.0.'),
  row('TROPHY_KILL_COUNT_1 TROPHY_KILL_COUNT_2 33 34', '主線和回頭補收集時都可累積；可在較早的洞窟打弱敵快速補量。即時與指令戰鬥都計入。', '主线和回头补收集时都可累计；可在早期洞窟打弱敌快速补足。即时和指令战斗都计入。', '本編や収集のついでに戦い、不足分は序盤の洞窟の弱い敵で補う。クイック・コマンド両方式が対象。', 'Build the count while doing the story and cleaning up collectibles. Fight weaker enemies in an early cave to top it up. Both battle modes count.'),
  row('TROPHY_KILL_LOWE 36', '終章在中樞塔頂部交戰前另存，準備回復與 CP。把洛維本體打倒再繼續推進。', '终章在中枢塔顶部交战前另存，准备回复与 CP。击败莱维本体再继续推进。', '終章のアクシスピラー上部の戦闘前に別セーブ。回復とCPを準備し、レーヴェ本体を倒してから進む。', 'Keep a backup before the finale fight high in Axis Pillar. Prepare healing and CP, then defeat Loewe himself before advancing.'),
  row('TROPHY_SCENARIO_BEGIN 38 39 48', '按正式版主線走過王城醒來、序章結局與最終章結局。進最後一段前先補書籍、料理與寶箱。', '按正式版主线完成王城醒来、序章结尾与最终章结尾。进入最后一段前先补书籍、料理和宝箱。', '製品版の本編で王城の目覚め、序章クリア、終章クリアまで進める。最終区間に入る前に書物・料理・宝箱を確認。', 'Follow the full game’s story through the castle awakening, prologue clear and final chapter clear. Before the last stretch, check books, recipes and chests.'),
  row('TROPHY_BRAVE_RUSH_COUNT 30',
    '在即時戰鬥花兩格勇氣量表，對敵群發動 Brave Rush。Steam 標 250 次，PS5 獎盃文字標 100 次。日版 PS5 玩家實測要 250 次；100 次未跳盃可繼續累積。遊戲內獎勵最高 400 次。',
    '在即时战斗花两格勇气量表，对敌群发动 Brave Rush。Steam 标 250 次，PS5 奖杯文字标 100 次。日版 PS5 玩家实测要 250 次；100 次未解锁可继续累计。游戏内奖励最高 400 次。',
    'クイックバトルでブレイブゲージを2消費し、敵集団にブレイブラッシュを使う。Steamの表示は250回、PS5の説明は100回。日本版PS5の実測報告は250回。100回で解除されなければ継続し、ゲーム内リワードは最大400回。',
    'In Quick Battles, spend two Brave Gauge segments on a Brave Rush against enemy groups. Steam lists 250; the PS5 trophy text lists 100. A Japanese PS5 player reports that it actually unlocked at 250. If 100 does not unlock it, keep going. In-game Rewards go up to 400.'),
  row('TROPHY_ACHIEVE_COMP 2',
    '逐項清空 REWARD 主選單中的四個分類。賭場小遊戲、砍草、打破物件和精準迴避也算。就算已跳戰鬥獎盃，仍要按遊戲內各級門檻補齊。',
    '逐项完成 REWARD 主菜单的四个分类。赌场小游戏、砍草、破坏物件和精准闪避也算。已跳战斗奖杯后，仍要按游戏内各级门槛补齐。',
    'メインメニューREWARDの4分類を埋める。カジノ、草刈り、オブジェ破壊、ジャスト回避も対象。戦闘トロフィー達成後もゲーム内の残りの段階を埋める。',
    'Finish all four sections in REWARD. Include casino games, cutting grass, breakables and perfect dodges. Check milestones still outstanding after the platform trophies unlock.'),
  row('TROPHY_BOOK_NOTE_COMP 9',
    '逐章收齊 14 冊《賭博師傑克》和 12 期《利貝爾通訊》。第 1 章賭場可換《傑克》第 2 冊。離開王都前在西街區咖啡館用全套《傑克》換塞姆利亞石。',
    '逐章收齐 14 册《赌博师杰克》和 12 期《利贝尔通讯》。第 1 章赌场可换《杰克》第 2 册。离开王都前在西街区咖啡馆用整套《杰克》换塞姆利亚石。',
    '『賭博師ジャック』14巻と『リベール通信』12号を集める。第1章のカジノで第2巻を交換し、王都を離れる前に西街区の喫茶店で全巻をゼムリアストーンに交換できる。',
    'Collect all 14 Gambler Jack volumes and 12 Liberl News issues. Exchange casino medals for Jack Vol. 2 in Chapter 1. Before leaving Grancel, trade the full set at the West Block coffeehouse for Zemurian Ore.'),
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
    '第 8 章在王都西街區咖啡館以整套《賭博師傑克》換兩顆石。終章帶著石頭操作居住區酒館終端取得資料結晶 Z，再到住宅 1 拿第三顆。把資料交拉賽爾博士，便可用飛船工房做武器。',
    '第 8 章在王都西街区咖啡馆以全套《赌博师杰克》换两颗石。终章带着石头操作居住区酒馆终端获得数据结晶 Z，再到住宅 1 拿第三颗。把数据交给拉赛尔博士，即可在飞船工房做武器。',
    '第8章の王都西街区の喫茶店で賭博師ジャック全巻を石2個と交換。終章で石を所持して居住区画の酒場の端末を調べ、データクリスタルZと住居①の3個目を入手。ラッセルにデータを渡すと飛行艇の工房で作成できる。',
    'In Chapter 8, trade the Gambler Jack set at the Grancel West Block coffeehouse for two pieces of ore. In the finale, inspect the residential tavern terminal with the ore in your inventory for Data Crystal Z, then collect the third piece in Residence 1. Give the data to Russell to unlock crafting at the ship’s workshop.'),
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
  const secondVerified = ['TROPHY_BRACER_LV_MAX', 'TROPHY_BRAVE_RUSH_COUNT', 'TROPHY_GET_STRONG_WEAPON', 'TROPHY_KILL_LOWE'];
  const source = gameId === 'sky-2nd' && match && !secondVerified.some(id => match[0].includes(id))
    ? secondEnglishGuide : guide.src;
  return match ? { tip: match[1], source } : null;
}
