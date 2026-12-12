const musicPanel = document.querySelector('[data-game-music]');
const slot = musicPanel.querySelector('[data-music-slot]');
const toggle = musicPanel.querySelector('[data-music-toggle]');
const auto = musicPanel.querySelector('[data-music-auto]');
const toggleLabel = toggle.querySelector('span');
const status = musicPanel.querySelector('[data-music-hint]');
const preferenceKey = 'trails-archive:music-auto';

function rememberPreference(enabled) {
  try {
    localStorage.setItem(preferenceKey, enabled ? '1' : '0');
  } catch {
    // The controls still work when the browser blocks storage.
  }
}

function showPlayer() {
  if (!slot.hidden) return;

  const frame = document.createElement('iframe');
  const url = new URL(musicPanel.dataset.embed);
  url.searchParams.set('autoplay', '1');
  frame.title = musicPanel.dataset.track;
  frame.src = url.href;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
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

function autoplayEnabled() {
  try {
    return localStorage.getItem(preferenceKey) !== '0';
  } catch {
    return true;
  }
}

auto.checked = autoplayEnabled();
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
  if (!event.persisted) return;
  auto.checked = autoplayEnabled();
  if (auto.checked) showPlayer();
});
window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  auto.checked = event.newValue !== '0';
  if (!auto.checked) closePlayer();
});

musicPanel.querySelector('[data-music-controls]').hidden = false;
musicPanel.querySelector('[data-music-preference]').hidden = false;
