function normalize(text) {
  return text.normalize('NFKC').toLowerCase().trim();
}

export default function initializeTrophies(signal) {
  const controls = document.querySelector('[data-trophy-search]');
  if (!controls) return;
  const catalog = controls.closest('.trophy-catalog');
  const input = controls.querySelector('[type="search"]');
  const remaining = controls.querySelector('[type="checkbox"]');
  const select = controls.querySelector('select');
  const status = controls.querySelector('[data-trophy-results]');
  const notice = controls.querySelector('.save-note');
  const reset = controls.querySelector('button');
  let snapshot;
  const editions = [...catalog.querySelectorAll('[data-edition]')].map(edition => {
    const set = edition.dataset.edition;
    const title = edition.querySelector('summary strong').textContent;
    select.add(new Option(title, set));
    const count = edition.querySelector('summary span');
    const total = count.textContent;
    const rows = [...edition.querySelectorAll('.trophy-entry')].map(entry => {
      const mask = entry.querySelector('.spoiler-mask');
      const key = ['trails', catalog.dataset.game, set, entry.dataset.record].join(':');
      const label = document.createElement('label');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.autocomplete = 'off';
      const number = entry.querySelector('.trophy-number').textContent;
      check.setAttribute('aria-label', `${title} ${number} · ${controls.dataset.earned}`);
      label.append(check, controls.dataset.earned);
      entry.querySelector('.trophy-meta').append(label);
      try {
        check.checked = localStorage.getItem(key) === '1';
      } catch { notice.textContent = notice.dataset.error; }
      check.addEventListener('change', () => {
        try {
          if (check.checked) localStorage.setItem(key, '1');
          else localStorage.removeItem(key);
        } catch { notice.textContent = notice.dataset.error; }
        filter(false);
      }, { signal });
      mask?.addEventListener('toggle', () => { if (input.value) filter(false); }, { signal });
      const text = normalize([entry.querySelector('h4'), entry.querySelector('[data-trophy-condition] dd')]
        .map(node => node.textContent).join(' '));
      return { entry, check, mask, text };
    });
    edition.addEventListener('toggle', () => {
      if (!edition.open) for (const { mask } of rows) if (mask?.open) mask.open = false;
    }, { signal });
    return { edition, set, title: normalize(title), count, total, rows };
  });

  function filter(expand = true) {
    const terms = normalize(input.value).split(/\s+/).filter(Boolean);
    const active = Boolean(terms.length || select.value || remaining.checked);
    if (active && !snapshot) snapshot = editions.map(({ edition }) => edition.open);
    let found = 0;
    editions.forEach(({ edition, set, title, count, total, rows }, index) => {
      let earned = 0, matches = 0;
      for (const { entry, check, mask, text } of rows) {
        if (check.checked) earned++;
        // A concealed title must not affect search results, even indirectly via counts.
        const visible = !mask || mask.open;
        entry.hidden = Boolean((select.value && set !== select.value) || (remaining.checked && check.checked)
          || !terms.every(term => title.includes(term) || (visible && text.includes(term))));
        if (entry.hidden && mask?.open) mask.open = false;
        if (!entry.hidden) matches++;
      }
      count.textContent = earned ? `${controls.dataset.earned} ${earned} / ${total}` : total;
      edition.style.setProperty('--earned', earned * 100 / rows.length + '%');
      edition.hidden = !matches;
      if (expand && active) edition.open = matches > 0;
      else if (!active && snapshot) edition.open = snapshot[index];
      found += matches;
    });
    status.textContent = active ? status.dataset.label.replace('{n}', found) : '';
    catalog.toggleAttribute('data-filtered', active);
    reset.disabled = !active;
    if (!active) snapshot = null;
  }
  function clear() {
    input.value = select.value = '';
    remaining.checked = false;
    filter();
  }
  input.addEventListener('input', () => filter(), { signal });
  select.addEventListener('change', () => filter(), { signal });
  remaining.addEventListener('change', () => filter(), { signal });
  reset.addEventListener('click', () => { clear(); input.focus(); }, { signal });
  catalog.querySelectorAll('nav a[href^="#trophies-"]').forEach(link => {
    link.addEventListener('click', clear, { signal });
  });
  controls.hidden = false;
  clear();
}
