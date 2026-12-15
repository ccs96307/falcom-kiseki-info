import { text } from './lore-sources.mjs';

const common = {
  notebook: text('手冊', '手册', '手帳', 'Handbook'),
  activity: text('活動', '活动', '活動', 'Activities'),
  orbment: text('導力器', '导力器', 'オーブメント', 'Orbments'),
  combat: text('戰鬥', '战斗', '戦闘', 'Combat'),
  quests: text('完成並回報委託', '完成并报告委托', '依頼の達成・報告', 'Quests completed and reported'),
  enemies: text('登錄敵人圖鑑', '登记敌人图鉴', '戦闘手帳の敵登録数', 'Enemy types recorded'),
  food: text('做出成功料理', '做出成功料理', '成功料理の種類', 'Successful dishes'),
  odd: text('做出珍奇料理', '做出珍奇料理', '珍妙料理の種類', 'Peculiar dishes'),
  fish: text('釣獲魚種', '钓获鱼种', '釣った魚種', 'Fish species caught'),
  news: text('利貝爾通訊', '利贝尔通讯', 'リベール通信', 'Liberl News'),
  carnelia: text('Carnelia', 'Carnelia', 'カーネリア', 'Carnelia'),
  gambler: text('賭博師傑克', '赌博师杰克', '賭博師ジャック', 'Gambler Jack'),
  books: text('登錄書籍', '登记书籍', '書物の登録', 'Books registered'),
  chests: text('打開寶箱', '打开宝箱', '開けた宝箱', 'Chests opened'),
  supportBoth: text('艾絲蒂爾與約書亞的支援等級', '艾丝蒂尔与约书亚的支援等级', 'エステル・ヨシュアのサポートLv', 'Estelle and Joshua support level'),
  supportEstelle: text('艾絲蒂爾的支援等級', '艾丝蒂尔的支援等级', 'エステルのサポートLv', 'Estelle’s support level'),
  mira: text('累積取得米拉', '累计获得米拉', '累計獲得ミラ', 'Total mira earned'),
  weapon: text('強化武器', '强化武器', '武器強化回数', 'Weapon upgrades'),
  armor: text('強化防具', '强化防具', '防具強化回数', 'Armor upgrades'),
  accessory: text('強化飾品', '强化饰品', 'アクセサリ強化回数', 'Accessory upgrades'),
  quartzUpgrade: text('強化迴路', '强化回路', 'クオーツ強化回数', 'Quartz upgrades'),
  slots: text('賭場拉霸獎牌', '赌场老虎机奖牌', 'スロットのメダル', 'Slot machine medal earnings'),
  roulette: text('賭場輪盤獎牌', '赌场轮盘奖牌', 'ルーレットのメダル', 'Roulette medal earnings'),
  poker: text('賭場撲克獎牌', '赌场扑克奖牌', 'ポーカーのメダル', 'Poker medal earnings'),
  blackjack: text('賭場二十一點獎牌', '赌场二十一点奖牌', 'ブラックジャックのメダル', 'Blackjack medal earnings'),
  quartz: text('取得迴路種類', '获得回路种类', '入手したクオーツの種類', 'Quartz types acquired'),
  arts: text('開出導力魔法種類', '开出导力魔法种类', '発現したアーツの種類', 'Arts unlocked'),
  eachSlots: text('各隊員開齊導力器插槽', '各队员开齐导力器插槽', '仲間ごとの全スロット開放', 'Open every slot for each individual party member'),
  allSlots: text('全隊開齊導力器插槽', '全队开齐导力器插槽', '全員の全スロット開放', 'Open every slot for the entire party'),
  basicSlots: text('艾絲蒂爾及約書亞各開 3 槽', '艾丝蒂尔及约书亚各开 3 槽', 'エステルとヨシュアそれぞれ3スロット開放', 'Open three slots each for Estelle and Joshua'),
  lv2Slots: text('艾絲蒂爾、雪拉扎德、奧利維爾、克蘿賽、亞加特、緹妲、陣各自全插槽 Lv. 2', '艾丝蒂尔、雪拉扎德、奥利维尔、克洛赛、阿加特、提妲、阵各自全插槽 Lv. 2', 'エステル、シェラザード、オリビエ、クローゼ、アガット、ティータ、ジンそれぞれの全スロットLv.2', 'All slots to Lv. 2 for each of Estelle, Scherazard, Olivier, Kloe, Agate, Tita and Zin'),
  lv3Each: text('每位隊員各自全插槽 Lv. 3', '每位队员各自全插槽 Lv. 3', '仲間ごとの全スロットLv.3', 'All slots to Lv. 3 for each individual party member'),
  lv3All: text('全隊插槽都升至 Lv. 3', '全队插槽都升到 Lv. 3', '全員の全スロットLv.3', 'All slots to Lv. 3 for the entire party'),
  following: text('勇猛攻擊・追擊', '勇猛攻击・追击', 'ブレイブアタック・追撃', 'Brave Attack follow-ups'),
  chain: text('勇猛攻擊・連鎖', '勇猛攻击・连锁', 'ブレイブアタック・チェイン', 'Brave Attack chains'),
  burst: text('勇猛攻擊・爆發', '勇猛攻击・爆发', 'ブレイブアタック・バースト', 'Brave Attack bursts'),
  support: text('發動支援能力', '发动支援能力', 'サポートアビリティ発動回数', 'Support ability activations'),
  scraft: text('使用 S 戰技', '使用 S 战技', 'Sクラフト使用回数', 'S-Craft uses'),
  cast: text('施放導力魔法', '施放导力魔法', 'アーツ使用回数', 'Arts casts'),
  preempt: text('先制勇猛攻擊', '先制勇猛攻击', '先制ブレイブアタック', 'Preemptive Brave Attacks'),
  simultaneous: text('同一次攻擊擊倒敵人', '同一次攻击击倒敌人', '同時撃破した敵数', 'Enemies defeated simultaneously'),
  overdrive: text('發動 Overdrive', '发动 Overdrive', 'オーバードライブ使用回数', 'Overdrive activations'),
  multiplier: text('戰術獎勵倍率', '战术奖励倍率', 'タクティカルボーナス倍率', 'Tactical bonus multiplier'),
  combo: text('即時戰鬥組合攻擊', '即时战斗组合攻击', 'クイックバトルのコンビアタック', 'Quick Battle combo attacks'),
  rush: text('即時戰鬥 Brave Rush', '即时战斗 Brave Rush', 'クイックバトルのブレイブラッシュ', 'Quick Battle Brave Rushes'),
  field: text('即時戰鬥擊倒敵人', '即时战斗击倒敌人', 'クイックバトルの撃破数', 'Quick Battle enemy kills'),
  kills: text('累積擊倒敵人', '累计击倒敌人', '累計撃破数', 'Total enemy kills'),
  grass: text('砍草或花', '砍草或花', '草・花の刈り取り回数', 'Grass or flowers cut'),
  break: text('打破可破壞物', '打破可破坏物', '破壊したオブジェクト数', 'Breakable objects destroyed'),
  dodge: text('即時戰鬥精準迴避', '即时战斗精准闪避', 'クイックバトルのジャスト回避', 'Quick Battle perfect dodges'),
  pom: text('擊倒閃耀波姆', '击倒闪耀波姆', 'シャイニングポム撃破数', 'Shining Poms defeated'),
};

