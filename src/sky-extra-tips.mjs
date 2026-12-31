import { text } from './lore-sources.mjs';

// Original FC on Steam and Vita Evolution share story milestones but not
// collection requirements. Neither list is interchangeable with 1st Chapter.
const fcSteam = 'https://steamcommunity.com/sharedfiles/filedetails/?id=838709596';
const fcVita = 'https://himatrophy.com/trophy-matome/psvita/%E8%8B%B1%E9%9B%84%E4%BC%9D%E8%AA%AC-%E7%A9%BA%E3%81%AE%E8%BB%8C%E8%B7%A1fc-evolution';
const evolution = 'https://trocon-syugi.com/sora-fc-evo/';
const second = 'https://trocon-syugi.com/sora-the2nd/';
const roadmap = 'https://wehunt.gg/guides/trails-in-the-sky-2nd-chapter-trophy-set-cookiemonster33-npwr61169_00-bb39ae2c';
const command = 'https://www.falcom.co.jp/manual/sora2/page/06/02.html';
const quick = 'https://www.falcom.co.jp/manual/sora2/page/05/01.html';
const fc = new Map();
const sc = new Map();

function chapter(n, ...copy) {
  const tip = text(...copy);
  fc.set(n ? 'CLEARCHAPTER' + n : 'CLEARPROLOGUE', { tip, source: fcSteam });
  fc.set('psn-3264-' + (n + 4), { tip, source: fcVita });
}
function vita(ids, source, ...copy) {
  for (const id of ids) fc.set('psn-3264-' + id, { tip: text(...copy), source });
}
function remake(n, suffix, source, ...copy) {
  const method = { tip: text(...copy), source };
  sc.set('TROPHY_' + suffix, method);
  for (const set of [41962, 42136]) sc.set('psn-' + set + '-' + n, method);
}

chapter(0,
  '調查洛連特市長官邸，推理後前往森林追捕盜賊。打贏後回協會完成報告，讓章末劇情播完。',
  '调查洛连特市长官邸，推理后前往森林追捕盗贼。获胜后回协会完成报告，看完章末剧情。',
  'ロレント市長邸を調査して犯人を推理。ミストヴァルトまで盗賊を追い、戦闘後に支部へ報告して章末まで進める。',
  'Investigate the mayor’s house in Rolent, make your deductions and pursue the thieves into Mistwald. Win the fight and finish the guild report and closing scenes.');
chapter(1,
  '在瓦雷利亞湖畔打聽線索，完成埋伏後進入空賊要塞。救出人質後追上逃走的空賊，回柏斯完成報告。',
  '在瓦雷利亚湖畔打听线索，完成埋伏后进入空贼要塞。救出人质后追上逃走的空贼，回柏斯完成报告。',
  'ヴァレリア湖畔の聞き込みと張り込みを終えて空賊砦へ。人質を救出し、逃げた空賊を追ってからボースで報告する。',
  'Question people at Valleria Lake and complete the stakeout. Enter the bandits’ fort, free the hostages and pursue the escapees before reporting in Bose.');
chapter(2,
  '學園祭前先處理校內支線。演出後追查襲擊事件至燈塔，回協會商量，再到盧安市長官邸完成戰鬥。',
  '学园祭前先处理校内支线。演出后追查袭击事件至灯塔，回协会商量，再到卢安市长官邸完成战斗。',
  '学園祭の準備中に学内の依頼を済ませる。演劇後は襲撃事件を灯台まで追い、支部で相談してルーアン市長邸の戦闘を終える。',
  'Finish campus requests during festival preparations. After the play, follow the investigation to the lighthouse, consult the guild and complete the fight at the Ruan mayor’s estate.');
chapter(3,
  '解決中央工房事件後繼續尋找博士。在要塞內進入研究棟，救人後撤出要塞，別停在救援對話。',
  '解决中央工房事件后继续寻找博士。进入要塞研究楼，救人后撤出要塞，别停在救援对话。',
  '中央工房の事件から博士の捜索へ進む。レイストン要塞では研究棟で救出して終わりではなく、脱出まで進行する。',
  'Continue from the Central Factory investigation to the search for the professor. Enter the fortress research building, carry out the rescue and finish the escape.');
