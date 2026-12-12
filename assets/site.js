function revealArc() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

window.addEventListener('hashchange', revealArc);
revealArc();

document.querySelector('[data-open-arc]')?.addEventListener('click', () => {
  document.getElementById('liberl').open = true;
});

document.querySelectorAll('.languages a').forEach(link => {
  link.addEventListener('click', () => {
    link.search = location.search;
    link.hash = location.hash;
  });
});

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
