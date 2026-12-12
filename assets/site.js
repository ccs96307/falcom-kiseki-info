function revealArc(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

window.addEventListener('hashchange', () => revealArc(location.hash));
revealArc(location.hash);

document.querySelectorAll('[data-open-arc], .atlas-readout-link').forEach(link => {
  link.addEventListener('click', () => revealArc(link.hash));
});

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
    if (announce) status.textContent = active.querySelector('.atlas-region-copy p').textContent;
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