const remakes = {
  'sky-1st': {
    source: 'https://hyperwiki.jp/sky1st/reward/',
    groups: {
      notebook: {
        quests: [5,11,22,33,44,55,66,73], enemies: [15,30,60,90,120,150,180,210,245],
        food: [5,10,15,18,20,30,40,50,60,68], odd: [5,10,15,18,20,30,40,50,'all'],
        news: [2,4,6,8,10], carnelia: [2,4,6,8,11], books: ['all'],
      },
      activity: {
        chests: [20,40,60,80,100,120,140,160,180,212], supportBoth: [2,3,4,5,6,7], mira: [50000,100000,500000,1000000],
        weapon: [2,6,12], armor: [2,6,12], accessory: [2,6,12], quartzUpgrade: [2,6,12],
      },
      orbment: {
        quartz: [10,20,30,40,50,60,70,'all'], arts: [5,10,15,20,25,30,35,'all'],
        basicSlots: ['each:2'], eachSlots: ['each:8'], allSlots: ['all'],
      },
      combat: {
        following: [50,100,150,200,300], chain: [20,40,60,80,200], burst: [20,40,60,80,100],
        support: [20,50,200,500,1000], scraft: [20,50,100,150,250], cast: [20,50,100,150,250],
        preempt: [50,150,250,500,750], simultaneous: [6,7,8], overdrive: [20,50,100,150,250],
        multiplier: ['×2.0','×3.0'], combo: [5,20,50,100], field: [50,150,300,600],
        kills: [100,250,500,1000,1500,2000], grass: [50,500,1500], break: [50,200,500],
        dodge: [20,50,100], pom: [5,15,30,50],
      },
    },
  },
  'sky-2nd': {
    source: 'https://kamikouryaku.net/soranokiseki2/?%E3%83%AA%E3%83%AF%E3%83%BC%E3%83%89',
    groups: {
      notebook: {
        quests: [5,10,15,25,35,45,60,87], enemies: [15,30,75,125,175,225,275,325,410],
        food: [3,11,22,33,44,55,66,77,87], odd: [2,9,18,27,36,45,54,63,70],
        fish: [3,6,9,12,15,18,21,24,26], news: [2,4,6,9,12], gambler: [1,3,5,7,10,14], books: [26],
      },
      activity: {
        chests: [25,75,125,150,200,250,300,400,500,566], supportEstelle: [4,5,6,7,8,9],
        mira: [50000,100000,500000,1000000], weapon: [2,5,10,15,20], armor: [2,5,10,15,20],
        accessory: [2,5,10,15,30], quartzUpgrade: [2,5,10,15,30],
        slots: [200,1000], roulette: [200,1000], poker: [200,1000], blackjack: [200,1000],
      },
      orbment: {
        quartz: [15,30,45,60,75,90,105], arts: [10,20,30,40,50,60,'all'],
        lv2Slots: ['each:7'], lv3Each: ['each:12'], lv3All: ['all'],
      },
      combat: {
        following: [50,100,200,300,400,600], chain: [25,50,100,150,200,300], burst: [5,15,30,50,100,150],
        support: [100,200,350,500,1000,1500], scraft: [50,100,150,200,400], cast: [50,100,150,200,400],
        preempt: [50,100,150,250,350,500], simultaneous: [6,7,8], overdrive: [20,50,100,150,250],
        multiplier: ['×2.0','×3.0'], rush: [10,50,150,250,400], field: [50,100,250,450,750],
        kills: [100,300,750,1500,2000,3000], grass: [50,500,1500,3000], break: [50,200,500,1000],
        dodge: [20,50,100,150], pom: [5,15,30,50],
      },
    },
  },
};

const all = text('全數', '全部', 'すべて', 'All');
const individual = text('{n} 個別紀錄', '{n} 个单独记录', '{n}人分', '{n} individual objectives');

export function switchRewardGroups(gameId, locale) {
  const remake = remakes[gameId];
  if (!remake) return null;
  const number = new Intl.NumberFormat(locale);
  return {
    source: remake.source,
    groups: Object.entries(remake.groups).map(([group, entries]) => [
      common[group][locale],
      Object.entries(entries).map(([id, values]) => [
        common[id][locale],
        values.map(value => {
          if (value === 'all') return all[locale];
          if (typeof value === 'number') return number.format(value);
          if (value.startsWith('each:')) return individual[locale].replace('{n}', value.split(':')[1]);
          return value;
        }).join(' · '),
      ]),
    ]),
  };
}
