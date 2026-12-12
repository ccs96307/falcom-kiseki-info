const cle = 'https://www.cloudedleopardent.com/game';
const nis = 'https://thelegendofheroes.com';

function entry(game, image, url, publisher = 'Clouded Leopard Entertainment') {
  return { game, image, source: [publisher, url] };
}

function sky(chapter, name) {
  const root = `${cle}/${chapter === 1 ? 'sora' : 'sora2'}/zh-hant`;
  return entry(`sky-${chapter === 1 ? '1st' : '2nd'}`,
    `${root}/assets/character/single/overall/${name}.webp`, `${root}/character/${name}.html`);
}

function skyThird(name, page = name) {
  const root = 'https://www.falcom.co.jp/sora_3rd/character';
  return entry('sky-3rd', `${root}/detail/${name}_01.gif`, `${root}/${page}.html`, 'Falcom');
}

function crossbell(name) {
  const root = `${cle}/zeroao/nspc/zh/`;
  return entry('zero', `${root}images/character/${name}.png`, `${root}#character`);
}

function azure(name, supporting = false) {
  const root = `${nis}/crossbell/azure/`;
  return entry('azure', `${root}img/characters/${supporting ? 'full/' : ''}${name}.webp`,
    `${root}character`, 'NIS America');
}

function steel(chapter, art) {
  const root = `${cle}/${chapter === 1 ? 'sen1sen2' : 'sen3sen4'}/nspc/zh/`;
  return entry(chapter === 1 ? 'cold-steel' : `cold-steel-${chapter}`,
    `${root}images/character/chara${art}.png`, `${root}#character`);
}

function steel4(name) {
  const root = `${nis}/tocs4`;
  return entry('cold-steel-4', `${root}/assets/character/detail/visual/${name}.png`,
    `${root}/character/${name}.php`, 'NIS America');
}

function reverie(route, name) {
  const root = `${cle}/hajimari/zh`;
  return entry('reverie', `${root}/assets/story/${route}/chr/visual/${name}.png`, `${root}/story/${route}.html`);
}

function calvard(game, name, group = 'main') {
  const roots = { daybreak: 'kuro', 'daybreak-2': 'kuro2', horizon: 'kai' };
  const root = `${cle}/${roots[game]}/zh`;
  const file = game === 'daybreak'
    ? `individual/chara/${group}/${name}.png`
    : `single/illust/${name}.webp`;
  return entry(game, `${root}/assets/character/${file}`, `${root}/character/${name}.html`);
}

const daybreak = (name, group) => calvard('daybreak', name, group);
const daybreak2 = name => calvard('daybreak-2', name);
const horizon = name => calvard('horizon', name);