chapter(4,
  '王宮事件後另存，選好隊伍進入封印區畫。到最深處前補好 EP 和回復道具，打完連戰後繼續王都的慶典劇情至結局。',
  '王宫事件后另存，选好队伍进入封印区域。到最深处前补好 EP 和回复道具，打完连续战斗后继续王都的庆典剧情直到结局。',
  '王宮の事件後に別枠セーブし、編成を決めて封印区画へ。最深部の連戦前にEPと回復薬を確保し、勝利後も王都の祝祭から結末まで進める。',
  'Save after the palace events and choose your party for the sealed area. Restore EP and stock healing items before the consecutive fights. Continue through the festival and ending.');

vita([13], fcVita,
  'Vita 版開新進度選 HARD 或 NIGHTMARE。要同時挑戰兩個難度獎盃就選後者；保留戰前存檔，打完終章。',
  'Vita 版开新进度选 HARD 或 NIGHTMARE。要同时挑战两个难度奖杯就选后者；保留战前存档，完成终章。',
  'Vita版で開始時にハード以上を選択。両方の難易度条件を満たすならナイトメアを選び、強敵前に別枠保存して終章をクリアする。',
  'Start Vita Evolution on Hard or higher. Choose Nightmare to meet both difficulty requirements. Keep backup saves before difficult battles and finish the finale.');
vita([14], evolution,
  '先用普通難度蒐集裝備和迴路。讀取通關檔繼承強化成果，選 NIGHTMARE 重跑；敵人速度較快，開戰先做好防護。',
  '先用普通难度收集装备和回路。读取通关存档继承强化成果，选 NIGHTMARE 重跑；敌人速度较快，开战先做好防护。',
  'まずノーマルで装備とクオーツを集める。クリアデータを引き継いでナイトメアを選択。敵のSPDが高いので先に防御を固める。',
  'Build up gear and quartz on Normal first. Load clear data, carry your progress into Nightmare and prioritize early protection against the faster enemies.');
vita([15], evolution,
  '每推進一段主線就回協會看公告板，並按當地支線表找未張貼的委託。短期限先做，換區前核對手冊是否仍有未完成項目。',
  '每推进一段主线就回协会看公告板，并按当地支线表找未张贴的委托。短期限先做，换区前核对手册是否仍有未完成项。',
  '本編が進むたびに掲示板と地域別の依頼一覧を見比べ、未掲示の依頼も探す。短期のものを優先し、移動前に手帳の未達成欄を確認。',
  'Revisit the guild board after story scenes and check the regional list for unposted requests too. Do short deadlines first and review unfinished requests before leaving.');
vita([22], evolution,
  '每到新城就查酒館菜單並完成送食譜的支線。霧降峽谷岔路往右，進小屋取得火鍋食譜，離開柏斯前核對手冊。',
  '每到新城就查酒馆菜单并完成赠送食谱的支线。雾降峡谷岔路向右，进小屋取得火锅食谱，离开柏斯前核对手册。',
  '各地の酒場の料理と依頼報酬を回収。ボースを離れる前に霧降り峡谷の分岐を右へ進み、ロッジで「地獄極楽鍋」を教わる。',
  'Check tavern menus and quest rewards. Before leaving Bose, take the right fork in Mist Valley and visit the lodge for its hotpot recipe.');
vita([28, 29, 30], fcVita,
  '用同一輪存檔，找離城近的弱敵分場打，打到結算才算一勝。確認 100、300、500 勝三段；勝場不繼承到下一輪。',
  '使用同一轮存档，在城外找弱敌分场打，打到结算才算一胜。核对 100、300、500 胜三档；胜场不继承到下一轮。',
  '同じ周で町の近くの弱い敵と個別に戦い、毎回リザルトまで進める。100・300・500勝の順に確認。勝利回数は次周に引き継げない。',
  'Fight separate weak groups near town and finish each battle for one win. Check the 100, 300 and 500 milestones on one run; victory counts do not carry over.');
vita([31, 32], fcVita,
  '與勝場分開計算。選敵人多的遭遇戰，用範圍魔法清場，在同一個存檔從 100 隻繼續累積到 1,000 隻。',
  '与胜场分开计算。选择敌人多的遭遇战，用范围魔法清场，在同一存档从 100 只继续累计到 1,000 只。',
  '勝利回数とは別に敵の数を稼ぐ。敵が多い戦闘を選び、範囲アーツでまとめて倒す。100体を達成したデータで1,000体まで続ける。',
  'These count enemies, not victories. Choose large groups and wipe them out with area Arts. Continue the same save from the 100-enemy milestone to 1,000.');
