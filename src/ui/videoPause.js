const PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM13 5h3v14h-3z" /></svg>';
const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>';

/**
 * Looping preview videos play on their own, so each one gets a small
 * pause / play button (WCAG 2.2.2: moving content can be paused).
 * People who prefer reduced motion start with the videos paused.
 */
export function addVideoPauseButtons(selector) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  for (const video of document.querySelectorAll(selector)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-pause';

    const sync = () => {
      const playing = !video.paused;
      button.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
      button.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    };

    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      video.dataset.userChoice = 'true';
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);

    if (reduce.matches) video.pause();
    sync();
    video.after(button);
  }

  reduce.addEventListener('change', () => {
    for (const video of document.querySelectorAll(selector)) {
      if (video.dataset.userChoice) continue;
      if (reduce.matches) video.pause();
      else video.play().catch(() => {});
    }
  });
}
