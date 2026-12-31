import { text } from './lore-sources.mjs';
import { readFileSync } from 'node:fs';

// These two releases use the same order for their shared goals. PSN numbers
// are local to a set, not global IDs. Never map a different game by position.
const lists = JSON.parse(readFileSync(new URL('./steam-achievement-lists.json', import.meta.url)));
const instructions = new Map();
function add(game, numbers, source, zh, cn, ja, en) {
  for (const n of numbers.split(' ').map(Number)) {
    const id = game + ':' + n;
    if (instructions.has(id)) throw new Error('Duplicate instruction ' + id);
    instructions.set(id, { tip: text(zh, cn, ja, en), source });
  }
}
const nayuta = 'https://trocon-syugi.com/nayuta-kai/';
const route = 'https://trails-game.com/walkthrough/nayuta-walkthrough/';
const steam = 'https://steamcommunity.com/sharedfiles/filedetails/?id=3039036429';
const ys = 'https://w.atwiki.jp/ysvssora/pages/40.html';
const ysList = 'https://steamcommunity.com/achievements/1794880/';
const ysExtra = 'https://steamcommunity.com/app/1794880/discussions/0/725768672857077690/';
const n = (ids, ...args) => add('nayuta', ids, ...args);
const y = (ids, ...args) => add('ys-vs-trails', ids, ...args);

