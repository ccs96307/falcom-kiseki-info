// Cross-checked against the English PS5 set, regional PSN lists, and CLE achievement schemas.
// Each position corresponds to a PSN trophy ID. CLE indexes encode the public Steam API suffix.
const editions = {
  zero: {
    psn: new Set([1415, 8601, 8602, 10120, 17777, 17778, 41976]),
    steam: [
      'ALL_ACHIEVEMENTS', // 0
      'AR_GETPOLICENOTE', // 1
      'AR_LOWERCLASS_1ST', // 2
      'AR_ALL_BATTLENOTE', // 3
      'AR_ALL_CLEAR_QUEST', // 4
      'AR_ALL_RECIPE', // 5
      'AR_ALL_QUARZ', // 6
      'AR_ALL_BOOK', // 7
      'AR_INTERIOR', // 8
      'AR_ALL_TREASUREBOX', // 9
      'AR_ALL_FISHING', // 10
      'AR_ALL_COOKING2', // 11
      'AR_ALL_COOKING3', // 12
      'AR_MANYGOLD', // 13
      'AR_PLAYTIME', // 14
      'AR_STRONGEST_WEAPON', // 15
      'AR_ANYONE_LEVEL50', // 16
      'AR_BATTLE100', // 17
      'AR_BATTLE200', // 18
      'AR_BATTLE300', // 19
      'AR_DESTROY_ENEMYS1000', // 20
      'AR_PARTYADVANTAGE100', // 21
      'AR_SBREAK100', // 22
      'AR_CANCEL_ARTS_100', // 23
      'AR_PINTCH', // 24
      'AR_BTBONUS_100', // 25
      'AR_3CHAINED_BATTLE', // 26
      'AR_KILL10ENEMY', // 27
      'AR_NODIE', // 28
      'AR_NORUNAWAY', // 29
      'AR_GAME_CLEAR_LOWLV', // 30
      'AR_GAME_CLEAR_HARD', // 31
      'AR_GAME_CLEAR_NIGHTMARE', // 32
      'AR_KILL_WANTED00', // 33
      'AR_KILL_WANTED01', // 34
      'AR_KILL_WANTED02', // 35
      'AR_KILL_WANTED03', // 36
      'AR_PROROGUE_CLEAR', // 37
      'AR_1ST_CLEAR', // 38
      'AR_2ND_CLEAR', // 39
      'AR_3RD_CLEAR', // 40
      'AR_4TH_CLEAR', // 41
      'AR_LAST_CLEAR', // 42
      'AR_SC_WITH_ELIE', // 43
      'AR_SC_WITH_TIO', // 44
      'AR_SC_WITH_RANDY', // 45
      'AR_COMBI_UP_ELIE', // 46
      'AR_COMBI_UP_TIO', // 47
      'AR_COMBI_UP_RANDY', // 48
    ],
    cle: [49, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
  },
  azure: {
    psn: new Set([2275, 8603, 8604, 10121, 20901, 20953, 42118]),
    steam: [
      'ALL_ACHIEVEMENTS', // 0
      'AR_ENIGMA2', // 1
      'AR_ALL_BATTLENOTE', // 2
      'AR_ALL_CLEAR_QUEST', // 3
      'AR_ALL_BOOK', // 4
      'AR_ALL_TREASUREBOX', // 5
      'AR_ALL_QUARZ', // 6
      'AR_INTERIOR', // 7
      'AR_CARMANIA', // 8
      'AR_ALL_FISHING', // 9
      'AR_ALL_RECIPE', // 10
      'AR_ALL_COOKING2', // 11
      'AR_ALL_COOKING3', // 12
      'AR_MANYGOLD', // 13
      'AR_PLAYTIME', // 14
      'AR_HORROR', // 15
      'AR_POMTTO', // 16
      'AR_BATTLE100', // 17
      'AR_BATTLE200', // 18
      'AR_BATTLE300', // 19
      'AR_DESTROY_ENEMYS1000', // 20
      'AR_PARTYADVANTAGE100', // 21
      'AR_SBREAK100', // 22
      'AR_CANCEL_ARTS_100', // 23
      'AR_BTBONUS_100', // 24
      'AR_3CHAINED_BATTLE', // 25
      'AR_KILL10ENEMY', // 26
      'AR_KILL16ENEMY', // 27
      'AR_BURST', // 28
      'AR_STRONGEST_WEAPON', // 29
      'AR_MASTERQUARTZ', // 30
      'AR_ARTSMASTER', // 31
      'AR_LEVEL120', // 32
      'AR_ALL_COMBICRAFT', // 33
      'AR_CLASS_1ST', // 34
      'AR_GAME_CLEAR_HARD', // 35
      'AR_GAME_CLEAR_NIGHTMARE', // 36
      'AR_ALL_FLAGMENT', // 37
      'AR_KUROMAKU', // 38
      'AR_KILL_WANTED', // 39
      'AR_KILL_ARIANLOAD', // 40
      'AR_PROROGUE_CLEAR', // 41
      'AR_1ST_CLEAR', // 42
      'AR_2ND_CLEAR', // 43
      'AR_INT_CLEAR', // 44
      'AR_3RD_CLEAR', // 45
      'AR_4TH_CLEAR', // 46
      'AR_5TH_CLEAR', // 47
      'AR_LAST_CLEAR', // 48
      'AR_COMBI_UP_ELIE', // 49
      'AR_COMBI_UP_TIO', // 50
      'AR_COMBI_UP_RANDY', // 51
      'AR_COMBI_UP_NOEL', // 52
      'AR_COMBI_UP_WAZY', // 53
      'AR_COMBI_UP_RIXIA', // 54
      'AR_COMBI_UP_DUDLEY', // 55
      'AR_KIZUNA_ETC', // 56
    ],
    cle: [57, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56],
  },
};

export function crossbellAchievementKey(gameId, key) {
  const edition = editions[gameId];
  if (!edition) return undefined;
  const psn = /^psn-(\d+)-(\d+)$/.exec(key);
  if (psn) return edition.psn.has(Number(psn[1])) ? edition.steam[Number(psn[2])] : undefined;
  const cle = /^NEW_ACHIEVEMENT_(\d+)$/.exec(key);
  return cle ? edition.steam[edition.cle.indexOf(Number(cle[1]))] : key;
}
