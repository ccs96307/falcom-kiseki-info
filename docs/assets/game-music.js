{
  const speaker = document.querySelector('[data-bgm-speaker]');
  const bgmPanel = document.querySelector('[data-bgm-panel]');
  const bgmSlot = bgmPanel.querySelector('[data-bgm-slot]');
  const bgmTitle = bgmPanel.querySelector('[data-bgm-title]');
  const gameDock = document.querySelector('[data-game-sound]');
  const preference = 'trails-archive:bgm-muted';
  let muted = false;
  let homeVisited = false;
  let needsPlay = false;
  let gameId;
  let bgmFrame;
  let bgmPlayer;
  let labels;

  // Start automatically once the floating embed is visible.
  const backgroundVisibility = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .51 || bgmPanel.hidden) return;
    backgroundVisibility.disconnect();
    bgmPlayer.unMute();
    bgmPlayer.playVideo();
  }, { threshold: .51 });

  try { muted = localStorage.getItem(preference) === '1'; } catch { /* Allow controls without storage. */ }

  function createFrame(url, title) {
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.src = url.href;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    return frame;
  }

  function setSpeakerLabel() {
    const silent = muted || needsPlay || Boolean(gameId);
    speaker.toggleAttribute('data-silent', silent);
    speaker.title = silent ? labels.bgmEnable : labels.bgmMute;
    speaker.setAttribute('aria-label', speaker.title);
  }

  function syncBackground(retry = false) {
    const show = homeVisited && !muted && !gameId;
    speaker.setAttribute('aria-expanded', String(show));
    setSpeakerLabel();
    const wasHidden = bgmPanel.hidden;
    if (!show) {
      backgroundVisibility.disconnect();
      if (!wasHidden) {
        bgmPlayer?.mute();
        bgmPlayer?.pauseVideo();
      }
      bgmPanel.hidden = true;
      return;
    }

    bgmPanel.hidden = false;
    if (!bgmFrame) {
      mountBackground();
    } else if (wasHidden || retry) {
      needsPlay = false;
      setSpeakerLabel();
      if (bgmPlayer && retry) {
        backgroundVisibility.disconnect();
        bgmPlayer.unMute();
        bgmPlayer.playVideo();
      } else if (bgmPlayer) backgroundVisibility.observe(bgmFrame);
    }
  }

  function mountBackground() {
    const url = new URL(bgmPanel.dataset.embed);
    url.searchParams.set('enablejsapi', '1');
    url.searchParams.set('origin', location.origin);
    url.searchParams.set('loop', '1');
    url.searchParams.set('playlist', url.pathname.split('/').at(-1));
    bgmFrame = createFrame(url, labels.bgmTitle);
    bgmSlot.append(bgmFrame);

    window.onYouTubeIframeAPIReady = () => {
      new window.YT.Player(bgmFrame, {
        events: {
          onReady: ({ target }) => {
            bgmPlayer = target;
            if (!bgmPanel.hidden) backgroundVisibility.observe(bgmFrame);
          },
          onAutoplayBlocked: () => {
            if (bgmPanel.hidden) return;
            needsPlay = true;
            setSpeakerLabel();
          },
          onStateChange: ({ data }) => {
            if (bgmPanel.hidden) {
              if (data === window.YT.PlayerState.PLAYING) {
                bgmPlayer?.mute();
                bgmPlayer?.pauseVideo();
              }
              return;
            }
            if (data === window.YT.PlayerState.PLAYING) {
              backgroundVisibility.disconnect();
              needsPlay = false;
              setSpeakerLabel();
            }
          },
        },
      });
    };
    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    document.head.append(api);
  }

  function closeGamePlayer(restoreFocus = false) {
    gameId = undefined;
    gameDock.hidden = true;
    gameDock.replaceChildren();
    const launcher = document.querySelector('[data-music-toggle]');
    launcher?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) (launcher ?? document.querySelector('#main')).focus({ preventScroll: true });
    syncBackground();
  }

  function openGamePlayer(template, launcher) {
    gameId = template.dataset.gameMusic;
    syncBackground();
    gameDock.setAttribute('aria-label', template.dataset.label);
    gameDock.replaceChildren(template.content.cloneNode(true));
    const url = new URL(template.dataset.embed);
    url.searchParams.set('autoplay', '0');
    gameDock.querySelector('[data-music-slot]').append(createFrame(url, template.dataset.track));
    gameDock.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    gameDock.querySelector('[data-music-close]').focus({ preventScroll: true });
  }

  function onPage() {
    labels = document.querySelector('#main').dataset;
    homeVisited ||= document.body.classList.contains('archive-home');
    speaker.hidden = !homeVisited;
    bgmPanel.setAttribute('aria-label', labels.bgmTitle);
    bgmTitle.textContent = labels.bgmTitle;
    if (bgmFrame) bgmFrame.title = labels.bgmTitle;
    const launcher = document.querySelector('[data-music-toggle]');
    const template = document.querySelector('[data-game-music]');
    if (launcher) {
      const sameTrack = template.dataset.gameMusic === gameId;
      launcher.hidden = false;
      launcher.setAttribute('aria-expanded', String(sameTrack));
      if (sameTrack) {
        const chrome = template.content;
        gameDock.setAttribute('aria-label', template.dataset.label);
        for (const selector of ['.sound-header', '.sound-settings', '.sound-source']) {
          const replacement = chrome.querySelector(selector);
          if (replacement) gameDock.querySelector(selector).replaceWith(replacement.cloneNode(true));
        }
        gameDock.querySelector('iframe').title = template.dataset.track;
      }
    }
    syncBackground();
  }

  speaker.addEventListener('click', () => {
    if (!muted && needsPlay && !gameId) {
      syncBackground(true);
      return;
    }
    muted = !muted && !gameId;
    needsPlay = false;
    try { localStorage.setItem(preference, muted ? '1' : '0'); } catch { /* Keep the tab's preference. */ }
    if (!muted && gameId) closeGamePlayer();
    else syncBackground(!muted);
  });

  document.addEventListener('click', event => {
    const launcher = event.target.closest('[data-music-toggle]');
    if (launcher) {
      const template = document.querySelector('[data-game-music]');
      if (gameId === template.dataset.gameMusic) closeGamePlayer(true);
      else openGamePlayer(template, launcher);
    } else if (event.target.closest('[data-music-close]')) {
      closeGamePlayer(true);
    }
  });
  document.addEventListener('keydown', event => {
    if (gameId && event.key === 'Escape' && !event.defaultPrevented) closeGamePlayer(true);
  });
  document.addEventListener('wiki:page', onPage);
  onPage();
}
