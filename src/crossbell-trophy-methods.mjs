import { crossbellAchievementKey } from './crossbell-achievement-keys.mjs';
import { crossbellStrategy } from './crossbell-trophy-strategies.mjs';
import { text } from './lore-sources.mjs';

const zeroGuide = 'https://steamcommunity.com/sharedfiles/filedetails/?id=3259263223';
const zeroFinale = 'https://gamefaqs.gamespot.com/pc/712681-the-legend-of-heroes-trails-from-zero/faqs/78210/final-chapter-crossbells-longest-day';
const zeroKai = 'https://trocon-syugi.com/zero-kai/';
const azureGuide = 'https://noisypixel.net/the-legend-of-heroes-trails-to-azure-complete-100-guide/';
const azureKai = 'https://trocon-syugi.com/ao-kai/';
const azurePlayerGuide = 'https://steamcommunity.com/sharedfiles/filedetails/?id=3419066327';

const method = (keys, source, ...copy) => [keys.split(' '), { source, tip: text(...copy) }];
const zeroCleLowLevel = {
  source: 'https://steamcommunity.com/achievements/1457520/',
  tip: text(
    '雲豹 Steam 英文條件寫低於 40 級。這版穩妥做法是讓全員在尾王結算後仍為 39 級或以下。用獨立存檔，只打必要戰。',
    '云豹 Steam 英文条件写低于 40 级。这版稳妥做法是让全员在最终战结算后仍在 39 级或以下。用单独存档，只打必要战。',
    'CLE版Steam英語の説明はLv.40未満。安全策として最終戦後も全員Lv.39以下を維持し、別枠データで必須戦闘だけ進める。',
    'Clouded Leopard’s English Steam description says below level 40. For this edition, take the conservative route and finish with everyone at level 39 or below. Keep a separate save and take only required fights.'),
};
const zeroCleTacticalBonus = {
  source: 'https://steamcommunity.com/achievements/1457520/',
  tip: text(
    '雲豹 Steam 英文條件寫高於 ×3.00。選會反覆詠唱的敵人，例如終章太陽堡壘的 Aka Manah。用低傷害戰技多次解除詠唱，把倍率推過 ×3.00 再收尾。',
    '云豹 Steam 英文条件写高于 ×3.00。选会反复咏唱的敌人，例如终章太阳堡垒的 Aka Manah。用低伤害战技多次解除咏唱，把倍率推过 ×3.00 再结束战斗。',
    'CLE版Steam英語の説明は×3.00超。終章のアカ・マナフなど駆動を繰り返す敵に低火力のクラフトで駆動解除を重ね、×3.00を超えてから倒す。',
    'Clouded Leopard’s English Steam description says over ×3.00. Repeatedly interrupt a caster such as Aka Manah in Sun Fort with weak Crafts, then win with the bonus above ×3.00.'),
};
const zeroVitaLowLevel = {
  source: 'https://psray.net/trophies/1415',
  tip: text(
    'Evolution 獎盃條件另要求 Normal 以上。從 Normal 起跑，留難度與低等進度專用檔。尾王結算後讓全員保在 40 級或以下。',
    'Evolution 奖杯条件另要求 Normal 以上。从 Normal 开始，留难度与低等级进度专用档。最终战结算后让全员在 40 级或以下。',
    'Evolutionのトロフィーにはノーマル以上という条件もある。ノーマルで別枠を用意し、最終戦後も全員Lv.40以下に抑える。',
    'The Evolution trophy also requires Normal or above. Start a separate Normal run and keep everyone at level 40 or lower through the final rewards.'),
};

