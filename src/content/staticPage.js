import { escapeHtml as esc, renderAbout, renderContact } from './render.js';

/** Pages on the sticky note: [view id, word on the note, big title on the paper]. */
export const NOTE_VIEWS = [
  ['work', 'Work', 'Portfolio'],
  ['uiux', 'UI/UX', 'UI/UX'],
  ['games', 'Games', 'Games'],
  ['about', 'About me', 'About me'],
];

const asset = (name) => `/src/assets/notes/${name}`;

function renderCard(project) {
  // A project with its own page: the whole card is the link (title = link text).
  const title = project.page
    ? `<a class="note-card-link" href="${esc(project.page)}">${esc(project.title)}</a>`
    : esc(project.title);
  return `
    <article class="note-card${project.page ? ' note-card-linked' : ''}" id="project-${esc(project.id)}">
      <div class="note-card-picture">
        ${
          project.cardVideo
            ? // A silent looping preview; notesPage.js pauses it for people who prefer reduced motion.
              `<video src="${esc(project.cardVideo)}" width="800" height="600" autoplay muted loop playsinline disablepictureinpicture preload="auto" aria-label="${esc(project.imageAlt)}"></video>`
            : `<img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" width="800" height="600" loading="lazy" decoding="async">`
        }
      </div>
      <h3 class="note-card-caption">${title} <span class="note-card-year">${esc(project.year)}</span></h3>
    </article>`;
}

/**
 * Builds the "Quit" page (static.html) from content.js: the sticky-note
 * portfolio from the Figma "Frame 1/2" designs. Runs in Node at build time
 * (and in the dev server), so it is plain HTML that works without JavaScript.
 * src/content/notesPage.js switches between the views when you tap the note.
 */
export function renderStaticPage({ site, categories, projects, about, contact }) {
  const byCategory = (key) => projects.filter((p) => p.category === key);
  const projectViews = {
    work: projects,
    uiux: byCategory('uiux'),
    games: byCategory('games'),
  };

  const views = NOTE_VIEWS.map(([id, , title]) => {
    const body =
      id === 'about'
        ? `<article class="note-card note-card-text"><div class="note-card-body">
            ${renderAbout(about, 2)}
            <div class="note-contact">${renderContact(contact, 2)}</div>
          </div></article>`
        : projectViews[id].length
          ? `<div class="note-grid">${projectViews[id].map(renderCard).join('')}</div>`
          : '<p class="note-empty">Projects coming soon!</p>';
    const intro = categories[id]?.intro;
    return `
      <section class="notes-view" id="${id}" aria-label="${esc(title)}">
        ${intro ? `<p class="visually-hidden">${esc(intro)}</p>` : ''}
        ${body}
      </section>`;
  }).join('');

  const links = NOTE_VIEWS.map(
    ([id, word], i) => `
      <li><a class="note-link note-link-${i + 1}" href="#${id}" data-for="${id}">
        <img class="note-circle circle-off" src="${asset('circle.svg')}" alt="" draggable="false">
        <img class="note-circle circle-on" src="${asset('circle-checked.svg')}" alt="" draggable="false">
        <span class="note-word">${esc(word)}</span>
      </a></li>`,
  ).join('');

  return `
    <header class="notes-header">
      <a class="notes-back" href="/" aria-label="Back to the main menu">
        <img class="notes-back-sticker" src="${asset('back-sticker.svg')}" alt="" draggable="false">
        <span class="notes-back-word">Back</span>
      </a>

      <img class="notes-flower" src="${asset('flower.svg')}" alt="" draggable="false">
      <img class="notes-paper" src="${asset('paper.svg')}" alt="" draggable="false">
      <h1 class="notes-title">
        ${NOTE_VIEWS.map(([id, , title]) => `<span data-for="${id}">${esc(title)}</span>`).join('')}
      </h1>
      <p class="notes-name">${esc(site.title)}</p>

      <img class="notes-star" src="${asset('star.svg')}" alt="" draggable="false">
      <img class="notes-sticky" src="${asset('sticky-note.svg')}" alt="" draggable="false">
      <nav class="notes-nav" aria-label="Portfolio sections"><ul>${links}</ul></nav>
      <img class="notes-tape" src="${asset('tape.svg')}" alt="" draggable="false">
    </header>
    <main id="main" class="notes-main">${views}</main>`;
}