vita([34], evolution,
  '在旅館休息回復 100 CP，出城遇敵後用 S 爆發插隊，結算再回旅館。要按插隊指令，別只在自己回合選戰技。',
  '在旅馆休息恢复 100 CP，出城遇敌后用 S 爆发插队，结算再回旅馆。要用插队指令，别只在自己的回合选战技。',
  '宿屋で休んでCPを100回復し、町の近くで敵と戦ってSブレイクで割り込む。通常の手番のクラフトと区別し、戦闘後に宿へ戻る。',
  'Rest at an inn for 100 CP. Fight just outside town and interrupt the turn order with an S-Break, not a regular Craft. Finish the fight, return to the inn and repeat.');

remake(4, 'QUEST_COMP', roadmap,
  '每次出城前查公告板，再找地圖上的綠色驚嘆號。主線戰後重查新委託並回報；第 8 章結束前核對累計 87 件，不只看 BP。',
  '每次出城前查公告板，再找地图上的绿色感叹号。主线战后重查新委托并汇报；第 8 章结束前核对累计 87 件，不只看 BP。',
  '出発前に掲示板と緑の「！」を確認。本編の戦闘後に増えた依頼も報告し、8章の終わりにBPだけでなく累計87件を確認する。',
  'Check the board and green ! markers before trips. Recheck for new work after major battles, then report every quest. Aim for 87 reported by the end of Chapter 8, not just high BP.');
remake(5, 'MONS_NOTE_COMP', second,
  '先打委託限定敵人。閃耀波姆和強化版分開登錄，沿街道打碎壺找「＋」版；第 8 章再按地區補缺項。',
  '先打委托限定敌人。闪耀波姆和强化版分开登录，沿街道打碎罐子找“＋”版；第 8 章再按地区补缺项。',
  '依頼限定の敵を優先。シャイニングポムとポム＋は別々に倒す。街道の壺を壊して＋を探し、8章で地域別の漏れを埋める。',
  'Prioritize quest-only enemies. Record both Shining Poms and their + variants; break roadside pots to find the latter. Recheck the regional lists in Chapter 8.');
remake(8, 'FISH_COMP', second,
  '第 8 章先到瓦雷利亞湖釣湖主，再到王都南街區的釣公師團補餌。終章對照攻略釣點表，逐種補齊其餘魚類。',
  '第 8 章先到瓦雷利亚湖钓湖主，再去王都南街区的钓公师团补饵。终章对照攻略钓点表，逐种补齐其余鱼类。',
  '8章にヴァレリア湖畔でダイナトラードを釣り、王都南街区の釣公師団で餌を補充。終章の釣り場表と手帳を照合して残りを釣る。',
  'Catch the lake master at Valleria Lake in Chapter 8. Restock bait at the fishing guild in southern Grancel and use the guide’s finale fishing table for missing species.');
remake(10, 'TBOX_COUNT', second,
  '從 REWARD 查累計數。序章小要塞深處戰前應有 29 箱，第 3 章末登機前 168 箱，第 7 章末 435 箱。第 8 章沒有新增寶箱，先補漏再進終章。',
  '从 REWARD 查累计数。序章小要塞深处战前应有 29 箱，第 3 章末登机前 168 箱，第 7 章末 435 箱。第 8 章没有新增宝箱，先补漏再进终章。',
  'リワードの累計を確認。序章の小要塞最奥戦前29個、3章末の搭乗前168個、7章末435個。8章には新規分がないので、終章前に不足を補う。',
  'Check REWARD for 29 before the prologue fort boss, 168 before boarding at the end of Chapter 3 and 435 after Chapter 7. No new chests appear in Chapter 8; backtrack for gaps.');
