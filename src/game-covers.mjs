const steamLibrary = 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/';
const steamStore = 'https://store.steampowered.com/app/';

function steamCover(appId, header) {
  return {
    image: header ?? `${steamLibrary}${appId}/library_600x900.jpg`,
    source: `${steamStore}${appId}/`,
    credit: 'Steam',
    width: header ? 460 : 300,
    height: header ? 215 : 450,
  };
}

function trailerCover(videoId, credit) {
  return {
    image: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
    source: `https://www.youtube.com/watch?v=${videoId}`,
    credit,
    width: 320,
    height: 180,
  };
}

export const gameCovers = {
  'sky-fc': steamCover(251150),
  'sky-sc': steamCover(251290),
  'sky-3rd': steamCover(436670),
  'sky-1st': steamCover(3375780),
  'sky-2nd': steamCover(4225980, 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4225980/4d0a1769f70fbdd8d1d84d0ce06c21bb5c2d0790/header.jpg'),
  zero: steamCover(1668510),
  azure: steamCover(1668520),
  'cold-steel': steamCover(538680),
  'cold-steel-2': steamCover(748490),
  'cold-steel-3': steamCover(991270),
  'cold-steel-4': steamCover(1198090),
  reverie: steamCover(1668540),
  daybreak: steamCover(2138610),
  'daybreak-2': steamCover(2668430),
  horizon: steamCover(3316940, 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3316940/b0313637ada94f14979cf3712552feb50b6aa393/header.jpg'),
  'horizon-sequel': {
    source: 'https://www.falcom.co.jp/ir-data/20271217_1',
    credit: 'Nihon Falcom',
    width: 1200,
    height: 1200,
  },
  nayuta: steamCover(1668530),
  'ys-vs-trails': steamCover(1794880),
  akatsuki: trailerCover('eVdVKOOuRec', 'USERJOY JAPAN'),
  'akatsuki-mobile': {
    image: 'https://prcdn.freetls.fastly.net/release_image/37860/102/37860-102-11fec477d975a4a98b159460df1b1980-1920x1080.jpg?auto=webp&fit=bounds&format=jpeg&height=480&width=720',
    source: 'https://prtimes.jp/main/html/rd/p/000000102.000037860.html',
    credit: 'Mobcast Games / USERJOY',
    width: 720,
    height: 405,
  },
  'northern-war': trailerCover('exXzVs0bgtU', 'USERJOY'),
};
