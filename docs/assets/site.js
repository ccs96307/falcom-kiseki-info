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
  window.addEventListener('hashchange', () => selectRegion(location.hash.slice(1)));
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
