const player = document.querySelector('[data-game-music]');
const launcher = document.querySelector('[data-music-toggle]');
const slot = player.querySelector('[data-music-slot]');
const close = player.querySelector('[data-music-close]');
const auto = player.querySelector('[data-music-auto]');
const preferenceKey = 'trails-archive:music-auto';

function rememberPreference(enabled) {
  try {
    localStorage.setItem(preferenceKey, enabled ? '1' : '0');
  } catch {
    // Playback controls still work when storage is unavailable.
  }
}

function autoplayEnabled() {
  try {
    return localStorage.getItem(preferenceKey) !== '0';
  } catch {
    return true;
  }
}

function openPlayer() {
  if (!player.hidden) return;
  const url = new URL(player.dataset.embed);
  url.searchParams.set('autoplay', '1');
  const frame = document.createElement('iframe');
  frame.title = player.dataset.track;
  frame.src = url.href;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  player.hidden = false;
  slot.replaceChildren(frame);
  launcher.setAttribute('aria-expanded', 'true');
}

function hidePlayer() {
  slot.replaceChildren();
  player.hidden = true;
  launcher.setAttribute('aria-expanded', 'false');
}

function dismissPlayer() {
  hidePlayer();
  auto.checked = false;
  rememberPreference(false);
  launcher.focus({ preventScroll: true });
}

launcher.hidden = false;
auto.checked = autoplayEnabled();
if (auto.checked) openPlayer();

launcher.addEventListener('click', () => {
  if (player.hidden) {
    openPlayer();
    close.focus({ preventScroll: true });
  } else {
    dismissPlayer();
  }
});
close.addEventListener('click', dismissPlayer);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.defaultPrevented && !player.hidden) dismissPlayer();
});
auto.addEventListener('change', () => rememberPreference(auto.checked));
window.addEventListener('pagehide', hidePlayer);
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  auto.checked = autoplayEnabled();
  if (auto.checked) openPlayer();
});
window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  auto.checked = autoplayEnabled();
  if (!auto.checked) hidePlayer();
});
