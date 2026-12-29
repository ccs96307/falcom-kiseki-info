const falcom = 'https://www.falcom.co.jp';
const cle = 'https://www.cloudedleopardent.com';
const userjoy = 'https://company.ujj.co.jp/company/history.aspx';
const history = falcom + '/kiseki20th/';
const skyRemakePlatforms = ['Switch 2', 'Switch', 'PS5', 'Steam'];

function localized(zhHant, zhHans, ja, en) {
  return { 'zh-Hant': zhHant, 'zh-Hans': zhHans, ja, en };
}

function game(id, arc, type, date, platforms, source, title, summary, relation) {
  return { id, arc, type, date, platforms, source, title, summary, relation };
}

export const games = [
  game('sky-fc', 'liberl', 'main', '2004-06-24', ['Windows'], falcom + '/games-data/sorafc',
    localized('空之軌跡 FC', '空之轨迹 FC', '空の軌跡 FC', 'Trails in the Sky FC'),
    localized('艾絲蒂爾與約書亞成為見習遊擊士，踏上巡遊利貝爾王國的旅程。', '艾丝蒂尔与约书亚成为见习游击士，踏上巡游利贝尔王国的旅程。', '準遊撃士のエステルとヨシュアが、リベール王国を巡る旅に出る。', 'Junior bracers Estelle and Joshua set out across the Kingdom of Liberl.')),
  game('sky-sc', 'liberl', 'main', '2006-03-09', ['Windows'], falcom + '/ir-data/20051124-1',
    localized('空之軌跡 SC', '空之轨迹 SC', '空の軌跡 SC', 'Trails in the Sky SC'),
    localized('接續 FC 的故事，艾絲蒂爾再次踏上旅程，追查威脅利貝爾的異變。', '接续 FC 的故事，艾丝蒂尔再次踏上旅程，追查威胁利贝尔的异变。', 'FCの直後、エステルはリベールを脅かす異変を追って再び旅立つ。', 'Picking up after FC, Estelle sets out again as strange events threaten Liberl.')),
  game('sky-3rd', 'liberl', 'main', '2007-06-28', ['Windows'], falcom + '/ir-data/20070323-1',
    localized('空之軌跡 the 3rd', '空之轨迹 the 3rd', '空の軌跡 the 3rd', 'Trails in the Sky the 3rd'),
    localized('凱文與莉絲成為故事主角，跟隨他們探索神祕的異世界。', '凯文与莉丝成为故事主角，跟随他们探索神秘的异世界。', 'ケビンとリースを主人公に、不思議な異世界を探索する。', 'Kevin and Ries take the lead as they explore a mysterious realm.')),
  game('sky-1st', 'liberl', 'remake', '2025-09-19', skyRemakePlatforms, falcom + '/sora/',
    localized('空之軌跡 the 1st', '空之轨迹 the 1st', '空の軌跡 the 1st', 'Trails in the Sky 1st Chapter'),
    localized('以 3D 場景和重新設計的戰鬥重現艾絲蒂爾與約書亞的第一趟旅程。', '以 3D 场景和重新设计的战斗重现艾丝蒂尔与约书亚的第一次旅行。', 'エステルとヨシュアの最初の旅を、3Dの舞台と新たな戦闘システムで描くフルリメイク。', 'A full remake of Estelle and Joshua’s first journey, with 3D environments and redesigned combat.'), 'sky-fc'),
  game('sky-2nd', 'liberl', 'remake', '2026-09-17', skyRemakePlatforms, falcom + '/page/wp-content/uploads/2026/04/260417_Twilight_ReleaseDate_jp.pdf#page=1',
    localized('空之軌跡 the 2nd', '空之轨迹 the 2nd', '空の軌跡 the 2nd', 'Trails in the Sky 2nd Chapter'),
    localized('《空之軌跡 SC》的完整重製版，接續 the 1st 的利貝爾冒險。', '《空之轨迹 SC》的完整重制版，接续 the 1st 的利贝尔冒险。', '『空の軌跡 SC』のフルリメイク。the 1stからリベールでの冒険が続く。', 'A full remake of Trails in the Sky SC that continues the Liberl adventure after 1st Chapter.'), 'sky-sc'),
  game('zero', 'crossbell', 'main', '2010-09-30', ['PSP'], falcom + '/games-data/zero',
    localized('零之軌跡', '零之轨迹', '零の軌跡', 'Trails from Zero'),
    localized('新進搜查官羅伊德加入克洛斯貝爾警察的特務支援課。', '新进搜查官罗伊德加入克洛斯贝尔警察的特别任务支援科。', '新人捜査官ロイドが、クロスベル警察の特務支援課に加わる。', 'Rookie investigator Lloyd joins the Crossbell Police Department’s Special Support Section.')),
  game('azure', 'crossbell', 'main', '2011-09-29', ['PSP'], falcom + '/games-data/ao',
    localized('碧之軌跡', '碧之轨迹', '碧の軌跡', 'Trails to Azure'),
    localized('特務支援課再度集結，面對牽動自治州命運的政治變局。', '特别任务支援科再次集结，面对牵动自治州命运的政治变局。', '特務支援課が再び集い、自治州の運命を揺るがす政治情勢に向き合う。', 'The Special Support Section reunites as political upheaval threatens Crossbell’s future.')),
  game('cold-steel', 'erebonia', 'main', '2013-09-26', ['PS3', 'PS Vita'], falcom + '/sen/product.html',
    localized('閃之軌跡', '闪之轨迹', '閃の軌跡', 'Trails of Cold Steel'),
    localized('黎恩加入托爾茲軍官學院的特科班 VII 班，透過實習走訪埃雷波尼亞帝國。', '黎恩加入托尔兹军官学院的特科班 VII 班，通过实习走访埃雷波尼亚帝国。', 'リィンはトールズ士官学院の特科クラスVII組に入り、実習で帝国各地を巡る。', 'Rean joins Thors Military Academy’s Class VII and visits the Erebonian Empire on field studies.')),
  game('cold-steel-2', 'erebonia', 'main', '2014-09-25', ['PS3', 'PS Vita'], falcom + '/sen2/product/game01.html',
    localized('閃之軌跡 II', '闪之轨迹 II', '閃の軌跡 II', 'Trails of Cold Steel II'),
    localized('帝國陷入內戰，黎恩踏上尋找失散同伴的旅程。', '帝国陷入内战，黎恩踏上寻找失散同伴的旅程。', '内戦が始まった帝国で、リィンは離れ離れになった仲間を探す。', 'As the empire falls into civil war, Rean sets out to find his scattered classmates.')),
  game('cold-steel-3', 'erebonia', 'main', '2017-09-28', ['PS4'], falcom + '/sen3/product/2017.html',
    localized('閃之軌跡 III', '闪之轨迹 III', '閃の軌跡 III', 'Trails of Cold Steel III'),
    localized('黎恩來到托爾茲第二分校擔任教官，帶領新一代 VII 班。', '黎恩来到托尔兹第二分校担任教官，带领新一代 VII 班。', 'リィンがトールズ第II分校の教官となり、新たなVII組を導く。', 'Rean becomes an instructor at Thors’ Branch Campus and leads a new Class VII.')),
  game('cold-steel-4', 'erebonia', 'main', '2018-09-27', ['PS4'], falcom + '/games-data/sen4_ps4',
    localized('閃之軌跡 IV — THE END OF SAGA', '闪之轨迹 IV — THE END OF SAGA', '閃の軌跡 IV — THE END OF SAGA', 'Trails of Cold Steel IV'),
    localized('新舊 VII 班共同面對危機，帝國篇在此迎來結局。', '新旧 VII 班共同面对危机，帝国篇在此迎来结局。', '新旧VII組が危機に立ち向かい、帝国編の物語が結末を迎える。', 'Both generations of Class VII face a new crisis in the finale of the Erebonian arc.')),
  game('reverie', 'bridge', 'main', '2020-08-27', ['PS4'], falcom + '/hajimari/',
    localized('創之軌跡', '创之轨迹', '創の軌跡', 'Trails into Reverie'),
    localized('羅伊德、黎恩與神祕人物「C」各有一條路線，交織出西塞姆利亞的故事。', '罗伊德、黎恩与神秘人物「C」各有一条路线，交织出西塞姆利亚的故事。', 'ロイド、リィン、謎の人物「C」の三つのルートが西ゼムリアを舞台に交錯する。', 'Three intersecting routes follow Lloyd, Rean, and the mysterious C across western Zemuria.')),
  game('daybreak', 'calvard', 'main', '2021-09-30', ['PS4'], falcom + '/kuro/product/',
    localized('黎之軌跡', '黎之轨迹', '黎の軌跡', 'Trails through Daybreak'),
    localized('地下萬事屋范恩接下一件委託，帶玩家走進卡爾瓦德共和國。', '地下万事屋范恩接下一件委托，带玩家走进卡尔瓦德共和国。', '裏解決屋ヴァンが一件の依頼を引き受け、カルバード共和国での物語が始まる。', 'A request for spriggan Van Arkride opens a new arc in the Republic of Calvard.')),
  game('daybreak-2', 'calvard', 'main', '2022-09-29', ['PS4', 'PS5'], falcom + '/games-data/kuro2',
    localized('黎之軌跡 II — CRIMSON SiN', '黎之轨迹 II — CRIMSON SiN', '黎の軌跡 II — CRIMSON SiN', 'Trails through Daybreak II'),
    localized('共和國發生新事件，范恩一行再次捲入調查。', '共和国发生新事件，范恩一行再次卷入调查。', '共和国で起きた新たな事件に、ヴァンたちが再び巻き込まれる。', 'A new incident in the republic pulls Van and his allies into another investigation.')),
  game('horizon', 'calvard', 'main', '2024-09-26', ['PS4', 'PS5'], falcom + '/games-data/kainokiseki',
    localized('界之軌跡 — 告別塞姆利亞', '界之轨迹 — 告别塞姆利亚', '界の軌跡 — Farewell, O Zemuria', 'Trails beyond the Horizon'),
    localized('大陸迎來太空計畫，范恩與來自各地的角色走向新的交會點。', '大陆迎来太空计划，范恩与来自各地的角色走向新的交会点。', '大陸で宇宙計画が進むなか、ヴァンと各地の登場人物たちの物語が交差する。', 'As a space program advances, the paths of Van and characters from across Zemuria converge.')),
  game('horizon-sequel', 'calvard', 'announced', null, ['Switch 2', 'PS5', 'Steam'],
    falcom + '/games-data/kai2',
    localized('界之軌跡 II — Welcome to NO WORLD', '界之轨迹 II — Welcome to NO WORLD', '界の軌跡Ⅱ — Welcome to NO WORLD', 'Trails beyond the Horizon II — Welcome to NO WORLD'),
    localized('范恩的最後旅程接續《界之軌跡》，為卡爾瓦德共和國篇收尾。Falcom 預定 2027 年推出。', '范恩的最后旅程接续《界之轨迹》，为卡尔瓦德共和国篇收尾。Falcom 预计 2027 年推出。', 'ヴァンの最後の旅を描く『界の軌跡』の続編。カルバード共和国編の完結作として2027年発売予定。', 'Van’s final journey follows Trails beyond the Horizon and concludes the Calvard arc. Falcom plans to release it in 2027.'), 'horizon'),
  game('nayuta', 'spinoffs', 'spinoff', '2012-07-26', ['PSP'], falcom + '/games-data/nayuta',
    localized('那由多之軌跡', '那由多之轨迹', '那由多の軌跡', 'The Legend of Nayuta: Boundless Trails'),
    localized('那由多在故鄉的小島邂逅諾伊，展開以四季變化為特色的動作冒險。', '那由多在故乡的小岛邂逅诺伊，展开以四季变化为特色的动作冒险。', 'ナユタが故郷の島でノイと出会い、四季が移り変わる世界を冒険するアクションRPG。', 'Nayuta meets Noi on his home island and begins an action RPG adventure shaped by the seasons.')),
  game('ys-vs-trails', 'spinoffs', 'spinoff', '2010-07-29', ['PSP'], falcom + '/ir-data/20100416-1',
    localized('伊蘇 vs. 空之軌跡 Alternative Saga', '伊苏 vs. 空之轨迹 Alternative Saga', 'イース vs. 空の軌跡 オルタナティブ・サーガ', 'Ys vs. Trails in the Sky: Alternative Saga'),
    localized('《伊蘇》與《空之軌跡》角色同台對戰的跨系列動作遊戲。', '《伊苏》与《空之轨迹》角色同台对战的跨系列动作游戏。', '『イース』と『空の軌跡』のキャラクターが対戦するクロスオーバーアクション。', 'A crossover action game featuring battles between characters from Ys and Trails in the Sky.')),
  game('akatsuki', 'spinoffs', 'spinoff', '2016-08-31', ['Windows'], userjoy,
    localized('曉之軌跡', '晓之轨迹', '暁の軌跡', 'Akatsuki no Kiseki'),
    localized('以原創遊擊士搭檔為主角的線上劇情 RPG，由 USERJOY 與 Falcom 共同開發。', '以原创游击士搭档为主角的在线剧情 RPG，由 USERJOY 与 Falcom 共同开发。', 'オリジナルの遊撃士コンビを主人公とする、USERJOYと日本ファルコムの共同開発オンラインRPG。', 'An online RPG developed by USERJOY and Falcom around an original pair of bracers.')),
  game('akatsuki-mobile', 'spinoffs', 'spinoff', '2019-08-27', ['iOS', 'Android', 'Switch'], userjoy,
    localized('曉之軌跡 Mobile', '晓之轨迹 Mobile', '暁の軌跡モバイル', 'Akatsuki no Kiseki Mobile'),
    localized('以《曉之軌跡》為基礎推出的版本，日本服務已結束。', '以《晓之轨迹》为基础推出的版本，日本服务已结束。', '『暁の軌跡』をベースにした派生作。日本でのサービスは終了。', 'An adaptation of Akatsuki no Kiseki. The Japanese service has ended.'), 'akatsuki'),
  game('northern-war', 'spinoffs', 'spinoff', '2023-12-06', ['iOS', 'Android'], falcom + '/games-data/sennw_userjoy',
    localized('閃之軌跡：Northern War', '闪之轨迹：Northern War', '閃の軌跡：Northern War', 'Trails of Cold Steel: Northern War'),
    localized('取材自電視動畫，從拉薇等人的視角描繪《閃 II》與《閃 III》之間的北方戰役。', '取材自电视动画，从拉薇等人的视角描绘《闪 II》与《闪 III》之间的北方战役。', 'TVアニメをもとに、ラヴィたちの視点で『閃II』と『閃III』の間の北方戦役を描く。', 'Based on the TV anime, this RPG follows Lavian and her allies in the Northern War between Cold Steel II and III.')),
];

