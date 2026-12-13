import { escapeHtml as esc, renderLayout } from './layout.mjs';
import { locales } from './locales.mjs';
import { news } from './news.mjs';

const pageCopy = {
  'zh-Hant': ['《英雄傳說 軌跡》系列的遊戲公告、活動與周邊發售資訊。', '查看原始來源', '查看所有新聞'],
  'zh-Hans': ['《英雄传说 轨迹》系列的游戏公告、活动与周边发售信息。', '查看原始来源', '查看全部新闻'],
  ja: ['「英雄伝説 軌跡」シリーズのゲーム、イベント、グッズに関する公式情報。', '発表元を見る', 'ニュース一覧'],
  en: ['Announcements, events, and merchandise releases from across the Trails series.', 'View original source', 'All news'],
};

export function renderNews(locale) {
  const [description, sourceLabel] = pageCopy[locale];
  const title = locales[locale].newsHeading;
  const content = `
    <section class="catalog-intro">
      <div class="wrap">
        <h1>${esc(title)}</h1>
        <p>${esc(description)}</p>
      </div>
    </section>
    <div class="wrap news-archive">
      ${news.map(({ id, date, source, copy }) => {
        const [headline, summary] = copy[locale];
        return `<article class="panel news-entry" id="${esc(id)}">
        <time datetime="${esc(date)}">${esc(date)}</time>
        <h2>${esc(headline)}</h2>
        <p>${esc(summary)}</p>
        <a href="${esc(source)}">${esc(sourceLabel)} <span aria-hidden="true">↗</span></a>
      </article>`;
      }).join('\n      ')}
    </div>`;
  return renderLayout(locale, { route: 'news/', title, description, content });
}

export function renderNewsPreview(locale) {
  const headlines = news.slice(0, 4).map(({ id, date, copy }) => `
            <li><time datetime="${esc(date)}">${esc(date)}</time><a href="news/#${esc(id)}">${esc(copy[locale][0])}</a></li>`).join('');
  return `
        <section id="news" class="panel">
          <h2>${esc(locales[locale].newsHeading)}</h2>
          <ul class="headlines">${headlines}</ul>
          <a href="news/">${esc(pageCopy[locale][2])} ↗</a>
        </section>`;
}
