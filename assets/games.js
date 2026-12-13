export default function initGames() {
  const filters = document.querySelector('[data-game-filters]');
  const count = document.querySelector('[data-game-count]');
  const empty = document.querySelector('[data-game-empty]');
  const cards = [...document.querySelectorAll('[data-game]')];
  const groups = [...document.querySelectorAll('[data-game-group]')];

  function normalize(value) {
    return value.normalize('NFKC').toLowerCase();
  }

  function updateResults() {
    const { query, arc, type, platform } = filters.elements;
    const terms = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
    let matching = 0;

    for (const card of cards) {
      const titles = normalize(card.dataset.titles);
      const matches = terms.every(term => titles.includes(term))
        && (!arc.value || card.dataset.arc === arc.value)
        && (!type.value || card.dataset.type === type.value)
        && (!platform.value || card.dataset.platforms.split('|').includes(platform.value));
      card.hidden = !matches;
      matching += Number(matches);
    }

    for (const group of groups) {
      group.hidden = !group.querySelector('[data-game]:not([hidden])');
    }

    empty.hidden = matching > 0;
    count.textContent = count.dataset.format.replace('{count}', matching);
  }

  filters.hidden = false;
  count.hidden = false;
  filters.addEventListener('input', updateResults);
  filters.addEventListener('submit', event => event.preventDefault());
  filters.addEventListener('reset', () => requestAnimationFrame(updateResults));
  updateResults();
}
