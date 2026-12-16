import { escapeHtml as esc, renderLayout } from './layout.mjs';
import { locales } from './locales.mjs';
import { news } from './news.mjs';

const pageCopy = {
  'zh-Hant': ['《英雄傳說 軌跡》系列的遊戲公告、活動與周邊發售資訊。', '查看原始來源', '查看所有新聞', '閱讀全文', '資料來源'],
  'zh-Hans': ['《英雄传说 轨迹》系列的游戏公告、活动与周边发售信息。', '查看原始来源', '查看全部新闻', '阅读全文', '资料来源'],
  ja: ['「英雄伝説 軌跡」シリーズのゲーム、イベント、グッズに関する公式情報。', '発表元を見る', 'ニュース一覧', '記事を読む', '出典'],
  en: ['Announcements, events, and merchandise releases from across the Trails series.', 'View original source', 'All news', 'Read article', 'Sources'],
};

export function renderNews(locale) {
  const [description, , , readLabel] = pageCopy[locale];
  const title = locales[locale].newsHeading;
  const content = `
    <section class="catalog-intro">
      <div class="wrap">
        <h1>${esc(title)}</h1>
        <p>${esc(description)}</p>
      </div>
    </section>
    <div class="wrap news-archive">
      ${news.map(({ id, date, copy }) => {
        const [headline, summary] = copy[locale];
        return `<article class="panel news-entry" id="${esc(id)}">
        <time datetime="${esc(date)}">${esc(date)}</time>
        <h2><a href="${esc(id)}/">${esc(headline)}</a></h2>
        <p>${esc(summary)}</p>
        <a href="${esc(id)}/">${esc(readLabel)} <span aria-hidden="true">→</span></a>
      </article>`;
      }).join('\n      ')}
    </div>`;
  return renderLayout(locale, { route: 'news/', title, description, content });
}

export function renderNewsArticle(locale, { id, date, source, copy, sections, references = [] }) {
  const [, sourceLabel, allNews, , sourcesHeading] = pageCopy[locale];
  const [title, description] = copy[locale];
  const content = `
    <article aria-labelledby="news-title">
      <header class="catalog-intro">
        <div class="wrap">
          <p class="breadcrumbs"><a href="../#${esc(id)}">← ${esc(allNews)}</a></p>
          <time datetime="${esc(date)}">${esc(date)}</time>
          <h1 id="news-title">${esc(title)}</h1>
          <p>${esc(description)}</p>
        </div>
      </header>
      <div class="wrap news-archive">
        ${(sections?.[locale] ?? []).map(([heading, paragraph, items]) => `<section class="panel wiki-article">
          <h2>${esc(heading)}</h2>
          ${paragraph ? `<p>${esc(paragraph)}</p>` : ''}
          ${items?.length ? `<ul class="wiki-checklist">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        </section>`).join('\n        ')}
        <section class="panel">
          <h2>${esc(sourcesHeading)}</h2>
          <ul class="wiki-links">
            ${[[source, sourceLabel], ...references.map(([url, labels]) => [url, labels[locale]])].map(([url, label]) =>
              `<li><a href="${esc(url)}">${esc(label)} <span aria-hidden="true">↗</span></a></li>`).join('')}
          </ul>
        </section>
      </div>
    </article>`;
  return renderLayout(locale, { route: `news/${id}/`, title, description, content });
}

export function renderNewsPreview(locale) {
  const headlines = news.slice(0, 4).map(({ id, date, copy }) => `
            <li><time datetime="${esc(date)}">${esc(date)}</time><a href="news/${esc(id)}/">${esc(copy[locale][0])}</a></li>`).join('');
  return `
        <section id="news" class="panel">
          <h2>${esc(locales[locale].newsHeading)}</h2>
          <ul class="headlines">${headlines}</ul>
          <a href="news/">${esc(pageCopy[locale][2])} ↗</a>
        </section>`;
}
