const interval = 6000;
const padded = number => String(number).padStart(2, '0');

export default function initializeNewsWall(signal) {
  const wall = document.querySelector('[data-news-wall]');
  if (!wall) return;
  const track = wall.querySelector('.news-wall-slides');
  const slides = [...track.querySelectorAll('[data-news-slide]')];
  if (slides.length < 2) return;

  const controls = wall.querySelector('[data-news-controls]');
  const dots = [...controls.querySelectorAll('[data-news-index]')];
  const toggle = controls.querySelector('[data-news-toggle]');
  const playIcon = toggle.querySelector('[data-news-play]');
  const pauseIcon = toggle.querySelector('[data-news-pause]');
  const status = wall.querySelector('[data-news-status]');
  const count = controls.querySelector('[data-news-count]');
  const progress = wall.querySelector('[data-news-progress]');
  const fill = progress.firstElementChild;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let running = !motionPreference.matches;
  let inView = !('IntersectionObserver' in window);
  let hovered = false;
  let focused = false;
  let remaining = interval;
  let deadline;
  let timer;
  let animation;

  function suspend() {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(0, deadline - performance.now());
    }
    animation?.pause();
  }

  function syncPlayback() {
    if (signal.aborted || !running || !inView || hovered || focused || document.hidden) {
      suspend();
      return;
    }
    if (timer !== undefined) return;
    deadline = performance.now() + remaining;
    if (!motionPreference.matches && fill.animate) {
      animation ??= fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: interval, fill: 'both', easing: 'linear' });
      animation.currentTime = interval - remaining;
      animation.play();
    }
    timer = setTimeout(() => {
      timer = undefined;
      show(current + 1);
    }, remaining);
  }

  function show(index, announce = false) {
    suspend();
    animation?.cancel();
    animation = undefined;
    remaining = interval;
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      const active = position === current;
      slide.inert = !active;
      slide.toggleAttribute('data-active', active);
      if (active) dots[position].setAttribute('aria-current', 'true');
      else dots[position].removeAttribute('aria-current');
    });
    count.textContent = `${padded(current + 1)} / ${padded(slides.length)}`;
    if (announce) status.textContent = dots[current].getAttribute('aria-label');
    syncPlayback();
  }

  function setRunning(value) {
    running = value;
    const label = running ? toggle.dataset.pauseLabel : toggle.dataset.playLabel;
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    playIcon.hidden = running;
    pauseIcon.hidden = !running;
    syncPlayback();
  }

  controls.querySelector('[data-news-previous]').addEventListener('click', () => show(current - 1, true), { signal });
  controls.querySelector('[data-news-next]').addEventListener('click', () => show(current + 1, true), { signal });
  dots.forEach((dot, index) => dot.addEventListener('click', () => show(index, true), { signal }));
  toggle.addEventListener('click', () => setRunning(!running), { signal });
  track.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovered = true;
    syncPlayback();
  }, { signal });
  track.addEventListener('pointerleave', () => {
    hovered = false;
    syncPlayback();
  }, { signal });
  track.addEventListener('focusin', () => {
    focused = true;
    syncPlayback();
  }, { signal });
  track.addEventListener('focusout', event => {
    focused = track.contains(event.relatedTarget);
    syncPlayback();
  }, { signal });
  document.addEventListener('visibilitychange', syncPlayback, { signal });
  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      setRunning(false);
      animation?.cancel();
      animation = undefined;
    }
  }, { signal });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .15;
      syncPlayback();
    }, { threshold: .15 });
    observer.observe(track);
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }
  signal.addEventListener('abort', () => {
    suspend();
    animation?.cancel();
  }, { once: true });
  show(0);
  setRunning(running);
  wall.dataset.ready = '';
  controls.hidden = false;
  progress.hidden = false;
}