remake(25, 'ARTS_USE_COUNT', command,
  '指令戰鬥選魔法，優先施放低消耗的弱點屬性魔法。等驅動完成再清場，單純配置迴路不算施放。',
  '指令战斗选择魔法，优先施放低消耗的弱点属性魔法。等驱动完成再清场，仅配置回路不算施放。',
  'コマンドバトルで低消費の弱点属性アーツを選ぶ。駆動が終わる前に敵を全滅させない。クオーツを組むだけでは発動にならない。',
  'In Command Battle, pick a low-EP Art matching a weakness. Let it finish casting before wiping the group; simply equipping quartz is not a cast.');
remake(28, 'OVERDRIVE_COUNT', command,
  '輪到身上發光的隊員時，長按超能驅動指令。趁兩回合強化期攻擊，順便觸發勇猛攻擊；計算的是啟動次數。',
  '轮到身上发光的队员时，长按超能驱动指令。趁两回合强化期攻击，顺便触发勇猛攻击；计算的是启动次数。',
  'オーラをまとった仲間の手番でオーバードライブを長押し。強化中の2ターンは攻撃してブレイブアタックも稼ぐ。数えるのは発動回数。',
  'When a glowing ally gets a turn, hold the Overdrive command. Attack during the two boosted turns for Brave Attacks. Count activations, not boosted turns.');
remake(31, 'FBATTLE_KILL_COUNT', quick,
  '在迅捷戰鬥精準閃避蓄滿能量，用戰技擊倒敵人。量表滿兩格可改用範圍連攜攻擊，收尾前別切進指令戰鬥。',
  '在迅捷战斗精准闪避蓄满能量，用战技击败敌人。量表满两格可改用范围连携攻击，收尾前别切进指令战斗。',
  'クイックバトルでジャスト回避からクラフト攻撃へ。ゲージ2本なら連携攻撃で一掃。コマンドバトルへ切り替えず倒し切る。',
  'Perfect-dodge to charge a Craft attack in Quick Battle. Spend two Brave Gauge segments on a wide Brave Rush when available. Do not switch to Command Battle for the kill.');
remake(35, 'NIGHTMARE', roadmap,
  '先以普通難度收集裝備。讀取通關檔另開 NIGHTMARE，把敵人等級 +75 關掉，從頭到尾維持難度。等級挑戰另開一輪。',
  '先以普通难度收集装备。读取通关存档另开 NIGHTMARE，关闭敌人等级 +75，全程维持难度。等级挑战另开一轮。',
  '通常難度で装備を揃え、クリアデータから敵Lv＋75を外してナイトメアを開始。途中で難易度を下げず、レベル加算の挑戦は別周にする。',
  'Build gear on a lower difficulty. Start Nightmare from clear data with Enemy Level +75 disabled. Keep Nightmare throughout and do the level-boost challenge separately.');

function story(n, ...copy) {
  remake(39 + n, 'SCENARIO_' + n, n === 9 ? roadmap : second, ...copy);
}
story(0,
  '訓練先通過水道，再走森林與小要塞。進要塞深處前另存，完成最後的訓練戰和章末事件；序章不能回報委託。',
  '训练先通过水道，再走森林和小要塞。进入要塞深处前另存，完成最后的训练战和章末事件；序章不能汇报委托。',
  '水道、森、小要塞の順に進む。最奥前に別枠保存し、最後の訓練戦と章末イベントを終える。序章中の依頼報告は不要。',
  'Clear the channel, forest and training fortress in order. Save before the innermost room and finish the final training fight and scenes. Quest reporting opens later.');
story(1,
  '進王立學園前先檢查盧安支線。到舊校舍地下遺跡 B2 最深處打完戰鬥，再完成協會報告。',
  '进入王立学园前先检查卢安支线。到旧校舍地下遗迹 B2 最深处完成战斗，再向协会汇报。',
  '王立学園へ入る前にルーアンの依頼を確認。旧校舎地下遺跡B2Fの最奥で戦闘を終え、支部で報告する。',
  'Check Ruan requests before entering the academy. Reach the far end of B2 in the old schoolhouse ruins, win the battle and finish the guild report.');
story(2,
  '在蔡斯追查地震，深入溫泉源頭。深處戰前核對寶箱累計 134 個，戰後回協會報告。',
  '在蔡斯追查地震，深入温泉源头。深处战前核对宝箱累计 134 个，战后回协会汇报。',
  'ツァイスの地震調査から温泉の源流へ。最奥戦前に宝箱累計134個を確認し、勝利後に支部に報告。',
  'Investigate the Zeiss earthquakes and follow the route to the hot spring source. Check for 134 chests before the fight, then win and report back.');
