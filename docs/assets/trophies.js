function normalize(text) {
  return text.normalize('NFKC').toLowerCase();
}

export default function initializeTrophies(signal) {
  const controls = document.querySelector('[data-trophy-search]');
  if (!controls) return;

  const input = controls.querySelector('input');
  const status = controls.querySelector('[data-trophy-results]');
  const editions = [...document.querySelectorAll('.trophy-edition:not(.switch-rewards)')].map(edition => ({
    edition,
    entries: [...edition.querySelectorAll('.trophy-entry')].map(entry => ({
      entry,
      searchText: normalize([edition.querySelector('summary'), entry.querySelector('h4'), entry.querySelector('[data-trophy-condition] dd')]
        .map(node => node.textContent).join(' ')),
    })),
  }));
  let snapshot = null;
  controls.hidden = false;

  input.addEventListener('input', () => {
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    if (terms.length && !snapshot) snapshot = editions.map(({ edition }) => edition.open);
    let total = 0;

    editions.forEach(({ edition, entries }, index) => {
      let matches = 0;
      for (const { entry, searchText } of entries) {
        entry.hidden = terms.length > 0 && !terms.every(term => searchText.includes(term));
        if (!entry.hidden) matches++;
      }
      edition.hidden = matches === 0;
      edition.open = terms.length ? matches > 0 : snapshot?.[index] ?? edition.open;
      total += matches;
    });

    status.textContent = terms.length ? status.dataset.label.replace('{n}', total) : '';
    if (!terms.length) snapshot = null;
  }, { signal });
}
