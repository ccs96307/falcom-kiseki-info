const musicPanel = document.querySelector('[data-game-music]');
const slot = musicPanel.querySelector('[data-music-slot]');
const toggle = musicPanel.querySelector('[data-music-toggle]');
const auto = musicPanel.querySelector('[data-music-auto]');
const toggleLabel = toggle.querySelector('span');
const status = musicPanel.querySelector('[data-music-hint]');
const preferenceKey = 'trails-archive:music-auto';

function rememberPreference(enabled) {
  try {
    if (enabled) localStorage.setItem(preferenceKey, '1');
    else localStorage.removeItem(preferenceKey);
  } catch {
    // The controls still work when the browser blocks storage.
  }
}

function showPlayer() {
  if (!slot.hidden) return;

  const frame = document.createElement('iframe');
  const url = new URL(musicPanel.dataset.embed);
  if (musicPanel.dataset.autoplay === 'true') url.searchParams.set('autoplay', '1');
  frame.title = musicPanel.dataset.track;
  frame.src = url.href;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allow = musicPanel.dataset.autoplay === 'true'
    ? 'autoplay; encrypted-media; picture-in-picture; fullscreen'
    : 'autoplay; encrypted-media';
  frame.allowFullscreen = musicPanel.dataset.autoplay === 'true';
  slot.replaceChildren(frame);
  slot.hidden = false;
  status.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  toggleLabel.textContent = toggle.dataset.close;
}

function closePlayer() {
  slot.replaceChildren();
  slot.hidden = true;
  status.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  toggleLabel.textContent = toggle.dataset.open;
}

try {
  auto.checked = localStorage.getItem(preferenceKey) === '1';
} catch {
  auto.checked = false;
}
if (auto.checked) showPlayer();

toggle.addEventListener('click', () => {
  if (slot.hidden) {
    showPlayer();
  } else {
    closePlayer();
    auto.checked = false;
    rememberPreference(false);
  }
});

auto.addEventListener('change', () => {
  rememberPreference(auto.checked);
  if (auto.checked) showPlayer();
  else closePlayer();
});

window.addEventListener('pagehide', closePlayer);
window.addEventListener('pageshow', event => {
  if (event.persisted && auto.checked && slot.hidden) showPlayer();
});
window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  auto.checked = event.newValue === '1';
  if (!auto.checked) closePlayer();
});

musicPanel.querySelector('[data-music-controls]').hidden = false;
musicPanel.querySelector('[data-music-preference]').hidden = false;
