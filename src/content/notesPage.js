/**
 * Sticky-note navigation on the "Quit" page (static.html). Tapping a word or
 * circle on the note swaps the view (Work / UI/UX / Games / About me) and the
 * big title on the paper, without jumping the page down to the section.
 * Without JavaScript the page still shows everything (see static.css).
 */
import { addVideoPauseButtons } from '../ui/videoPause.js';

const VIEWS = ['work', 'uiux', 'games', 'about'];

document.documentElement.classList.add('js');

// #contact (from "Contact Me" on the main menu) opens About me at "Find me online".
const viewFromHash = () => {
  const id = location.hash.slice(1);
  if (id === 'contact') return 'about';
  return VIEWS.includes(id) ? id : 'work';
};

const show = (view) => {
  document.body.dataset.view = view;
  for (const link of document.querySelectorAll('.note-link')) {
    if (link.dataset.for === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
};

const start = () => {
  show(viewFromHash());
  if (location.hash === '#contact') document.getElementById('contact')?.scrollIntoView();
  // Card preview videos loop silently; each gets a pause button.
  addVideoPauseButtons('.note-card-picture video');

  for (const link of document.querySelectorAll('.note-link')) {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const view = link.dataset.for;
      if (view !== document.body.dataset.view) history.pushState(null, '', `#${view}`);
      show(view);
    });
  }
  window.addEventListener('popstate', () => show(viewFromHash()));
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