story(3,
  '在王都完成茶會事件後補做委託。到格蘭賽爾機場前另存，核對累計 168 箱後辦理登機。',
  '在王都完成茶会事件后补做委托。到格兰塞尔机场前另存，核对累计 168 箱后办理登机。',
  '王都のお茶会事件後に残った依頼を済ませる。グランセル空港で搭乗手続きに進む前に別枠保存し、宝箱168個を確認。',
  'Finish the tea party case and remaining Grancel requests. Save before check-in at the airport and check for 168 chests before boarding.');
story(4,
  '調查洛連特的濃霧，進入森林深處前核對 223 箱。打完戰鬥後回協會報告。',
  '调查洛连特的浓雾，进入森林深处前核对 223 箱。完成战斗后回协会汇报。',
  'ロレントの霧を調べ、ミストヴァルド最奥戦前に宝箱223個を確認。勝利後に支部へ戻って報告。',
  'Investigate the fog around Rolent. Check for 223 chests before the deep forest fight, win and report to the guild.');
story(5,
  '在柏斯討伐三隻通緝魔獸後回報。前往古龍棲息地，在最深處戰前另存，打完後看完章末事件。',
  '在柏斯讨伐三只通缉魔兽后汇报。前往古龙栖息地，最深处战前另存，获胜后看完章末事件。',
  'ボースで手配魔獣3体を倒して報告。古竜の棲み処の最奥戦前で別枠保存し、勝利後に章末まで進める。',
  'Defeat the three wanted monsters around Bose and report back. Save before the fight deep in the dragon’s lair, then finish the chapter scenes.');
story(6,
  '研究所 4 樓的戰鬥後還有一段。繼續到飛船格納庫，深處戰前確認寶箱累計 325 箱，再完成撤離。',
  '研究所 4 楼战斗后还有一段。继续到飞船机库，深处战前确认宝箱累计 325 箱，再完成撤离。',
  '研究所4階の戦闘だけでは終わらない。グロリアス格納庫最奥の戦闘前に宝箱325個を確認し、脱出まで進める。',
  'Continue past the research facility’s fourth-floor battle. Check for 325 chests before the Glorious hangar fight, then complete the escape.');
story(7,
  '依序攻略翡翠、紅蓮、紺碧、琥珀四塔。各塔頂戰前的累計寶箱可比對 347、382、405、435，最後一塔後繼續主線。',
  '依次攻略翡翠、红莲、绀碧、琥珀四塔。各塔顶战前的累计宝箱可核对 347、382、405、435，最后一塔后继续主线。',
  '翡翠・紅蓮・紺碧・琥珀の順に攻略。屋上戦前の累計宝箱は順に347・382・405・435個。最後の塔の後も本編を進める。',
  'Clear the towers in order. Before the four rooftop battles, compare cumulative chest totals of 347, 382, 405 and 435. Continue the story after the last tower.');
story(8,
  '逐一把零力場發生器送到各協會分部。與王城聯絡前先檢查各地救援委託並回報，再推進王都事件。',
  '逐一把零力场发生器送到各协会分部。与王城联络前检查各地救援委托并汇报，再推进王都事件。',
  '各支部に零力場発生器を届ける。王城へ連絡する前に各地の救出依頼と報告を済ませ、王都の事件を進める。',
  'Deliver the Zero Field Generators to the guild branches. Finish and report regional rescue work before contacting the castle, then follow the events in Grancel.');
story(9,
  '進入中樞塔前另存。逐層推進、在最後連戰前回復，打完繼續到結局並保留通關資料。',
  '进入中枢塔前另存。逐层推进，在最后连续战斗前回复，获胜后继续到结局并保留通关存档。',
  'アクシスピラー突入前に別枠保存。各層を進んで連戦前に回復し、勝利後は結末まで進めてクリアデータを残す。',
  'Save before Axis Pillar. Climb the floors and heal before the consecutive battles. Continue through the ending and keep the clear data.');

export function skyExtraTip(gameId, id) {
  if (gameId === 'sky-fc') return fc.get(id);
  if (gameId === 'sky-2nd') return sc.get(id);
  return undefined;
}
