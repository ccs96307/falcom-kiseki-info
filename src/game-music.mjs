const falcom = 'Nihon Falcom';
const soundtrack = 'Falcom Sound Team jdk';

function youtube(id, title, kind = 'opening', credit = falcom) {
  return {
    title, kind, credit, provider: 'YouTube', autoplay: true,
    source: `https://www.youtube.com/watch?v=${id}`,
    embed: `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0`,
  };
}

function apple(album, track, title, kind = 'opening') {
  const path = `/us/album/${album}?i=${track}`;
  return {
    title, kind, credit: soundtrack, provider: 'Apple Music', autoplay: false,
    source: `https://music.apple.com${path}`,
    embed: `https://embed.music.apple.com${path}`,
  };
}

export const gameMusic = {
  'sky-fc': apple(502445161, 502445164, '空の軌跡'),
  'sky-sc': apple(504512217, 504512218, '銀の意志 金の翼'),
  'sky-3rd': youtube('nN16oxtWb1U', 'Cry for me, cry for you', 'opening', soundtrack),
  'sky-1st': youtube('8JEtdflAT64', '空の軌跡 -the 1st Edition-'),
  'sky-2nd': youtube('6NiqCCKaed4', '銀の意志 金の翼'),
  zero: apple(493236920, 493236922, 'way of life'),
  azure: apple(493216163, 493216166, '碧い軌跡'),
  'cold-steel': youtube('Cc1uQi234qw', '明日への鼓動', 'opening', soundtrack),
  'cold-steel-2': youtube('1VW9x8VL7CM', '閃光の行方', 'opening', soundtrack),
  'cold-steel-3': {
    title: '行き着く先', kind: 'opening', credit: soundtrack, provider: 'Spotify', autoplay: false,
    source: 'https://open.spotify.com/track/3HUhESMqsMdk9OgdU6WFt3',
    embed: 'https://open.spotify.com/embed/track/3HUhESMqsMdk9OgdU6WFt3',
  },
  'cold-steel-4': youtube('ukZ5ujjHe9I', '明日への軌跡', 'opening', soundtrack),
  reverie: youtube('LuPkbBSSQF0', 'NO END NO WORLD'),
  daybreak: youtube('nr4cm3zUt_k', '名もなき悪夢の果て (Short Ver.)', 'opening', soundtrack),
  'daybreak-2': youtube('GpNOttwfdbY', 'CRIMSON SiN'),
  horizon: youtube('Cy_V15EDsJE', 'シロイセカイ'),
  nayuta: apple(561940857, 561940862, '那由多の星の物語'),
  'ys-vs-trails': apple(493223842, 493223843, 'D.A.Y./BREAK', 'theme'),
  akatsuki: youtube('eVdVKOOuRec', null, 'trailer', 'USERJOY JAPAN'),
  'akatsuki-mobile': youtube('4ivpgAqFRBc', null, 'trailer', 'USERJOY JAPAN'),
  'northern-war': youtube('exXzVs0bgtU', null, 'trailer', 'USERJOY'),
};

export const musicCopy = {
  'zh-Hant': {
    heading: '作品音樂', opening: '片頭曲', theme: '主題曲', trailer: '官方預告配樂',
    open: '播放音樂', close: '關閉播放器', source: '在 {provider} 開啟',
    auto: '進入作品頁時自動開啟播放器',
    hint: '部分瀏覽器或音源需要在播放器內按下播放。',
    pending: '官方尚未公開主題曲。',
  },
  'zh-Hans': {
    heading: '作品音乐', opening: '片头曲', theme: '主题曲', trailer: '官方预告配乐',
    open: '播放音乐', close: '关闭播放器', source: '在 {provider} 打开',
    auto: '进入作品页时自动打开播放器',
    hint: '部分浏览器或音源需要在播放器内点击播放。',
    pending: '官方尚未公开主题曲。',
  },
  ja: {
    heading: '作品の音楽', opening: 'オープニング曲', theme: '主題曲', trailer: '公式PVの楽曲',
    open: '音楽を再生', close: 'プレーヤーを閉じる', source: '{provider}で開く',
    auto: '作品ページでプレーヤーを自動表示する',
    hint: 'ブラウザーや配信元によっては、プレーヤーで再生を押してください。',
    pending: '公式の主題曲は未発表です。',
  },
  en: {
    heading: 'Game music', opening: 'Opening theme', theme: 'Theme music', trailer: 'Music from the official trailer',
    open: 'Play music', close: 'Close player', source: 'Open in {provider}',
    auto: 'Open the player automatically on game pages',
    hint: 'Some browsers and providers require you to press play in the player.',
    pending: 'The official theme has yet to be announced.',
  },
};
