const falcom = 'Nihon Falcom';
const soundtrack = 'Falcom Sound Team jdk';

function youtube(id, title, kind = 'opening', credit = falcom) {
  return {
    title, kind, credit,
    source: `https://www.youtube.com/watch?v=${id}`,
    embed: `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0`,
  };
}

export const backgroundMusic = {
  ...youtube('6Dve35fRF6M', '女神の唄 -Instrumental Ver.-', 'soundtrack', soundtrack),
  album: 'https://www.falcom.co.jp/music-data/mu-0111-00',
};

export const gameMusic = {
  'sky-fc': youtube('p5itmzOja90', '空の軌跡', 'opening', soundtrack),
  'sky-sc': youtube('HCNW7NBWsCw', '銀の意志 金の翼', 'opening', soundtrack),
  'sky-3rd': youtube('nN16oxtWb1U', 'Cry for me, cry for you', 'opening', soundtrack),
  'sky-1st': youtube('8JEtdflAT64', '空の軌跡 -the 1st Edition-'),
  'sky-2nd': youtube('6NiqCCKaed4', '銀の意志 金の翼'),
  zero: youtube('FdrRo-DqTBY', 'way of life', 'opening', soundtrack),
  azure: youtube('TH-tJ_9NxI0', '碧い軌跡', 'opening', soundtrack),
  'cold-steel': youtube('Cc1uQi234qw', '明日への鼓動', 'opening', soundtrack),
  'cold-steel-2': youtube('1VW9x8VL7CM', '閃光の行方', 'opening', soundtrack),
  'cold-steel-3': youtube('mXKU6BvfLbM', '行き着く先', 'opening', soundtrack),
  'cold-steel-4': youtube('ukZ5ujjHe9I', '明日への軌跡', 'opening', soundtrack),
  reverie: youtube('LuPkbBSSQF0', 'NO END NO WORLD'),
  daybreak: youtube('nr4cm3zUt_k', '名もなき悪夢の果て (Short Ver.)', 'opening', soundtrack),
  'daybreak-2': youtube('GpNOttwfdbY', 'CRIMSON SiN'),
  horizon: youtube('Cy_V15EDsJE', 'シロイセカイ'),
  nayuta: youtube('MxEhDBBvoJs', '那由多の星の物語', 'opening', soundtrack),
  'ys-vs-trails': {
    ...youtube('BtTnl7mW6rA', null, 'trailer', 'refint / games'),
    soundtrack: { title: 'D.A.Y./BREAK', url: 'https://music.apple.com/us/album/493223842?i=493223843' },
  },
  akatsuki: youtube('eVdVKOOuRec', null, 'trailer', 'USERJOY JAPAN'),
  'akatsuki-mobile': youtube('4ivpgAqFRBc', null, 'trailer', 'USERJOY JAPAN'),
  'northern-war': youtube('exXzVs0bgtU', null, 'trailer', 'USERJOY'),
};

export const musicCopy = {
  'zh-Hant': {
    heading: '作品音樂', opening: '片頭曲', soundtrack: '原聲帶曲目', trailer: '官方預告配樂',
    close: '關閉播放器', source: '在 YouTube 開啟',
    background: '女神之歌（器樂版）', mute: '靜音背景音樂', enable: '播放背景音樂',
    pending: '官方尚未公開主題曲。',
  },
  'zh-Hans': {
    heading: '作品音乐', opening: '片头曲', soundtrack: '原声带曲目', trailer: '官方预告配乐',
    close: '关闭播放器', source: '在 YouTube 打开',
    background: '女神之歌（器乐版）', mute: '静音背景音乐', enable: '播放背景音乐',
    pending: '官方尚未公开主题曲。',
  },
  ja: {
    heading: '作品の音楽', opening: 'オープニング曲', soundtrack: 'サウンドトラック収録曲', trailer: '公式PVの楽曲',
    close: 'プレーヤーを閉じる', source: 'YouTubeで開く',
    background: '女神の唄 -Instrumental Ver.-', mute: 'BGMをミュート', enable: 'BGMを再生',
    pending: '公式の主題曲は未発表です。',
  },
  en: {
    heading: 'Game music', opening: 'Opening theme', soundtrack: 'Soundtrack track', trailer: 'Music from the official trailer',
    close: 'Close player', source: 'Open on YouTube',
    background: 'Megami no Uta (Instrumental)', mute: 'Mute background music', enable: 'Play background music',
    pending: 'The official theme has yet to be announced.',
  },
};