export const portraits = {
  'alicia-ii': [sky(1, 'alicia'), sky(2, 'alicia')],
  'estelle-bright': [skyThird('estelle'), sky(1, 'estelle'), sky(2, 'estelle'), steel4('estelle')],
  'joshua-bright': [skyThird('joshua'), sky(1, 'joshua'), sky(2, 'joshua'), steel4('joshua')],
  'cassius-bright': [sky(1, 'cassius'), sky(2, 'cassius'), steel4('cassius')],
  'scherazard-harvey': [skyThird('schera'), sky(1, 'scherazard'), sky(2, 'scherazard'), steel4('scherazard')],
  'olivier-lenheim': [skyThird('olivier'), sky(1, 'olivier'), sky(2, 'olivier')],
  'kloe-rinz': [skyThird('klose'), sky(1, 'klose'), sky(2, 'klose'), steel4('klaudia')],
  'agate-crosner': [skyThird('agate'), sky(1, 'agate'), sky(2, 'agate'), reverie('characters', 'agate')],
  'tita-russell': [skyThird('tita'), sky(1, 'tita'), sky(2, 'tita'), reverie('characters', 'tita')],
  'albert-russell': [sky(1, 'russell'), sky(2, 'russell')],
  'renne-bright': [skyThird('renne'), sky(2, 'renne'), steel4('renne'), reverie('characters', 'renne'), daybreak2('renne')],
  'zin-vathek': [skyThird('zin'), sky(1, 'zin'), sky(2, 'zin'), daybreak('zin', 'sub'), daybreak2('zin')],
  'kevin-graham': [skyThird('kevin'), sky(2, 'kevin'), azure('kevin', true), horizon('kevin')],
  'ries-argent': [skyThird('ries'), azure('ries', true)],
  'lloyd-bannings': [crossbell('lloyd'), azure('lloyd'), steel4('lloyd'), reverie('crossbell', 'lloyd')],
  'elie-macdowell': [crossbell('elie'), azure('elie'), steel4('elie'), reverie('crossbell', 'elie')],
  'tio-plato': [crossbell('tio'), azure('tio'), reverie('crossbell', 'tio')],
  'randy-orlando': [crossbell('randy'), azure('randy'), reverie('crossbell', 'randy')],
  'guy-bannings': [azure('guy', true)],
  'kea': [azure('kea'), reverie('characters', 'kea')],
  'arios-maclaine': [azure('arios', true), reverie('characters', 'arios')],
  'noel-seeker': [azure('noel'), reverie('crossbell', 'noel')],
  'wazy-hemisphere': [azure('wazy'), reverie('crossbell', 'lazy')],
  'rixia-mao': [azure('rixia', true), reverie('crossbell', 'rixia')],
  'dieter-crois': [azure('dieter', true), reverie('characters', 'dieter')],
  'rean-schwarzer': [steel(1, '01'), steel(3, '3-01'), steel4('rean'), reverie('erebonia', 'rean'), horizon('rean')],
  'alisa-reinford': [steel(1, '02'), steel4('alisa'), reverie('seven', 'alisa')],
  'eliot-craig': [steel(1, '03'), steel4('eliot'), reverie('seven', 'eliot')],
  'laura-arseid': [steel(1, '04'), steel4('laura'), reverie('seven', 'laura')],
  'fie-claussell': [steel(1, '08'), steel4('fie'), reverie('seven', 'fie'), daybreak('fie', 'sub'), horizon('fie')],
  'sara-valestein': [steel4('sara'), reverie('seven', 'sara')],
  'crow-armbrust': [steel4('crow'), reverie('seven', 'crow'), horizon('crow')],
  'alfin-reise-arnor': [reverie('characters', 'alfin')],
  'juna-crawford': [steel(3, '3-02'), steel4('juna'), reverie('erebonia', 'juna')],
  'kurt-vander': [steel(3, '3-03'), steel4('kurt'), reverie('erebonia', 'kurt')],
  'altina-orion': [steel(3, '3-04'), steel4('altina'), reverie('erebonia', 'altina'), horizon('altina')],
  'musse-egret': [steel(3, '3-06'), steel4('musse'), reverie('erebonia', 'musse')],
  'ash-carbide': [steel(3, '3-05'), steel4('ash'), reverie('erebonia', 'ash')],
  'yun-ka-fai': [horizon('yun')],
  'giliath-osborne': [azure('giliath', true), steel4('osborne')],
  'samuel-rocksmith': [azure('samuel', true)],
  'rufus-albarea': [reverie('characters', 'rufus'), horizon('rufus')],
  'swin-abel': [reverie('sinners', 'swin'), daybreak2('swin'), horizon('swin')],
  'nadia-rayne': [reverie('sinners', 'nadia'), daybreak2('nadia'), horizon('nadia')],
  'lapis-rosenberg': [reverie('sinners', 'lapis'), horizon('lapis')],
  'roy-gramheart': [daybreak('gramheart', 'sub'), daybreak2('gramheart'), horizon('gramheart')],
  'van-arkride': [daybreak('van'), daybreak2('van'), horizon('van')],
  'agnes-claudel': [daybreak('agnes'), daybreak2('agnes'), horizon('agnes')],
  'elaine-auclair': [daybreak('elaine', 'sub'), daybreak2('elaine'), horizon('elaine')],
  'feri-al-fayed': [daybreak('feri'), daybreak2('feri'), horizon('feri')],
  'aaron-wei': [daybreak('aaron'), daybreak2('aaron'), horizon('aaron')],
  'risette-twinings': [daybreak('risette'), daybreak2('risette'), horizon('risette')],
  'quatre-salision': [daybreak('quatre'), daybreak2('quatre'), horizon('quatre')],
  'judith-lanster': [daybreak('judith'), daybreak2('judith'), horizon('judith')],
  'bergard-zeman': [daybreak('bergard'), horizon('bergard')],
  'rene-kincaid': [daybreak('kincaid', 'sub'), daybreak2('kincaid'), horizon('kincaid')],
  'shizuna-rem-misurugi': [daybreak('shizuna', 'sub'), daybreak2('shizuna'), horizon('shizuna')],
  'latoya-hamilton': [daybreak('hamilton', 'sub'), daybreak2('hamilton'), horizon('hamilton')],
  'machias-regnitz': [steel(1, '05'), steel4('machias'), reverie('seven', 'machias')],
  'emma-millstein': [steel(1, '07'), steel4('emma'), reverie('seven', 'emma')],
  'jusis-albarea': [steel(1, '06'), steel4('jusis'), reverie('seven', 'jusis')],
  'gaius-worzel': [steel(1, '09'), steel4('gaius'), reverie('seven', 'gaius')],
  'nina-fenly': [daybreak('nina', 'sub'), daybreak2('nina'), horizon('nina')],
  'lavian-winslet': [entry('northern-war', 'https://tcsm.userjoy.com/images/character/character_s1_3.webp',
    'https://tcsm.userjoy.com/character/character_s1_3.html', '宇峻奧汀 / USERJOY')],
};
