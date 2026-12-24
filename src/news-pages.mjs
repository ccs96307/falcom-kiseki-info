import { escapeHtml as esc, pageRoot, renderLayout } from './layout.mjs';
import { locales } from './locales.mjs';
import { news } from './news.mjs';

const pageCopy = {
  'zh-Hant': ['《英雄傳說 軌跡》系列的遊戲公告、活動與周邊發售資訊。', '查看原始來源', '查看所有新聞', '閱讀全文', '資料來源'],
  'zh-Hans': ['《英雄传说 轨迹》系列的游戏公告、活动与周边发售信息。', '查看原始来源', '查看全部新闻', '阅读全文', '资料来源'],
  ja: ['「英雄伝説 軌跡」シリーズのゲーム、イベント、グッズに関する公式情報。', '発表元を見る', 'ニュース一覧', '記事を読む', '出典'],
  en: ['Announcements, events, and merchandise releases from across the Trails series.', 'View original source', 'All news', 'Read article', 'Sources'],
};

const imageSourceLabel = { 'zh-Hant': '圖片來源', 'zh-Hans': '图片来源', ja: '画像出典', en: 'Image source' };
const wallCopy = {
  'zh-Hant': ['最新新聞', '上一則新聞', '下一則新聞', '暫停新聞輪播', '播放新聞輪播', '切換新聞'],
  'zh-Hans': ['最新新闻', '上一条新闻', '下一条新闻', '暂停新闻轮播', '播放新闻轮播', '切换新闻'],
  ja: ['最新ニュース', '前のニュース', '次のニュース', 'ニュースの自動再生を停止', 'ニュースの自動再生を開始', 'ニュースを切り替える'],
  en: ['Latest news', 'Previous story', 'Next story', 'Pause news rotation', 'Start news rotation', 'Choose a story'],
};

function renderNewsImage(locale, image, articleSource, root, thumbnailLink, lead = false) {
  const src = `${root}assets/news/${esc(image.file)}.webp`;
  const useThumbnail = thumbnailLink && image.thumbnail;
  const imageSrc = useThumbnail ? `${root}assets/news/${esc(image.file)}-thumb.webp` : src;
  const [width, height] = useThumbnail ? image.thumbnail : [image.width, image.height];
  const caption = esc(image.caption[locale]);
  return `<figure class="news-image${thumbnailLink ? ' news-thumbnail' : lead ? ' news-article-lead' : ''}">
          <a href="${thumbnailLink ?? src}"><img src="${imageSrc}" width="${width}" height="${height}" alt="${caption}"${lead ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></a>
          <figcaption>${thumbnailLink ? '' : `${caption} · `}${imageSourceLabel[locale]} <a href="${esc(image.source ?? articleSource)}">${esc(image.credit ?? 'Nihon Falcom')} ↗</a></figcaption>
        </figure>`;
}

export function renderNews(locale) {
  const [description, , , readLabel] = pageCopy[locale];
  const title = locales[locale].newsHeading;
  const root = pageRoot(locale, 'news/');
  const content = `
    <section class="catalog-intro">
      <div class="wrap">
        <h1>${esc(title)}</h1>
        <p>${esc(description)}</p>
      </div>
    </section>
    <div class="wrap news-archive">
      ${news.map(({ id, date, source, copy, images = [] }) => {
        const [headline, summary] = copy[locale];
        return `<article class="panel news-entry${images.length ? ' news-entry-with-image' : ''}" id="${esc(id)}">
        ${images.length ? renderNewsImage(locale, images[0], source, root, esc(id) + '/') : ''}
        <div class="news-entry-copy">
        <time datetime="${esc(date)}">${esc(date)}</time>
        <h2><a href="${esc(id)}/">${esc(headline)}</a></h2>
        <p>${esc(summary)}</p>
        <a href="${esc(id)}/">${esc(readLabel)} <span aria-hidden="true">→</span></a>
        </div>
      </article>`;
      }).join('\n      ')}
    </div>`;
  return renderLayout(locale, { route: 'news/', title, description, content });
}

