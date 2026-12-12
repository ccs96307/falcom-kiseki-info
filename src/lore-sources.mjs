const falcom = 'https://www.falcom.co.jp';
const cle = 'https://www.cloudedleopardent.com/game';
const nis = 'https://thelegendofheroes.com';

export function text(hant, hans, ja, en) {
  return { 'zh-Hant': hant, 'zh-Hans': hans, ja, en };
}

export const loreSources = {
  imperialHistory: ['Falcom · 閃の軌跡 年表', falcom + '/sen/world/zemlya.html'],
  republicHistory: ['Falcom · 黎の軌跡 キーワード', falcom + '/kuro/story/keyword.html'],
  republicHistoryZh: ['雲豹娛樂 · 黎之軌跡 關鍵詞彙', cle + '/kuro/zh/story/keyword.html'],
  republicHistoryEn: ['NIS America · Daybreak Keywords', nis + '/daybreak/story/keyword'],
  skyStory: ['Falcom · 空の軌跡 the 1st', falcom + '/sora/story/'],
  skyStoryZh: ['雲豹娛樂 · 空之軌跡 the 2nd 序幕', cle + '/sora2/zh-hant/story/'],
  skyThird: ['Marvelous USA / XSEED · Trails in the Sky the 3rd', 'https://www.xseedgames.com/games/the-legend-of-heroes-trails-in-the-sky-the-3rd/'],
  crossbell: ['雲豹娛樂 · 零之軌跡：改／碧之軌跡：改', cle + '/zeroao/zh/'],
  crossbellJa: ['Falcom · 零の軌跡：改／碧の軌跡：改', falcom + '/zeroao/'],
  crossbellResolution: ['雲豹娛樂 · 創之軌跡 再獨立之日', cle + '/hajimari/zh/story/crossbell.html'],
  elieOccupation: ['NIS America · Cold Steel IV — Elie', nis + '/tocs4/character/elie.php'],
  classSeven: ['雲豹娛樂 · 閃之軌跡 I・II：改', cle + '/sen1sen2/nspc/zh/'],
  classSevenJa: ['Falcom · 閃の軌跡 登場人物', falcom + '/sen/chara.html'],
  branchCampus: ['Falcom · 閃の軌跡 III 序章回顧', falcom + '/sen4/introduction/digest/sen3_00.html'],
  branchCampusZh: ['雲豹娛樂 · 閃之軌跡 III・IV（含劇透）', cle + '/sen3sen4/nspc/zh/'],
  daybreakStory: ['Falcom · 黎の軌跡 発表', falcom + '/ir-data/20201217-3'],
  daybreak2Story: ['Falcom · 黎の軌跡 II ストーリー', falcom + '/kuro2/story/'],
  daybreak2StoryEn: ['NIS America · Daybreak II Story', nis + '/daybreak2/story'],
  daybreak2CastZh: ['雲豹娛樂 · 黎之軌跡 II 角色（含劇透）', cle + '/kuro2/zh/character/'],
  horizonCastZh: ['雲豹娛樂 · 界之軌跡 角色（含劇透）', cle + '/kai/zh/character/'],
  horizonCastEn: ['NIS America · Horizon Characters', nis + '/horizon/characters'],
  horizonCastJa: ['Falcom · 界の軌跡 キャラクター', falcom + '/kai/character/'],
  aliciaEn: ['Marvelous USA / XSEED · Trails Series Localization Blog #2', 'https://www.xseedgames.com/2017/04/06/the-legend-of-heroes-trails-series-localization-blog-2/'],
};

export function skyNames(slug) {
  const source = (suffix, lang) => [`雲豹娛樂 · 空之軌跡 the 1st (${lang})`, `${cle}/sora/${suffix}/character/${slug}.html`];
  return {
    'zh-Hant': source('zh-hant', '繁體中文'),
    'zh-Hans': source('zh-hans', '简体中文'),
    ja: ['Falcom · 空の軌跡 the 1st', `${falcom}/sora/character/${slug}.html`],
    en: source('zh-hant', 'English name'),
  };
}

export function calvardNames(slug, family = 'kuro') {
  return {
    'zh-Hant': ['雲豹娛樂 · 黎之軌跡', `${cle}/${family}/zh/character/${slug}.html`],
    ja: ['Falcom · 黎の軌跡', `${falcom}/${family}/character/${slug}.html`],
    en: ['NIS America · Trails through Daybreak II', `${nis}/daybreak2/characters/${slug}`],
  };
}
