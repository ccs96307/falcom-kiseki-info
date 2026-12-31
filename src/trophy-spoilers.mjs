import { crossbellAchievementKey } from './crossbell-achievement-keys.mjs';

// Editorial spoiler policy, not the platform's hidden/visible flag. Protect
// chapter names, routes, named bosses, party reveals and relationship outcomes.
// "Earn an S rank in any chapter" or "finish on Nightmare" alone is safe.
const range = (first, last) => Array.from({ length: last - first + 1 }, (_, n) => first + n);

// Stable trophy numbers within each game's PSN sets (including regional aliases).
// The Vita Sky games have different content from both Steam and the remakes.
// A few otherwise mundane collections also name late enemies in their solutions.
const numbered = {
  'sky-fc': new Set([0, 1, ...range(3, 8), 16, 21, 24, 27, 35, 38, 39]),
  'sky-sc': new Set([1, ...range(3, 12), 16, 20, 21, 25, 29, 32, 40, 42, ...range(43, 51)]),
  'sky-3rd': new Set([...range(1, 11), 15, 18, 19, ...range(23, 27), 40, 41, 43, ...range(46, 51)]),
  'sky-1st': new Set([1, ...range(35, 42)]),
  'sky-2nd': new Set([0, 1, 3, ...range(36, 48)]),
  'cold-steel': new Set([4, 16, ...range(30, 50)]),
  'cold-steel-2': new Set([2, 4, 9, 21, 28, 29, ...range(31, 50)]),
  'cold-steel-3': new Set([5, 7, ...range(29, 52)]),
  'cold-steel-4': new Set([3, 4, 7, 9, ...range(31, 52)]),
  reverie: new Set([4, 7, ...range(36, 52)]),
  daybreak: new Set(range(40, 52)),
  'daybreak-2': new Set([8, 14, 20, 21, ...range(42, 52)]),
  horizon: new Set([24, ...range(43, 52)]),
  nayuta: new Set([1, ...range(33, 47)]),
  'ys-vs-trails': new Set([...range(1, 6), 16, 17, 18, 19, 21, 22, 38]),
};

// Shared Steam schema names, after removing the game's optional TROPHY prefix.
const storyKey = /^(?:CLEARPROLOGUE|CLEARCHAPTER\d+|SCENARIO_.+|KIZUNA_.+|BOSS\d+|FDUNGEON_BOSS_CLEAR|CL_(?:HG)?STORY(?:_.+)?)$/;
const specialKeys = {
  'sky-fc': ['ALLWEAPONS', 'ALLARMOR', 'BABYSITTER', 'DEFEATLORENCE', 'CHOOSEGIRLS', 'CHOOSEBOYS', 'LASTBOSSNOSCRAFT'],
  'sky-sc': ['FOLLOWANTON', 'NOGILBERTLOSS'],
  'sky-3rd': ['CLEARSTARDOORS', 'CLEARARENA_NIGHTMARE', 'BEATABYSSBOSSES', 'READGILBERTBOOK', 'BEATCASSIUS_NIGHTMARE', 'ALLTREASURETALKS'],
  'sky-1st': ['SEMI_BRACER_1ST', 'KILL_RORANS', 'KILL_TRAUMEREI_LV100'],
  'sky-2nd': ['PLATINUM', 'BRACER_1ST', 'BRACER_LV_MAX', 'KILL_LOWE', 'KILL_WEISMAN_LV175'],
  zero: ['AR_GETPOLICENOTE', 'AR_ALL_BATTLENOTE', 'AR_ALL_RECIPE', 'AR_CANCEL_ARTS_100', 'AR_BTBONUS_100', 'AR_KILL10ENEMY'],
  azure: ['AR_ENIGMA2', 'AR_ALL_BATTLENOTE', 'AR_ALL_CLEAR_QUEST', 'AR_CLASS_1ST', 'AR_ALL_TREASUREBOX',
    'AR_CANCEL_ARTS_100', 'AR_BTBONUS_100', 'AR_KILL16ENEMY', 'AR_ALL_COMBICRAFT', 'AR_ALL_FLAGMENT', 'AR_KUROMAKU', 'AR_KILL_ARIANLOAD'],
  'cold-steel': ['COMP_BATTLENOTE', 'STRONGEST_WEAPON'],
  'cold-steel-2': ['DECORATION', 'COMP_BATTLENOTE', 'GETALL_TREASURE', 'TBONUS', 'BASTER_ICEDEVIL', 'BLACKBOOK'],
  'cold-steel-3': ['GETALL_TREASURE', 'COMP_CHARANOTE'],
  'cold-steel-4': ['CLEAR_NIHGTMARE', 'COMP_QUEST', 'COMP_CHARANOTE', 'COMP_BOOKNOTE'],
  reverie: ['COMP_QUEST', 'COMP_CHARANOTE', 'FUN_VACATION'],
  'daybreak-2': ['CONNECT_MAX_COMP', 'HOLLOW_COMP', 'ISLAND_ACTIVITY_COMP', 'SCHOOL_ACTIVITY_COMP'],
  horizon: ['MEMENTO_ORB_COMP', 'SPA_COMP', 'CHALLENGE_BTL_CLEAR'],
  nayuta: ['GAMESTART', 'AFTERSTART'],
  'ys-vs-trails': ['CL_ARC_JOSHUA', 'CL_ARC_KROSE', 'CL_ARC_OLIVIER', 'CL_ARC_TITA', 'CL_ARC_RENNE', 'CL_ARC_LOWE',
    'SUPPAIR_LOWE_CAMPANELLA', 'SUPPAIR_RENNE_GILBERT', 'SUPPAIR_KROSE_OLHA'],
};