export const gameReferences = {
  history,
  licensing: falcom + '/license/license-games',
  asianPortal: cle + '/game/kiseki/zh/',
};

function edition(date, region, platforms, languages, url, label) {
  return { date, region, platforms, languages, url, label };
}

const zh = ['zh-Hant', 'zh-Hans', 'ko'];
const jp = ['ja'];
const kai = localized('改・HD 強化版', '改・HD 强化版', '改・HDリマスター', 'Kai HD remaster');
const asia = localized('亞洲版', '亚洲版', 'アジア版', 'Asian edition');
const evolution = localized('Evolution', 'Evolution', 'Evolution', 'Evolution');
const english = localized('NIS America 英語版', 'NIS America 英语版', 'NIS America 英語版', 'NIS America English edition');
const adAstra = localized('星之彼方', '星之彼方', 'アド・アストラ', 'Ad Astra');
const japan = localized('日本版', '日本版', '日本版', 'Japanese edition');

export const editions = {
  'sky-fc': [edition('2015-06-11', 'jp', ['PS Vita'], jp, falcom + '/games-data/sorafcevo', evolution)],
  'sky-sc': [edition('2015-12-10', 'jp', ['PS Vita'], jp, falcom + '/games-data/sorascevo', evolution)],
  'sky-3rd': [edition('2016-07-14', 'jp', ['PS Vita'], jp, falcom + '/games-data/sora3rdevo', evolution)],
  'sky-1st': [
    edition('2025-09-19', 'asia', ['Switch 2', 'Switch', 'PS5'], zh, cle + '/game/sora/zh-hant/product/', asia),
    edition('2025-09-19', 'asia', ['Steam'], zh, cle + '/game/sora/zh-hans/product/', asia),
  ],
  'sky-2nd': [
    edition('2026-09-17', 'asia', ['Switch 2', 'Switch', 'PS5'], zh, cle + '/game/sora2/zh-hant/product/', asia),
    edition('2026-09-17', 'asia', ['Steam'], [...zh, 'ja', 'en', 'fr', 'de', 'es'], cle + '/game/sora2/zh-hans/', asia),
  ],
  zero: [
    edition('2012-10-18', 'jp', ['PS Vita'], jp, 'https://www.kadokawa.co.jp/product/game1533/', evolution),
    edition('2020-04-23', 'jp', ['PS4'], jp, falcom + '/games-data/zerokai', kai),
    edition('2026-09-10', 'west', ['Switch 2', 'PS5'], ['en'], 'https://www.nintendo.com/us/store/products/the-legend-of-heroes-trails-from-zero-switch-2/', english),
  ],
  azure: [
    edition('2014-06-12', 'jp', ['PS Vita'], jp, 'https://www.kadokawa.co.jp/product/game1529/', evolution),
    edition('2020-05-28', 'jp', ['PS4'], jp, falcom + '/zeroao/', kai),
    edition('2026-09-10', 'west', ['Switch 2', 'PS5'], ['en'], 'https://www.nintendo.com/us/store/products/the-legend-of-heroes-trails-to-azure-switch-2/', english),
  ],
  'cold-steel': [edition('2018-03-08', 'jp', ['PS4'], jp, falcom + '/sen/product.html', kai)],
  'cold-steel-2': [edition('2018-04-26', 'jp', ['PS4'], jp, falcom + '/sen2/', kai)],
  'cold-steel-3': [edition('2025-08-21', 'jp', ['PS5'], jp, falcom + '/kiseki_ps5', japan)],
  'cold-steel-4': [edition('2025-08-21', 'jp', ['PS5'], jp, falcom + '/kiseki_ps5', japan)],
  nayuta: [
    edition('2021-06-24', 'jp', ['PS4'], jp, falcom + '/games-data/nayutakai', kai),
    edition('2022-05-26', 'jp', ['Switch'], jp, falcom + '/nayuta-aa/', adAstra),
  ],
  reverie: [edition('2025-08-21', 'jp', ['PS5'], jp, falcom + '/kiseki_ps5', japan)],
};

export const gameGroups = ['liberl', 'crossbell', 'erebonia', 'bridge', 'calvard', 'spinoffs'];