n('0',nayuta,'用通關檔開第二輪，補第四季、追加委託與收集，再核對難度獎盃。','用通关档开第二轮，补第四季、追加委托与收集，再核对难度奖杯。','クリアデータから周回し、第四季節・追加依頼・収集を済ませて難易度別の残りを確認。','Load clear data for another run. Finish the fourth seasons, extra requests and collections before checking off the difficulty clears.');
n('1',steam,'序章回島後跟著主線對話，和希格納一起開張便利屋，接下第一件工作。','序章回岛后跟着主线对话，和希格纳一起开张便利屋，接下第一件工作。','序章で島に戻り、シグナと便利屋を始めて最初の仕事を受けよう。','Follow the prologue conversations back on the island until you open for business with Cygna and take the first job.');
n('2',nayuta,'二周目從頭重接。每章進神殿最深處前先回島交差，並對照攻略找隱藏委託，前一輪進度不累計。','二周目从头重接。每章进神殿最深处前先回岛交差，并对照攻略找隐藏委托，前一轮进度不累计。','2周目に取り直す。各章の神殿最奥に入る前に島で報告し、隠し依頼も確認。前周の進捗はリセットされる。','Start a fresh checklist in NG+. Before entering each temple’s innermost room, return to the island to turn in requests and check for hidden jobs. Previous runs do not add up.');
n('3',nayuta,'逐季核對戰鬥紀錄中缺資料的敵人，回原關卡反覆擊倒。另查二周目的高位魔獸與第四季。','逐季核对战斗记录中缺资料的敌人，回原关卡反复击倒。另查二周目的高位魔兽与第四季。','季節別に戦歴の空欄を確認し、該当ステージで倒し直す。周回の高位魔獣と第四季節も確認。','Review incomplete enemy profiles by season and fight those enemies again. Include the NG+ high-level monsters and fourth-season stages.');
n('4',nayuta,'先看料理頁：全灰是未學會，暗色只是缺材料。帶材料回家請姊姊教全灰的便當。','先看料理页：全灰是未学会，暗色只是缺材料。带材料回家请姐姐教全灰的便当。','料理画面で灰色の弁当を確認し、素材を持って姉に教わる。暗いだけなら習得済み。','Look for fully greyed-out lunchboxes, then bring ingredients home to your sister for lessons. Dim icons only mean you lack ingredients.');
n('5',nayuta,'先存滿百萬米拉再買高價品。核對兩人的裝備，別漏掉博物館捐滿後給諾伊的頭飾。','先存满百万米拉再买高价品。核对两人的装备，别漏掉博物馆捐满后给诺伊的头饰。','百万ミラ達成後に高額品を購入。ノイの装備、特に博物館コンプ報酬のヘッドドレスも忘れずに。','Bank a million mira before shopping. Check both equipment lists, including Noi’s headdress from completing the museum.');
n('6',route,'逐季重走各關，看到高位魔獸就擊倒並核對諾伊的新魔法。二周目再找第四季的缺項。','逐季重走各关，看到高位魔兽就击倒并核对诺伊的新魔法。二周目再找第四季的缺项。','各季節で高位魔獣を倒し、ノイのアーツ欄を確認。2周目の第四季節も巡る。','Hunt the powerful monsters in each season and check Noi’s arts after each kill. Revisit the fourth seasons in NG+.');
n('7',nayuta,'買狗屋後到海岬墓地附近收養小狗，過關後回家領取收藏品。連同任務獎品帶到博物館捐出。','买狗屋后到海岬墓地附近收养小狗，过关后回家领取收藏品。连同任务奖品带到博物馆捐出。','犬小屋を買って岬の墓近くの犬を飼い、クリア後に家で収集品を受け取る。依頼報酬と一緒に博物館へ寄贈。','Buy a doghouse, adopt the dog by the graves on the cape and visit it after stage clears. Donate its finds and quest rewards at the museum.');
n('8',nayuta,'把關卡補到三星，包含二周目的第四季。帶著收集到的印章回海灘找師父，完成最後一項訓練。','把关卡补到三星，包含二周目的第四季。带着收集到的印章回海滩找师父，完成最后一项训练。','周回の第四季節も含め各ステージで星3を取り、印を集めて浜辺の師匠から最後の鍛錬を受ける。','Earn three stars on every stage, including the NG+ fourth seasons. Take the seals back to the master on the beach for the final lesson.');
n('9',nayuta,'在大陸地圖逐一切換季節，找沒有通關標記的關卡。第四季要以通關檔進入下一輪。','在大陆地图逐一切换季节，找没有通关标记的关卡。第四季要以通关档进入下一轮。','大陸ごとに季節を切り替え未クリアの場所を探す。第四季節はクリアデータで次の周へ。','Cycle seasons on each continent map and clear unmarked stages. Use clear data for the fourth seasons.');
n('10',nayuta,'先搜委託報酬和第四季寶箱，再把碎片帶回解析。最後核對每章是否都找到咪西。','先搜委托报酬和第四季宝箱，再把碎片带回解析。最后核对每章是否都找到咪西。','依頼報酬と第四季節の宝箱を調べ、欠片を解析する。みっしぃの全章分も確認。','Check quest rewards and fourth-season chests, then have the fragments analyzed. Check that you found Mishy in every chapter too.');
n('11 12 13',nayuta,'開局選條件指定的難度，保留獨立存檔。挑戰最高難度前先繼承裝備、強化追蹤雷射，打完後日談。','开局选条件指定的难度，保留独立存档。挑战最高难度前先继承装备、强化追踪激光，打完后日谈。','指定難易度の別データで後日譚まで進む。インフィニティには装備を引き継ぎ、コロナレーザーを鍛えて挑む。','Start a separate file on the required difficulty and finish the After Story. For Infinite, carry over equipment and develop the homing laser art first.');
n('14',steam,'帶滿便當重打能穩定過關的高等關卡，受傷就吃便當補血兼賺經驗，回島再補貨。','带满便当重打能稳定过关的高等关卡，受伤就吃便当补血兼赚经验，回岛再补货。','弁当を持って安定して回れる高レベルのステージへ。被弾したら弁当で回復と経験値を稼ぎ、島で補充。','Repeat the highest stage you can safely clear. Eat lunchboxes when hurt for healing and experience, then restock on the island.');
n('15',nayuta,'先不買高價裝備。捐過的收藏品有多餘就賣掉，確認帳面餘額超過一百萬，再開始花錢。','先不买高价装备。捐过的收藏品有多余就卖掉，确认账面余额超过一百万，再开始花钱。','高額装備を後回しにして寄贈済みの収集品の余りを売り、所持金が百万を超えるまで使わない。','Postpone expensive equipment and sell duplicates of donated collectibles. Keep the money until your current balance exceeds a million.');
n('16',nayuta,'每章先找咪西並對話，共九次。序章查村長家圍牆，第一章查漁夫家右側，後日談別漏海岬遺跡頂端。','每章先找咪西并对话，共九次。序章查村长家围墙，第一章查渔夫家右侧，后日谈别漏海岬遗迹顶端。','毎章みっしぃと会話、全9回。序章は村長宅の塀、1章は漁師宅の右、後日譚は岬の遺跡の頂上。','Speak to Mishy once in each of nine chapters. Start on the village chief’s wall, check right of the fisherman’s house in Chapter 1 and finish atop the cape ruins in the After Story.');
n('17 18',nayuta,'重打第一大陸春季第一關，跑到終點看完結算再重進，順便練無傷與速通。','重打第一大陆春季第一关，跑到终点看完结算再重进，顺便练无伤与速通。','最初の大陸の春の第1ステージを周回。リザルトまで進め、無傷やタイムも同時に狙う。','Replay the first spring stage through the results screen. Use each lap to practise the no-damage and speed goals.');
n('19 20 21',steam,'選岔路多、敵人密集的關卡，走完支路並清場。結算後重進，輪流用劍技與魔法補尾刀。','选岔路多、敌人密集的关卡，走完支路并清场。结算后重进，轮流用剑技与魔法补尾刀。','敵の多いステージを脇道まで掃討して再挑戦。剣技とアーツでとどめを刺す回数も稼ぐ。','Sweep the side paths of a crowded stage, finish and repeat. Alternate sword techniques and arts for the finishing blows to advance their counters too.');
n('22',steam,'帶諾伊回低等關卡，先引怪聚在一起，停下劍擊，改用範圍魔法收尾。','带诺伊回低等关卡，先引怪聚在一起，停下剑击，改用范围魔法收尾。','低レベルの敵を集め、剣を止めてノイの範囲アーツでとどめを刺す。','Group weak enemies on an early stage. Stop swinging the sword and let Noi’s area arts land the kills.');
n('23',route,'找血量低的小怪，以師父教的劍技打出最後一擊；暫停用諾伊的魔法補刀。','找血量低的小怪，以师父教的剑技打出最后一击；暂停用诺伊的魔法补刀。','弱い敵を師匠から習った剣技で倒す。ノイの魔法でとどめを奪わないようにする。','Finish weak enemies with a sword technique taught by your master. Hold off on Noi’s arts so they do not take the kill.');
n('24',route,'留一隻出招慢的敵人，對準揮擊時機防禦。成功擋下後拉開距離再引誘出手。','留一只出招慢的敌人，对准挥击时机防御。成功挡下后拉开距离再引诱出手。','予備動作の長い敵を残し、振り下ろしに合わせてガード。離れて再び誘う。','Leave one slow attacker alive. Guard as its swing lands, step away, then bait the same move again.');
n('25',steam,'先另存，找起點旁有深坑的關卡，從邊緣走下去。重生後補血再試，避免整隊失敗。','先另存，找起点旁有深坑的关卡，从边缘走下去。重生后补血再试，避免失败。','別枠に保存し、入口近くの穴に落ちる。復帰後は残りHPに注意して繰り返す。','Save separately, walk into a pit near a stage entrance and repeat after respawning. Watch your health between falls.');
n('26',nayuta,'沿途打碎木箱、木樁等可破壞物，過關後再跑一次。學會用破壞物延續連擊後可一起刷。','沿途打碎木箱、木桩等可破坏物，过关后再跑一次。学会用破坏物延续连击后可一起刷。','道中の箱や杭を壊して周回。破壊でCHAINを維持できるようになれば連撃も同時に狙える。','Break crates and posts on each trip through a stage. Once training lets broken objects sustain a chain, combine both goals.');
n('27',nayuta,'沿著關卡地面的小晶石路線走，連支路也撿完。只看場上原本放置的小晶石，不靠敵人掉落。','沿着关卡地面的小晶石路线走，连支路也捡完。只看场上原本放置的小晶石，不靠敌人掉落。','ステージに配置された小晶石を脇道まで拾う。敵のドロップは当てにしない。','Follow the trails of small crystals, including on side paths. Collect the ones placed in stages rather than farming enemy drops.');
n('28',nayuta,'強化遠攻魔法後回第一大陸春季第一關，隔著距離清怪。受傷就重來，不要用補血替代無傷。','强化远攻魔法后回第一大陆春季第一关，隔着距离清怪。受伤就重来，不要用补血替代无伤。','遠距離アーツを鍛え最初の春ステージへ。離れて倒し、被弾したら回復ではなく再挑戦。','Upgrade a ranged art and revisit the first spring stage. Clear from a distance and restart if hit; healing is not a clean run.');
n('29 30',nayuta,'先找師父學會破壞物延續連擊。用追蹤雷射打敵群，跑向下一群時打碎路邊物件，別讓 CHAIN 歸零。','先找师父学会破坏物延续连击。用追踪激光打敌群，跑向下一群时打碎路边物件，别让 CHAIN 归零。','師匠の鍛錬で破壊時のCHAIN維持を習得。コロナレーザーで集団を狙い、移動中は物を壊してつなぐ。','Train until breaking objects extends your chain. Hit groups with the homing laser and break objects between groups before the counter expires.');
n('31',nayuta,'回春季第一關，先熟悉最短路徑。跳過支路和不必打的敵人，在 60 秒前碰到終點。','回春季第一关，先熟悉最短路径。跳过支路和不必打的敌人，在 60 秒前碰到终点。','春の第1ステージで最短経路を下見。脇道と不要な戦闘を無視して60秒未満でゴール。','Scout the first spring stage, then run straight to the finish in under 60 seconds. Skip detours and optional fights.');
n('32',steam,'用同一存檔補收集與各季評價，每次存檔查看遊戲內計時，別把平台顯示的執行時間相加。','用同一存档补收集与各季评价，每次存档查看游戏内计时，别把平台显示的运行时间相加。','同じデータで収集と各季節の評価を進め、プラットフォームの起動時間ではなくゲーム内時間を確認。','Work on collections and seasonal rankings on one file. Check the in-game clock when saving rather than adding platform session times.');
n('33',route,'等平台翹起跳打頭部；躲過砸地的衝擊波，拉遠時改用魔法。','等平台翘起跳打头部；躲过砸地的冲击波，拉远时改用魔法。','足場が傾いたら跳んで頭を狙う。地響きを避け、離れたら魔法で攻める。','Jump from the raised platform to strike the head. Clear the slam shockwaves and use arts from a distance.');
n('34',route,'等牠撲空，用蓄力技或魔法破壞背刺，再打露出的核心。','等它扑空，用蓄力技或魔法破坏背刺，再打露出的核心。','攻撃後の隙に溜め技か魔法で背中の棘を壊し、露出したコアを攻撃。','After a lunge, break the spines with charged hits or arts, then attack the exposed core.');
n('35',route,'用連跳登上頭頂，以武器擊落後追打；第二階段跳到背上瞄準核心。','用连跳登上头顶，以武器击落后追打；第二阶段跳到背上瞄准核心。','連続ジャンプで頭上から剣で落として追撃。後半は背中のコアを狙う。','Jump above its head and knock it down with the sword. In phase two, jump onto its back to reach the core.');
n('36',route,'不要用魔法。破壞四腳護甲，趁倒地從尾巴爬上背部，集中砍核心。','不要用魔法。破坏四脚护甲，趁倒地从尾巴爬上背部，集中砍核心。','魔法は無効。脚の装甲を破壊し、倒れたら尾から背に登ってコアを斬る。','Skip magic. Break the leg armor, climb the tail when it falls and strike the core on its back.');
n('37',route,'用齒輪驅動對準中央紅點移動，閃過彈幕後再切回中心碰撞。','用齿轮驱动对准中央红点移动，闪过弹幕后再切回中心碰撞。','ギアドライブで中央の赤い点へ。弾をかわしたら中央へ戻って体当たり。','Steer Gear Drive into the central red spot. Dodge the projectiles, then cut back to the middle for another hit.');
n('38',route,'先用冰魔法減速繞打尾巴。飛起後改用齒輪驅動追撞，不再靠普通攻擊。','先用冰魔法减速绕打尾巴。飞起后改用齿轮驱动追撞，不再靠普通攻击。','氷で遅くして尾を攻める。飛んだら通常攻撃をやめギアドライブで突進。','Slow it with ice and circle to the tail. When it flies, switch from normal attacks to Gear Drive collisions.');
n('39',route,'用蓄力技破冰，鑽到身下打核心。第二階段不要站在頭部正前方。','用蓄力技破冰，钻到身下打核心。第二阶段不要站在头部正前方。','溜め技で氷を割り、下からコアを攻撃。後半は顔の正面を避ける。','Break the ice with a charged hit and strike the core underneath. Stay out of the line of fire in phase two.');
n('40',route,'認準翡翠稱號。打嘴裡的核心，升空後乘旋風抓齒輪，跳打尾巴讓牠墜地。','认准翡翠称号。打嘴里的核心，升空后乘旋风抓齿轮，跳打尾巴让它坠地。','翡翠の称号が目印。口のコアを攻め、上昇気流と歯車で尾に近づいて落とす。','Use the Jade title to identify this fight. Strike the mouth core, ride the updraft to the gears and hit the tail to ground it.');
n('41',route,'認準紅蓮稱號。先繞背打尾巴，看到抬蹄就防禦；熔岩出現後用防護圈靠近。','认准红莲称号。先绕背打尾巴，看到抬蹄就防御；熔岩出现后用防护圈靠近。','紅蓮の称号が目印。後ろから尾を狙い、脚を上げたら防御。溶岩にはバリアを使う。','Use the Crimson title to identify the fight. Target the tail from behind, guard the raised hoof and use a barrier over lava.');
n('42',route,'此戰無法用魔法。等對方衝來砍一下就翻滾退出，殘血時別貪刀。','此战无法用魔法。等对方冲来砍一下就翻滚退出，残血时别贪刀。','魔法は使えない。突進に一撃を合わせて離れ、終盤の連撃に備える。','Arts are unavailable. Counter a charge with a single hit, then roll away to avoid the late-fight combo.');
n('43',route,'用魔法先打掉環繞的光球，護盾消失就追擊本體。下一輪重新找光球。','用魔法先打掉环绕的光球，护盾消失就追击本体。下一轮重新找光球。','周囲の光球を魔法で壊し、盾が消えたら本体に攻撃。再展開したら繰り返す。','Break an orbiting orb with arts to drop the barrier. Strike the boss, then repeat when the shield returns.');
n('44',route,'抓住尾巴登高，破壞手臂後沿手臂前進，蓄力破開掌側護甲再打核心。','抓住尾巴登高，破坏手臂后沿手臂前进，蓄力破开掌侧护甲再打核心。','尾から上がり、腕を壊して登る。溜め攻撃で掌の装甲を割り、コアを狙う。','Climb the tail, disable an arm and cross it. Break the hand armor with charged attacks to expose the core.');
n('45',route,'主線結束後繼續遊玩，進入後日談再回島探索，不要另開全新進度。','主线结束后继续游玩，进入后日谈再回岛探索，不要另开全新进度。','本編後も続行し、後日譚で島に戻る。新規ゲームにはしない。','Continue after the main ending into the After Story and return to the island. Do not start a new game.');
n('46',route,'先破壞雙手核心，再左右各點亮齒輪兩次；平台升高後攻擊頭部。','先破坏双手核心，再左右各点亮齿轮两次；平台升高后攻击头部。','両手のコアを破壊し、左右の歯車を各2回点灯。足場が上がったら頭を狙う。','Destroy both hand cores, activate each side’s gear twice and use the raised platform to attack the head.');
n('47',route,'別追本體，先清平台上的怪物。倒數開始後沿場地繞一圈，在時限內破壞全部花朵。','别追本体，先清平台上的怪物。倒数开始后沿场地绕一圈，在时限内破坏全部花朵。','本体ではなく足場の敵を倒す。カウント開始後は外周を回って制限時間内に花をすべて壊す。','Ignore the boss itself and clear the enemies on the platforms. When the countdown begins, sweep the arena and destroy every flower before time runs out.');