function protectedId(gameId, id) {
  // CLE's Crossbell lists are reordered. The same mapping also covers the
  // Switch record references and PSN localizations, including Korean.
  const crossbell = crossbellAchievementKey(gameId, id);
  if (crossbell && /^AR_(?:.+_CLEAR$|KILL_WANTED|SC_WITH_|COMBI_UP_|KIZUNA_)/.test(crossbell)) return true;
  const psn = /^psn-\d+-(\d+)$/.exec(id);
  if (psn && numbered[gameId]?.has(Number(psn[1]))) return true;
  if (gameId === 'cold-steel' || gameId === 'cold-steel-2') {
    const cle = /^NEW_ACHIEVEMENT_(\d+)_(\d+)$/.exec(id);
    if (cle) return numbered[gameId].has((Number(cle[1]) - 1) * 32 + Number(cle[2]));
  }
  if (gameId === 'horizon' && /^TROPHY_\d{3}$/.test(id)) return numbered.horizon.has(Number(id.slice(-3)));
  const key = crossbell ?? id.replace(/^S?TROPHY\d?_/, '');
  return storyKey.test(key) || specialKeys[gameId]?.includes(key) === true;
}

// Also inspect editorial copy: e.g. Azure's sixteen-kill tip reveals a boss
// even though neither the title nor the platform requirement names anyone.
// Always consider ALL translations together, never just the displayed locale.
const sensitiveText = [
  /\b(?:true ending|secret ending|final form|final boss|mastermind|betrayal|unmasked|joins? (?:your|the) party)\b/i,
  /(?:真|[隱隐]藏)[結结]局|真エンド|真のエンディング|最[終终](?:[形型][態态]|頭目|头目|ボス)|幕[後后]黑手|[黑黒]幕|真[實实]身[分份]|加入[隊队]伍|仲間になる/,
  /\b(?:Lorence|Loewe|Weissmann|Schwarzritter|Grimwood|Mariabell|Arianrhod|Steel Maiden|Azure Tree|End of Vermillion|Ishmelga)\b/i,
  /洛[倫伦]斯|ロランス|[劍剑]帝|剣帝|レーヴェ|[懷怀]斯曼|ワイスマン|[黑黒][騎骑]士|格里姆伍德|グリムウッド/,
  /[瑪玛][利莉][亞亚][貝贝][爾尔]|マリアベル|雅里安洛德|アリアンロード|[鋼钢]之[聖圣]女|鋼の聖女|碧之大[樹树]|碧の大樹|イシュメルガ/,
];
const storyRequirement = /\b(?:completed|cleared|finished) (?:the )?(?:(?:prologue|intermission|epilogue|finale|final chapter)\b|(?:chapter|act|part) (?:\d+|[IVX]+)\b)|(?:序章|終章|终章|最終話|第[\d一二三四五六七八九十]+[章話幕])\s*[「『《〈]/i;

export function isTrophySpoiler({ gameId, id, baseName, baseCondition, method }) {
  if (protectedId(gameId, String(id ?? ''))) return true;
  const requirement = (baseCondition ?? '').normalize('NFKC');
  if (storyRequirement.test(requirement)) return true;
  const copy = [baseName, requirement, ...Object.values(method?.tip ?? {}), ...Object.values(method?.label ?? {})].join('\n');
  return sensitiveText.some(pattern => pattern.test(copy));
}
