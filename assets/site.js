function enhancePage(signal) {
  // Do not let browser find-in-page reveal a spoiler. Native details still works without JS.
  for (const mask of document.querySelectorAll('.spoiler-mask')) {
    const content = mask.querySelector('.spoiler-content');
    content.hidden = !mask.open;
    mask.addEventListener('toggle', () => { content.hidden = !mask.open; }, { signal });
  }
  document.querySelectorAll('.languages a').forEach(link => {
    link.addEventListener('click', () => {
      link.search = location.search;
      link.hash = location.hash;
    });
  });

  const atlas = document.querySelector('[data-atlas]');
  if (atlas) {
    const regionLinks = [...atlas.querySelectorAll('[data-region]')];
    const regionPanels = [...atlas.querySelectorAll('[data-region-panel]')];
    const status = atlas.querySelector('[data-atlas-status]');

    function selectRegion(region, announce = false) {
      const active = regionPanels.find(panel => panel.dataset.regionPanel === region);
      if (!active) return;
      for (const link of regionLinks) {
        if (link.dataset.region === region) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
      for (const panel of regionPanels) panel.hidden = panel !== active;
      if (announce) status.textContent = active.querySelector('p').textContent;
    }

    for (const link of regionLinks) {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectRegion(link.dataset.region, true);
      });
    }
    selectRegion(location.hash.slice(1));
    window.addEventListener('hashchange', () => selectRegion(location.hash.slice(1)), { signal });
  }

  const wikiSearch = document.querySelector('[data-wiki-search]');
  if (wikiSearch) {
    const form = wikiSearch.querySelector('form');
    const input = form.elements.q;
    const status = wikiSearch.querySelector('[role="status"]');
    const results = wikiSearch.querySelector('.wiki-search-results');
    const normalize = value => value.normalize('NFKC').toLocaleLowerCase().replace(/[・·.]/gu, '').trim();
    const records = JSON.parse(wikiSearch.querySelector('script').textContent).map(record => ({
      ...record,
      title: normalize(record.label),
      normalizedTerms: record.terms.map(normalize),
    }));

    function findEntries() {
      const query = normalize(input.value);
      const tokens = query.split(/\s+/u);
      const matches = query ? records.filter(record =>
        tokens.every(token => record.normalizedTerms.some(term => term.includes(token)))) : [];
      const score = record => record.title === query ? 2 : Number(record.title.startsWith(query));
      matches.sort((a, b) => score(b) - score(a));
      const visible = matches.slice(0, 8).map(record => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const category = document.createElement('span');
        link.href = record.href;
        link.textContent = record.label;
        category.textContent = record.category;
        link.append(category);
        item.append(link);
        return item;
      });
      results.replaceChildren(...visible);
      results.hidden = !visible.length;
      status.textContent = query ? matches.length
        ? status.dataset.count.replace('{shown}', visible.length).replace('{total}', matches.length)
        : status.dataset.empty : '';
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      findEntries();
      results.querySelector('a')?.focus();
    });
    input.addEventListener('input', findEntries);
    wikiSearch.hidden = false;
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const revealItems = document.querySelectorAll('.game-card, .arc, .lore-event, .resource-grid > .panel');

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.style.setProperty('--reveal-delay', `${delay}ms`);
        target.classList.add('motion-entered');
        observer.unobserve(target);
        delay = Math.min(delay + 42, 168);
      }
    }, { threshold: 0.18 });
    revealItems.forEach(item => observer.observe(item));
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }

  const wideLayout = matchMedia('(min-width: 52rem)');

  for (const item of document.querySelectorAll('.hero-map, .cover-tile')) {
    let frame = 0;
    let pointerX;
    let pointerY;

    item.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !wideLayout.matches || reducedMotion.matches) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const { left, top, width, height } = item.getBoundingClientRect();
        if (!width || !height) return;
        const x = Math.max(0, Math.min(1, (pointerX - left) / width));
        const y = Math.max(0, Math.min(1, (pointerY - top) / height));
        item.style.setProperty('--pointer-x', `${x * 100}%`);
        item.style.setProperty('--pointer-y', `${y * 100}%`);
        item.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
        item.style.setProperty('--tilt-y', `${(x - 0.5) * 6}deg`);
        item.classList.add('motion-pointed');
      });
    }, { passive: true });

    item.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      frame = 0;
      item.classList.remove('motion-pointed');
      for (const property of ['--pointer-x', '--pointer-y', '--tilt-x', '--tilt-y']) {
        item.style.removeProperty(property);
      }
    });
  }
}

