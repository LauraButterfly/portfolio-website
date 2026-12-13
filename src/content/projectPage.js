import { escapeHtml as esc } from './render.js';

const asset = (name) => `/src/assets/notes/${name}`;

/** Words on the tag in the top right corner. */
const CATEGORY_LABELS = { uiux: 'UI/UX', games: 'Games' };

/**
 * Builds a project's own page (e.g. uiotw.html) from content.js, after the
 * Figma "UIOTW Screen" frame: back sticker, title paper, category tag,
 * project brief and a card that shows the slides one at a time.
 * Runs at build time; src/content/slides.js adds the arrows' behaviour.
 * Without JavaScript all slides are listed under each other.
 */
export function renderProjectPage({ projects }, id) {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`content.js has no project with id "${id}"`);
  const slides = project.slides ?? [];

  const items = slides
    .map(
      (slide, i) => `
        <li class="slide" id="slide-${i + 1}"${i === 0 ? ' data-current' : ''}>
          <figure>
            <div class="slide-picture">
              <img src="${esc(slide.image)}" alt="${esc(slide.imageAlt ?? '')}" width="1600" height="1200" decoding="async"${i === 0 ? ' fetchpriority="high"' : ''}>
            </div>
            <figcaption class="slide-caption">${esc(slide.title)}</figcaption>
          </figure>
        </li>`,
    )
    .join('');

  const arrow = (dir, label) => `
    <button type="button" class="slides-arrow slides-${dir}" data-dir="${dir}" aria-label="${label}" aria-controls="slides">
      <img src="${asset('arrow.svg')}" alt="" draggable="false">
    </button>`;

  return `
    <header class="project-header">
      <a class="notes-back" href="/static.html" aria-label="Back to the portfolio">
        <img class="notes-back-sticker" src="${asset('back-sticker.svg')}" alt="" draggable="false">
        <span class="notes-back-word">Back</span>
      </a>
      <img class="project-paper" src="${asset('title-paper.svg')}" alt="" draggable="false">
      <h1 class="project-title">${esc(project.title)}</h1>
      <img class="project-tag" src="${asset('tag.svg')}" alt="" draggable="false">
      <p class="project-tag-text">
        <span class="project-tag-category">${esc(CATEGORY_LABELS[project.category] ?? project.category)}</span>
        <span class="project-tag-year">${esc(project.year)}</span>
      </p>
    </header>

    <main id="main" class="project-main">
      ${
        project.brief
          ? `<section class="project-brief" aria-labelledby="brief-title">
              <h2 id="brief-title">Project brief</h2>
              <p>${esc(project.brief)}</p>
            </section>`
          : ''
      }
      <section class="slides" aria-roledescription="carousel" aria-label="${esc(project.title)} screens">
        <div class="slides-card">
          <ul class="slides-list" id="slides">${items}</ul>
        </div>
        ${arrow('prev', 'Previous screen')}
        ${arrow('next', 'Next screen')}
        <p class="slides-count visually-hidden" aria-live="polite"></p>
      </section>
    </main>`;
}
