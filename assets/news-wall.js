export default function initializeNewsWall(signal) {
  const wall = document.querySelector('[data-news-wall]');
  const slides = [...wall.querySelectorAll('[data-news-slide]')];
  if (slides.length < 2) return;

  const controls = wall.querySelector('[data-news-controls]');
  const dots = [...controls.querySelectorAll('[data-news-index]')];
  const toggle = controls.querySelector('[data-news-toggle]');
  const playIcon = toggle.querySelector('[data-news-play]');
  const pauseIcon = toggle.querySelector('[data-news-pause]');
  const status = wall.querySelector('[data-news-status]');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let running = !motionPreference.matches;
  let inView = !('IntersectionObserver' in window);
  let hovered = false;
  let focused = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (signal.aborted || !running || !inView || hovered || focused || document.hidden) return;
    timer = setTimeout(() => show(current + 1), 7000);
  }

  function show(index, announce = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      const active = position === current;
      slide.inert = !active;
      slide.toggleAttribute('data-active', active);
      if (active) dots[position].setAttribute('aria-current', 'true');
      else dots[position].removeAttribute('aria-current');
    });
    if (announce) status.textContent = dots[current].getAttribute('aria-label');
    schedule();
  }

  function setRunning(value) {
    running = value;
    const label = running ? toggle.dataset.pauseLabel : toggle.dataset.playLabel;
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    playIcon.hidden = running;
    pauseIcon.hidden = !running;
    schedule();
  }

  controls.querySelector('[data-news-previous]').addEventListener('click', () => show(current - 1, true), { signal });
  controls.querySelector('[data-news-next]').addEventListener('click', () => show(current + 1, true), { signal });
  dots.forEach((dot, index) => dot.addEventListener('click', () => show(index, true), { signal }));
  toggle.addEventListener('click', () => {
    if (!running) {
      hovered = false;
      focused = false;
    }
    setRunning(!running);
  }, { signal });
  wall.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovered = true;
    schedule();
  }, { signal });
  wall.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  }, { signal });
  wall.addEventListener('focusin', () => {
    focused = true;
    schedule();
  }, { signal });
  wall.addEventListener('focusout', event => {
    focused = wall.contains(event.relatedTarget);
    schedule();
  }, { signal });
  document.addEventListener('visibilitychange', schedule, { signal });
  motionPreference.addEventListener('change', event => {
    if (event.matches) setRunning(false);
  }, { signal });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    }, { threshold: .15 });
    observer.observe(wall);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }
  signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
  show(0);
  setRunning(running);
  wall.dataset.ready = '';
  controls.hidden = false;
}