export function renderNewsArticle(locale, { id, date, source, copy, sections, references = [], images = [] }) {
  const [, sourceLabel, allNews, , sourcesHeading] = pageCopy[locale];
  const [title, description] = copy[locale];
  const route = `news/${id}/`;
  const root = pageRoot(locale, route);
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
        <div class="panel news-article-body">
        ${images.length ? `<div class="news-image-gallery">
          ${images.map((image, index) => renderNewsImage(locale, image, source, root, undefined, index === 0)).join('\n          ')}
        </div>` : ''}
        ${(sections?.[locale] ?? []).map(([heading, paragraph, items]) => `<section class="wiki-article">
          <h2>${esc(heading)}</h2>${paragraph ? `
          <p>${esc(paragraph)}</p>` : ''}${items?.length ? `
          <ul class="wiki-checklist">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        </section>`).join('\n        ')}
        <section>
          <h2>${esc(sourcesHeading)}</h2>
          <ul class="wiki-links">
            ${[[source, sourceLabel], ...references.map(([url, labels]) => [url, labels[locale]])].map(([url, label]) =>
              `<li><a href="${esc(url)}">${esc(label)} <span aria-hidden="true">↗</span></a></li>`).join('')}
          </ul>
        </section>
        </div>
      </div>
    </article>`;
  return renderLayout(locale, { route, title, description, content });
}

export function renderNewsPreview(locale) {
  const [, , allNews, read] = pageCopy[locale];
  const [heading, previous, next, pause, play, choose] = wallCopy[locale].map(esc);
  // The shared archive already sorts by publication date, newest first.
  const latest = news.slice(0, 5);
  const root = pageRoot(locale, '');
  const slides = latest.map(({ id, date, copy, images = [] }, index) => {
    const [headline, summary] = copy[locale];
    const image = images[0];
    const src = image && `${root}assets/news/${esc(image.file)}`;
    const art = image ? `<div class="news-wall-art">
                <img src="${src}${image.thumbnail ? '-thumb' : ''}.webp"${image.thumbnail ? `
                  srcset="${src}-thumb.webp ${image.thumbnail[0]}w, ${src}.webp ${image.width}w"
                  sizes="(max-width: 40rem) 92vw, (max-width: 79rem) 30vw, 23rem"` : ''}
                  width="${image.thumbnail?.[0] ?? image.width}" height="${image.thumbnail?.[1] ?? image.height}"
                  alt="${esc(image.caption[locale])}"${index ? ' loading="lazy"' : ''} decoding="async">
              </div>` : '';
    return `<li data-news-slide>
            <a class="news-wall-story" href="news/${esc(id)}/">
              ${art}
              <div class="news-wall-copy">
                <time datetime="${esc(date)}">${esc(date)}</time>
                <h3>${esc(headline)}</h3>
                <p>${esc(summary)}</p>
                <span class="news-wall-read" aria-hidden="true">${esc(read)} ↗</span>
              </div>
            </a>
          </li>`;
  }).join('\n          ');
  const dots = latest.map(({ copy }, index) =>
    `<button type="button" class="news-wall-dot" data-news-index="${index}" aria-label="${index + 1} / ${latest.length}: ${esc(copy[locale][0])}" title="${esc(copy[locale][0])}"></button>`).join('');
  const icon = path => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  return `
    <section id="news" class="wrap news-wall" data-news-wall aria-labelledby="home-news-title">
      <div class="news-wall-heading">
        <h2 id="home-news-title">${heading}</h2>
        <a href="news/">${esc(allNews)} ↗</a>
      </div>
      <div class="news-wall-frame">
        <ol class="news-wall-slides" id="home-news-stories">
          ${slides}
        </ol>
        <div class="news-wall-progress" data-news-progress hidden aria-hidden="true"><span></span></div>
        <div class="news-wall-controls" data-news-controls hidden>
          <div class="news-wall-position">
            <span class="news-wall-count" data-news-count aria-hidden="true">01 / ${String(latest.length).padStart(2, '0')}</span>
            <div class="news-wall-dots" role="group" aria-label="${choose}">${dots}</div>
          </div>
          <div class="news-wall-actions">
            <button type="button" data-news-previous aria-label="${previous}" title="${previous}" aria-controls="home-news-stories">${icon('m14 6-6 6 6 6')}</button>
            <button type="button" data-news-toggle aria-label="${play}" data-pause-label="${pause}" data-play-label="${play}" aria-controls="home-news-stories">
              <span data-news-pause>${icon('M9 5v14m6-14v14')}</span>
              <span data-news-play hidden>${icon('m8 5 11 7-11 7z')}</span>
            </button>
            <button type="button" data-news-next aria-label="${next}" title="${next}" aria-controls="home-news-stories">${icon('m10 6 6 6-6 6')}</button>
          </div>
        </div>
      </div>
      <span class="visually-hidden" role="status" data-news-status></span>
    </section>`;
}
