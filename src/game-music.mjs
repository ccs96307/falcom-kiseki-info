const falcom = 'Nihon Falcom';
const soundtrack = 'Falcom Sound Team jdk';

function youtube(id, title, kind = 'opening', credit = falcom) {
  return {
    title, kind, credit,
    source: `https://www.youtube.com/watch?v=${id}`,
    embed: `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0`,
  };
}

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
    open: '播放音樂', close: '關閉播放器', source: '在 YouTube 開啟',
    auto: '進入作品頁時自動播放',
    hint: '如果瀏覽器擋住有聲自動播放，請在影片上按播放。',
    pending: '官方尚未公開主題曲。',
  },
  'zh-Hans': {
    heading: '作品音乐', opening: '片头曲', soundtrack: '原声带曲目', trailer: '官方预告配乐',
    open: '播放音乐', close: '关闭播放器', source: '在 YouTube 打开',
    auto: '进入作品页时自动播放',
    hint: '如果浏览器阻止有声自动播放，请在视频上点击播放。',
    pending: '官方尚未公开主题曲。',
  },
  ja: {
    heading: '作品の音楽', opening: 'オープニング曲', soundtrack: 'サウンドトラック収録曲', trailer: '公式PVの楽曲',
    open: '音楽を再生', close: 'プレーヤーを閉じる', source: 'YouTubeで開く',
    auto: '作品ページで自動再生する',
    hint: '自動再生がブロックされた場合は動画の再生ボタンを押してください。',
    pending: '公式の主題曲は未発表です。',
  },
  en: {
    heading: 'Game music', opening: 'Opening theme', soundtrack: 'Soundtrack track', trailer: 'Music from the official trailer',
    open: 'Play music', close: 'Close player', source: 'Open on YouTube',
    auto: 'Autoplay on game pages',
    hint: 'If your browser blocks autoplay with sound, press play in the video.',
    pending: 'The official theme has yet to be announced.',
  },
};
