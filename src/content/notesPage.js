/**
 * Sticky-note navigation on the "Quit" page (static.html). Tapping a word or
 * circle on the note swaps the view (Work / UI/UX / Games / About me) and the
 * big title on the paper, without jumping the page down to the section.
 * Without JavaScript the page still shows everything (see static.css).
 */
const VIEWS = ['work', 'uiux', 'games', 'about'];

document.documentElement.classList.add('js');

const viewFromHash = () => {
  const id = location.hash.slice(1);
  return VIEWS.includes(id) ? id : 'work';
};

const show = (view) => {
  document.body.dataset.view = view;
  for (const link of document.querySelectorAll('.note-link')) {
    if (link.dataset.for === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
};

/** Card preview videos loop silently, except for people who prefer reduced motion. */
const calmVideos = () => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const apply = () => {
    for (const video of document.querySelectorAll('.note-card-picture video')) {
      if (reduce.matches) video.pause();
      else video.play().catch(() => {});
    }
  };
  apply();
  reduce.addEventListener('change', apply);
};

const start = () => {
  show(viewFromHash());
  calmVideos();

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