const methods = {
  zero: [
    method('AR_ALL_TREASUREBOX', zeroGuide,
      '把開箱清單留到二周目再完整跑一遍。終章要接「地下空間的異變調查」進到周回專屬區域，才能補齊該區寶箱。可在 System → Record 看開箱比例。',
      '把开箱清单留到二周目再完整跑一遍。终章要接地下空间的异变调查，进入周目专属区域，才能补齐该区宝箱。可在 System → Record 查看开箱比例。',
      '周回で全宝箱を取り直す計画を立てる。終章の「ジオフロントの異変調査」で周回専用エリアの宝箱を回収。System→Recordで進捗を確認。',
      'Plan the full chest sweep for NG+. Accept Strange Phenomenon in the Geofront in the finale and collect its exclusive chests. Track your percentage under System → Record.'),
    method('AR_GAME_CLEAR_LOWLV', zeroFinale,
      '留一個突入終章迷宮前的低等存檔，只打必經戰鬥。結算前確保全隊不超過 40 級；兩位臨時加入者也可能超標，按來源處理這兩人在尾王戰的經驗值。',
      '留一个进入终章迷宫前的低等级存档，只打必经战斗。结算前确保全队不超过 40 级；两位临时队员也可能超标，按来源处理他们在最终战的经验值。',
      '終章ダンジョン突入前に低レベル用セーブを残し、必須戦闘だけ進める。クリア時に全員Lv.40以下となるよう、一時加入2名の最終戦の経験値も出典で確認。',
      'Keep a low-level save outside the finale dungeon and fight only mandatory encounters. Check the walkthrough’s advice on final-boss EXP for the two guests as well as the main party.'),
    method('AR_KILL_WANTED03', zeroFinale,
      '二周目終章從支援請求進入地下空間的新區域，擊敗深處的 Regna Veriel。沿途順手解析頭目與小怪，並開完箱子。',
      '二周目终章从支援请求进入地下空间的新区域，击败深处的 Regna Veriel。沿途顺手解析首领和小怪并开完箱子。',
      '周回終章の支援要請でジオフロントの新エリアへ入り、最奥でレグナ・ヴリエルを倒す。道中とボスを解析し宝箱も開封。',
      'Use the NG+ finale request to reach the new Geofront area and defeat Regna Veriel. Analyze the boss and other enemies and open the chests on the way.'),
    method('AR_COMBI_UP_ELIE AR_COMBI_UP_TIO AR_COMBI_UP_RANDY', zeroKai,
      '用平常的對話與隊伍選擇讓指定隊員成為好感最高的一位。終章在 IBC 16 樓觸發對話。多個角色可以用不同存檔保留各自分支，讀檔前確認已登錄。',
      '用平常对话和队伍选择让指定队员成为好感最高的一位。终章在 IBC 16 楼触发对话。多名角色可用不同存档保留分支，读档前确认已登记。',
      '会話・編成の選択で対象キャラの絆ポイントを最も高くし、終章のIBC16階で会話。複数人を狙う場合は分岐を別枠に保存し、記録を確認。',
      'Build the target character’s affinity through dialogue and party choices. Trigger their scene on IBC 16F in the finale. Keep separate branch saves and check the record before reloading.'),
  ],
  azure: [
    method('AR_POMTTO', azurePlayerGuide,
      '按章節清單逐位交換 Pom! Pom! Party! 對戰帳號，回支援課終端或可用終端補勝場。終章在飛船挑戰緹歐，她是最後一位。',
      '按章节清单逐个交换 Pom! Pom! Party! 对战账号，回支援科终端或其他终端补胜场。终章在飞船挑战提欧，她是最后一位。',
      '章別表に沿ってポムっと！の対戦アカウントを入手して、端末で順に倒す。最後は終章、飛行艇でティオに挑戦。',
      'Collect each Pom! Pom! Party! account by chapter and play through the unlocked opponents at a terminal. Challenge Tio, the last opponent, on the airship in the finale.'),
    method('AR_ALL_FLAGMENT', azureGuide,
      '沿劇情地圖找教團相關的結晶碎片，再拿去警局交給蕾貝卡分析。最後一片在終章碧之大樹入口附近，可拿到後先回城交付。',
      '沿剧情地图找教团相关的结晶碎片，再去警局交给蕾贝卡分析。最后一片在终章碧之大树入口附近，拿到后可先回城交付。',
      '教団端末のクオーツの欠片を集め、警察本部のレベッカに解析してもらう。最後の欠片は終章の碧の大樹の序盤にあり、入手後に一度戻って提出できる。',
      'Collect the cult’s quartz fragments and ask Rebecca at the police department to analyze them. The last is near the start of the Azure Tree; return to town and turn it in before going deeper.'),
    method('AR_KILL_WANTED', azureKai,
      '二周目終章先擊敗五頭周回追加魔獸，再到紅色濕地挑戰 Vermillion。按流程逐一解析，這批魔獸也關係戰鬥手冊。',
      '二周目终章先打败五头周目追加魔兽，再到红色湿地挑战 Vermillion。按流程逐一解析，这些魔兽也计入战斗手册。',
      '周回の終章で追加の隠し魔獣5体を倒し、紅き湿原でヴァーミリオンを撃破。戦闘手帳用の解析も忘れずに。',
      'Defeat the five NG+ finale cryptids, then fight Vermillion in the Scarlet Wetlands. Analyze the enemies for their combat notebook entries.'),
    method('AR_KILL_ARIANLOAD', azureKai,
      '終章到觀星之塔前另存。雅里安洛德的面具破損前後算兩筆戰鬥資料。若同時追全圖鑑，兩個階段都解析，並把戰鬥打贏。',
      '终章到观星塔前另存。雅里安洛德的面具破损前后算两笔战斗资料。若同时追全图鉴，两个阶段都解析并赢下战斗。',
      '終章の星見の塔の前で別枠セーブ。アリアンロードは兜の破損前後が別データなので、手帳も狙うなら両方を解析して勝つ。',
      'Save before the Stargazer’s Tower finale fight. Arianrhod’s masked and unmasked forms have separate enemy entries. For notebook completion, analyze both and finish the fight.'),
  ],
};

export function crossbellTrophyMethod(gameId, key) {
  const canonical = crossbellAchievementKey(gameId, key);
  if (!canonical) return null;
  if (gameId === 'zero' && key === 'NEW_ACHIEVEMENT_25') return zeroCleTacticalBonus;
  if (gameId === 'zero' && canonical === 'AR_GAME_CLEAR_LOWLV') {
    if (key === 'NEW_ACHIEVEMENT_30') return zeroCleLowLevel;
    if (/^psn-(1415|8601|8602)-30$/.test(key)) return zeroVitaLowLevel;
  }
  return methods[gameId].find(([keys]) => keys.includes(canonical))?.[1]
    ?? crossbellStrategy(gameId, canonical);
}