y('0',ysList,'依遊玩平台核對剩下的清單。先通關故事和街機模式，再補商店、戰鬥挑戰；Steam 另有搭檔勝利條件。','按游玩平台核对剩下的列表。先通关故事和街机模式，再补商店、战斗挑战；Steam 另有搭档胜利条件。','遊ぶ機種のリストで確認。物語とアーケードの後にショップと戦闘課題を埋める。Steamには組み合わせ勝利もある。','Finish Story and Arcade, then tackle shop and battle challenges. Check your own platform list: Steam also has support-pair victories.');
y('1 2 3 4 5',ys,'進入 Story，選條件中指定的主角。用簡單難度打到該路線結算後存檔，街機模式不算。','进入 Story，选条件中指定的主角。用简单难度打到该路线结算后存档，街机模式不算。','ストーリーモードで指定の主人公を選び、低難易度で最後まで進めてセーブ。アーケードとは別。','Choose the named lead in Story, not Arcade. Play through the final result on an easy setting and save before switching characters.');
y('6',ys,'回到故事選角，逐一完成亞特魯、艾絲蒂爾、蓋修、克蘿賽、緹妲五條路線；同一人重打不能補缺。','回到故事选角，逐一完成亚特鲁、艾丝蒂尔、盖修、科洛丝、提妲五条路线；同一人重打不能补缺。','アドル、エステル、ガッシュ、クローゼ、ティータの各主人公で物語をクリア。同じ主人公の再プレイでは埋まらない。','Finish all five Story paths, one each for Adol, Estelle, Geis, Kloe and Tita. Replaying the same lead will not fill another slot.');
y('7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23',ys,'選 Arcade，讓指定角色當操作角色而非支援，打完最後一戰。若不能選，先用其他角色解遊戲內實績賺 BP。','选 Arcade，让指定角色当操作角色而非支援，打完最后一战。若不能选，先用其他角色解游戏内成就赚 BP。','アーケードで指定キャラを操作し最終戦まで勝ち抜く。未解禁なら他キャラで実績を達成しBPを稼ぐ。','In Arcade, play as the named fighter rather than using a support. Win through the last round. For locked fighters, earn BP from in-game achievements first.');
y('24',ys,'把 17 位操作角色列成清單，每通關一次就劃掉一人。優先用已開放角色拿 BP，再補尚未開放的角色。','把 17 位操作角色列成清单，每通关一次就划掉一人。优先用已开放角色拿 BP，再补尚未开放的角色。','操作キャラ17人を1人ずつチェック。選べるキャラでBPを稼いで未解禁のキャラを開放し、残りをクリア。','Track one Arcade clear for each of the 17 fighters. Use available characters to build BP, unlock the rest and clear with them too.');
y('25',ys,'集中培養一人，反覆用他通關街機模式。看角色自己的等級，不看對戰開始時的臨時設定。','集中培养一人，反复用他通关街机模式。看角色自己的等级，不看对战开始时的临时设置。','1人に絞ってアーケードを周回する。対戦時の一時設定ではなく育成したキャラのレベルを確認。','Keep playing Arcade with one fighter. Check that fighter’s saved level, not a temporary match setting.');
y('26',ysList,'先完成各角色路線與收藏，在同一存檔看遊玩時數，再用未完成的對戰挑戰補剩下的時間。','先完成各角色路线与收藏，在同一存档看游玩时数，再用未完成的对战挑战补剩下的时间。','各ルートと収集を進めてプレイ時間を確認。同じデータで残った対戦課題を進める。','Finish the routes and collections first, then check play time on the same save. Use unfinished battle challenges to cover any remaining hours.');
y('27',ys,'買齊莫娜商店的道具後仍有缺項，就逐人檢查最終裝備強化與等級解鎖品。','买齐莫娜商店的道具后仍有缺项，就逐人检查最终装备强化与等级解锁品。','モナショップで道具を揃えたら、各キャラの装備の最終強化とレベル解禁品も確認。','Buy the items in Mona’s shop. If slots remain, review final equipment upgrades and level unlocks for each fighter.');
y('28',ys,'升級商店並買下尚缺的收藏。新場地開放後先在自由模式打一場，再回店查看新增品。','升级商店并买下尚缺的收藏。新场地开放后先在自由模式打一场，再回店查看新增品。','ショップのレベルを上げて未購入のコレクションを買う。新ステージをフリーで遊んでから再確認。','Raise the shop level and buy missing collection entries. Play newly unlocked stages in Free Mode, then recheck the shop for new stock.');
y('29',ys,'通關各角色故事與街機模式、領取實績獎勵，再去莫娜商店購買仍未開放的場地。','通关各角色故事与街机模式、领取成就奖励，再去莫娜商店购买仍未开放的场地。','ストーリーと全員のアーケードを終え、実績ボーナスとモナショップのステージ商品を確認。','Clear Story and Arcade with all applicable characters, check achievement rewards and buy the remaining stages in Mona’s shop.');
y('30',ys,'先提升緹妲或艾夏的射擊技能到可貫穿。讓多個對手排成一直線，連續射擊維持同一次連擊。','先提升提妲或艾夏的射击技能到可贯穿。让多个对手排成一直线，连续射击维持同一次连击。','ティータかアイシャの射撃を貫通まで強化。複数の相手を一直線に並べて連射し、ヒットをつなげる。','Upgrade Tita’s or Aisha’s shot until it pierces. Line up several opponents and fire repeatedly before the combo breaks.');
y('31',ys,'自由模式設一對三，調高我方優勢並裝開場加 SP 的飾品，等敵人聚在一起再放高威力範圍技。','自由模式设一对三，调高我方优势并装开场加 SP 的饰品，等敌人聚在一起再放高威力范围技。','フリーで1対3にし自分を有利に設定。初期SPを増やし、敵が集まった瞬間に高威力の範囲技を撃つ。','Set up a favorable 1v3 Free Mode match with starting SP gear. Wait for the opponents to cluster and hit them with one powerful area skill.');
y('32',ys,'每場開局先叫一次支援，避免秒殺後沒用到。拿到可追加支援次數的裝備後再加速累積。','每场开局先叫一次支援，避免秒杀后没用到。拿到可追加支援次数的装备后再加速累计。','短い試合でも開幕にサポートを呼ぶ。支援の開眼書があれば装備して使用回数を増やす。','Call support at the start of each fight so quick wins do not waste a use. Equip the extra-support item once available.');
y('33',ys,'選皮皮洛與布庫爾支援，效果生效時反覆發動 E-Burst，保留足夠體力再開下一局。','选皮皮洛与布库尔支援，效果生效时反复发动 E-Burst，保留足够体力再开下一局。','ピピロ＆ポックルの支援中にエナジーバーストを繰り返す。残り体力には注意。','Use Pipiro and Pokkle as support and trigger E-Burst repeatedly during their effect. Watch your health and repeat across matches.');
y('34',ys,'找出招慢的大型敵人，在攻擊命中前一刻防禦。先別打倒牠，同一場做完十次。','找出招慢的大型敌人，在攻击命中前一刻防御。先别打倒它，同一场做完十次。','大振りな大型敵で着弾直前にガード。倒さずに同じバトルで10回成功させる。','Pick a large enemy with slow swings. Guard just before impact and keep it alive until you have ten Flash Guards in that fight.');
y('35','https://steamcommunity.com/app/1794880/discussions/0/601918959991864368/','用破壞物件能補 EXTRA 的飾品，沿場邊打物件蓄滿，背對敵人施放以免提早結束；同一場重複五次。','用破坏物件能补 EXTRA 的饰品，沿场边打物件蓄满，背对敌人施放以免提早结束；同一场重复五次。','破壊でEXTRAが溜まる装備で外周の物を壊す。敵を倒さないよう空撃ちし、同じ試合で5回繰り返す。','Equip the accessory that builds EXTRA from breaking objects. Break props around the arena and fire away from enemies so the match lasts for all five uses.');
y('36',ys,'從主選單進入莫娜商店再退出，重複進店。計算的是造訪次數，不必每次都買東西。','从主菜单进入莫娜商店再退出，重复进店。计算的是访问次数，不必每次都买东西。','タイトルとモナショップを往復。購入数ではなく入店回数なので買い物は不要。','Enter Mona’s shop from the menu, back out and enter again. Visits count, so you need not buy something every time.');
y('37',ys,'帶吉爾巴特當支援，反覆開戰呼叫他。效果隨機，目標是自己同時陷入所有異常，不是對敵人施放。','带吉尔巴特当支援，反复开战呼叫他。效果随机，目标是自己同时陷入所有异常，不是对敌人施放。','ギルバートの支援を繰り返す。ランダム効果で敵ではなく自分が全状態異常になるのを狙う。','Select Gilbert as support and call him across several fights. Look for the random effect that inflicts every ailment on you, not the opponent.');
y('38',ys,'先把慣用角色練高，另選 Alternative 故事路線，調低難度打到最後；一般故事通關不能替代。','先把惯用角色练高，另选 Alternative 故事路线，调低难度打到最后；普通故事通关不能替代。','得意なキャラを育ててから、通常版とは別にオルタナティヴを選び、低難易度で最後までクリア。','Level a favorite fighter, then choose the separate Alternative story and finish it on an easy setting. A regular Story clear is different.');
y('39',ysExtra,'進入多人模式，和另一名玩家完成一場對戰並等到結算。只進入大廳不算。','进入多人模式，和另一名玩家完成一场对战并等到结算。只进入大厅不算。','マルチプレイで他のプレイヤーと対戦し、待機室だけでなくリザルトまで進む。','Start multiplayer with another player and finish a match through the results screen. Do not stop at the lobby.');
y('40',ysExtra,'選羅伊德，帶能回復 SP 的配置。保持距離，趁燃燒之心效果結束前再發動，連用八次，中途暈眩就重試。','选罗伊德，带能回复 SP 的配置。保持距离，趁燃烧之心效果结束前再发动，连用八次，中途眩晕就重试。','ロイドでSPを確保し距離を取る。バーニングハートが切れる前に再発動し、気絶せず8回つなぐ。','Use Lloyd and prepare SP recovery. Keep your distance and refresh Burning Heart before it expires. Chain eight uses; restart if stunned.');
y('41',ysExtra,'帶回復支援，保留對手讓他分次造成傷害。邊回復邊承受超過 13,000 傷害後，還要贏下同一場。','带回复支援，保留对手让他分次造成伤害。边回复边承受超过 13,000 伤害后，还要赢下同一场。','回復支援で耐えつつ相手の攻撃を何度か受ける。被ダメージが13,000を超えたら、その試合に勝つ。','Bring healing support. Leave the opponent alive and recover between hits. After surviving more than 13,000 damage, win that same match.');
y('42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57',ysList,'在選角畫面把前者設為操作角色，後者設為支援。若支援未開放，先推進故事與街機模式；用指定組合贏一場。','在选角画面把前者设为操作角色，后者设为支援。若支援未开放，先推进故事与街机模式；用指定组合赢一场。','条件の前者を操作キャラ、後者をサポートに設定。未解禁なら物語とアーケードを進め、その組み合わせで勝つ。','Select the first name as your fighter and the second slot as support. Progress Story and Arcade if the support is locked. Win a match with that pairing.');

export function fieldTip(gameId, id) {
  if (gameId !== 'nayuta' && gameId !== 'ys-vs-trails') return;
  const match = /^psn-(\d+)-(\d+)$/.exec(id);
  const index = match ? Number(match[2]) : lists[gameId][1].findIndex(([key]) => key.replace(/^TROPHY_/, '') === id.replace(/^TROPHY_/, ''));
  return instructions.get(gameId + ':' + index);
}