// Keep the media dock mounted while loading ordinary, shareable wiki URLs.
const siteRoot = new URL('../', import.meta.url);
const pageSelectors = ['.site-header', '#main', 'footer'];
const metadata = 'meta[name="description"], link[rel="canonical"], link[rel="alternate"]';
const stylesheet = document.querySelector('link[rel="stylesheet"]').href;
let pageEvents;
let request;
let displayedPath = location.pathname;
let entry = history.state?.wikiEntry;
const scrollPositions = new Map();

function rememberEntry() {
  entry = history.state?.wikiEntry ?? crypto.randomUUID();
  history.replaceState({ ...history.state, wikiEntry: entry }, '');
}

function initializePage(enhancer) {
  pageEvents?.abort();
  const { signal } = pageEvents = new AbortController();
  enhancePage(signal);
  const feature = document.querySelector('#main').dataset.enhancer;
  if (enhancer) enhancer(signal);
  else if (feature) {
    import(new URL(feature, location.href)).then(({ default: initialize }) => {
      if (!signal.aborted) initialize(signal);
    });
  }
  document.dispatchEvent(new Event('wiki:page'));
}

function scrollToDestination(position) {
  if (position !== undefined) {
    window.scrollTo(0, position);
    return;
  }
  let fragment = location.hash.slice(1);
  try { fragment = decodeURIComponent(fragment); } catch { /* Use the raw ID. */ }
  const target = document.getElementById(fragment);
  if (target) target.scrollIntoView();
  else window.scrollTo(0, 0);
}

async function navigate(url, restoring = false) {
  request?.abort();
  const navigation = new AbortController();
  request = navigation;
  try {
    const response = await fetch(url, { signal: navigation.signal });
    if (!response.ok) throw new Error('Page request failed');
    const destination = new URL(response.url);
    destination.hash = url.hash;
    if (!isWikiPage(destination)) throw new Error('Unexpected page URL');

    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const sections = pageSelectors.map(selector => page.querySelector(selector));
    const incomingScript = page.querySelector('script[data-wiki-script]')?.getAttribute('src');
    const incomingStylesheet = page.querySelector('link[rel="stylesheet"]')?.getAttribute('href');
    if (sections.some(section => !section) || !incomingScript || !incomingStylesheet
      || new URL(incomingScript, destination).href !== import.meta.url
      || new URL(incomingStylesheet, destination).href !== stylesheet) {
      throw new Error('A full page load is required');
    }

    const feature = sections[1].dataset.enhancer;
    const enhancer = feature && (await import(new URL(feature, destination))).default;
    if (navigation.signal.aborted) return;
    if (!restoring) {
      scrollPositions.set(entry, scrollY);
      history.pushState(null, '', destination);
    }
    rememberEntry();
    displayedPath = destination.pathname;

    document.documentElement.lang = page.documentElement.lang;
    document.body.className = page.body.className;
    document.title = page.title;
    document.head.querySelectorAll(metadata).forEach(element => element.remove());
    document.head.append(...page.head.querySelectorAll(metadata));
    pageSelectors.forEach((selector, index) => document.querySelector(selector).replaceWith(sections[index]));
    initializePage(enhancer);
    sections[1].focus({ preventScroll: true });
    scrollToDestination(restoring ? scrollPositions.get(entry) : undefined);
  } catch (error) {
    if (navigation.signal.aborted) return;
    if (restoring) location.replace(url);
    else location.assign(url);
  } finally {
    if (request === navigation) request = null;
  }
}

function isWikiPage(url) {
  return url.origin === siteRoot.origin && url.pathname.startsWith(siteRoot.pathname)
    && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
}

history.scrollRestoration = 'manual';
rememberEntry();
initializePage();

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const url = new URL(link.href);
  if (!isWikiPage(url)) return;
  if (url.pathname === location.pathname && url.search === location.search) {
    request?.abort();
    scrollPositions.set(entry, scrollY);
    return;
  }
  event.preventDefault();
  navigate(url);
});

window.addEventListener('popstate', () => {
  const nextEntry = history.state?.wikiEntry;
  if (entry !== nextEntry) scrollPositions.set(entry, scrollY);
  if (location.pathname !== displayedPath) {
    navigate(new URL(location.href), true);
  } else {
    request?.abort();
    rememberEntry();
    if (entry !== nextEntry) scrollToDestination();
    else scrollToDestination(scrollPositions.get(entry));
  }
});
