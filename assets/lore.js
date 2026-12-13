export default function initLore(signal) {
  const form = document.querySelector('[data-lore-filters]');
  const query = form.elements.namedItem('q');
  const facet = form.querySelector('select');
  const count = document.querySelector('[data-lore-count]');
  const empty = document.querySelector('[data-lore-empty]');
  const groups = [...document.querySelectorAll('[data-lore-group]')];

  function normalize(value) {
    return value.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{P}\p{Z}]/gu, '');
  }

  const items = [...document.querySelectorAll('[data-lore-item]')].map(element => ({
    element,
    text: normalize(element.dataset.search),
    facets: element.dataset.facet.split('|'),
  }));

  function applyFilters() {
    const terms = query.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    let matching = 0;
    for (const { element, text, facets } of items) {
      const visible = terms.every(term => text.includes(term)) && (!facet.value || facets.includes(facet.value));
      element.hidden = !visible;
      matching += Number(visible);
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-lore-item]:not([hidden])');
    }
    count.textContent = count.dataset.format.replace('{count}', matching);
    empty.hidden = matching > 0;
  }

  function readFilters() {
    const parameters = new URL(location.href).searchParams;
    query.value = parameters.get(query.name) ?? '';
    facet.value = parameters.get(facet.name) ?? '';
    applyFilters();
  }

  function saveFilters() {
    const url = new URL(location.href);
    for (const field of [query, facet]) {
      if (field.value.trim()) url.searchParams.set(field.name, field.value.trim());
      else url.searchParams.delete(field.name);
    }
    history.replaceState(history.state, '', url);
    applyFilters();
  }

  form.hidden = false;
  count.hidden = false;
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', saveFilters);
  form.addEventListener('reset', () => requestAnimationFrame(saveFilters));
  window.addEventListener('popstate', readFilters, { signal });
  readFilters();
}
