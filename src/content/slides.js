/**
 * Project pages (uiotw.html, hidden-teas.html): the Back sticker, and the slides: one screen at a time, changed with
 * the arrow buttons, the ← → keys or a swipe. The URL hash (#slide-3) keeps
 * your place. Without JavaScript every slide is shown (see project.css).
 */
import { addVideoPauseButtons } from '../ui/videoPause.js';

document.documentElement.classList.add('js');

const start = () => {
  // Back: return to the portfolio as you left it (same view and scroll), if you came from there.
  const back = document.querySelector('.notes-back');
  back?.addEventListener('click', (event) => {
    let ref = null;
    try {
      ref = new URL(document.referrer);
    } catch {}
    if (ref && ref.origin === location.origin && ref.pathname.endsWith('/static.html') && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });

  initGame();
  addVideoPauseButtons('.project-game-cover');

  const root = document.querySelector('.slides');
  if (!root) return;
  const slides = [...root.querySelectorAll('.slide')];
  const count = root.querySelector('.slides-count');
  let current = 0;

  const show = (index, { updateHash = true } = {}) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.toggleAttribute('data-current', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    const title = slides[current].querySelector('.slide-caption')?.textContent ?? '';
    count.textContent = `${current + 1} of ${slides.length}: ${title}`;
    if (updateHash) history.replaceState(null, '', `#${slides[current].id}`);
  };

  const fromHash = () => {
    const i = slides.findIndex((s) => `#${s.id}` === location.hash);
    return i < 0 ? 0 : i;
  };

  for (const button of root.querySelectorAll('.slides-arrow')) {
    button.addEventListener('click', () => show(current + (button.dataset.dir === 'next' ? 1 : -1)));
  }

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest?.('input, textarea, select')) return;
    if (event.key === 'ArrowRight') show(current + 1);
    else if (event.key === 'ArrowLeft') show(current - 1);
  });

  // Swipe left/right on the card (touch and pen).
  const card = root.querySelector('.slides-card');
  let startX = null;
  let startY = 0;
  card.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    startX = event.clientX;
    startY = event.clientY;
  });
  card.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    startX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
  });
  card.addEventListener('pointercancel', () => (startX = null));

  show(fromHash(), { updateHash: false });
};

/**
 * "Play the game": swap the cover for the game (an iframe) on click, so the
 * big game files only download when someone wants to play. Without
 * JavaScript the Play link simply opens the game on its own page.
 */
function initGame() {
  const frame = document.querySelector('.project-game-frame');
  if (!frame) return;
  const startLink = frame.querySelector('.project-game-start');
  const fullscreen = frame.closest('.project-game').querySelector('.project-game-fullscreen');

  startLink.addEventListener('click', (event) => {
    event.preventDefault();
    const iframe = document.createElement('iframe');
    iframe.src = frame.dataset.gameSrc;
    iframe.title = `${frame.dataset.gameTitle} (game)`;
    iframe.allow = 'fullscreen; autoplay; gamepad';
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
    frame.classList.add('is-playing');
    iframe.addEventListener('load', () => iframe.focus());
    iframe.focus();
    if (frame.requestFullscreen) fullscreen.hidden = false;
  });

  fullscreen.addEventListener('click', () => {
    frame.requestFullscreen?.().catch(() => {});
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
