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
      <h1 class="project-title${project.title.length > 14 ? ' project-title-long' : ''}">${esc(project.title)}</h1>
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
              ${[project.brief].flat().map((p) => `<p>${esc(p)}</p>`).join('')}
              ${project.tools?.length ? `<p class="project-tools"><strong>Tools:</strong> ${project.tools.map(esc).join(', ')}</p>` : ''}
              ${
                project.links?.length
                  ? `<p class="project-links">${project.links
                      .map((l) => `<a class="project-link" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`)
                      .join('')}</p>`
                  : ''
              }
            </section>`
          : ''
      }
      ${
        slides.length
          ? `<section class="slides" aria-roledescription="carousel" aria-label="${esc(project.title)} screens">
              <div class="slides-card">
                <ul class="slides-list" id="slides">${items}</ul>
              </div>
              ${arrow('prev', 'Previous screen')}
              ${arrow('next', 'Next screen')}
              <p class="slides-count visually-hidden" aria-live="polite"></p>
            </section>`
          : ''
      }
      ${project.game ? renderGame(project.game, project.title) : ''}
      ${project.video ? renderVideo(project.video) : ''}
      ${(project.clips ?? []).map(renderClip).join('')}
      ${(project.galleries ?? []).map((g, i) => renderArt(g, `gallery-${i + 1}`)).join('')}
      ${(project.sections ?? []).map(renderSection).join('')}
      ${(project.embeds ?? [])
        .map(
          (embed, i) => `<section class="project-section" aria-labelledby="embed-${i + 1}">
              <h2 class="project-section-title" id="embed-${i + 1}">${esc(embed.title)}</h2>
              ${embed.intro ? `<p class="project-section-intro">${esc(embed.intro)}</p>` : ''}
              ${renderEmbed(embed, `${project.title}: ${embed.title}`)}
            </section>`,
        )
        .join('')}
      ${
        project.prototype
          ? `<section class="project-section" aria-labelledby="prototype-title">
              <h2 class="project-section-title" id="prototype-title">${esc(project.prototype.title ?? 'Prototype')}</h2>
              ${renderEmbed(project.prototype, `${project.title}: interactive prototype`, ' project-embed-proto')}
            </section>`
          : ''
      }
      ${project.story ? renderStory(project.story) : ''}
      ${project.art ? renderArt(project.art, 'art') : ''}
      ${project.credits?.length ? renderCredits(project.credits) : ''}
    </main>`;
}

/** "From idea to final game": an intro and a numbered list of what changed. */
function renderStory(story) {
  return `
    <section class="project-section" aria-labelledby="story-title">
      <h2 class="project-section-title" id="story-title">${esc(story.title)}</h2>
      <div class="project-card project-text-card"><div class="project-text-body">
        ${story.intro ? `<p class="project-text-intro">${esc(story.intro)}</p>` : ''}
        <ol class="project-changes">
          ${story.changes
            .map((c) => `<li><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></li>`)
            .join('')}
        </ol>
      </div></div>
    </section>`;
}

/** A gallery of drawings; `wide` items span the full row, `pixel` items stay crisp. */
function renderArt(art, key) {
  return `
    <section class="project-section" aria-labelledby="${key}-title">
      <h2 class="project-section-title" id="${key}-title">${esc(art.title)}</h2>
      ${art.intro ? `<p class="project-section-intro">${esc(art.intro)}</p>` : ''}
      <div class="project-art${art.columns === 2 ? ' is-two' : ''}">
        ${art.items
          .map(
            (item) => `
          <figure class="project-card project-art-item${item.wide ? ' is-wide' : ''}">
            <div class="project-art-picture${item.pixel ? ' is-pixel' : ''}">
              <img src="${esc(item.src)}" alt="${esc(item.alt)}" width="${Number(item.width)}" height="${Number(item.height)}" loading="lazy" decoding="async">
            </div>
            ${item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : ''}
          </figure>`,
          )
          .join('')}
      </div>
    </section>`;
}

/** Small "Credits" list, e.g. for asset packs. */
function renderCredits(credits) {
  return `
    <section class="project-credits" aria-labelledby="credits-title">
      <h2 id="credits-title">Credits</h2>
      <ul>
        ${credits
          .map(
            (c) =>
              `<li>${esc(c.text)} <a href="${esc(c.href)}" target="_blank" rel="noopener noreferrer">${esc(c.label)}</a></li>`,
          )
          .join('')}
      </ul>
    </section>`;
}

/** The prototype video, in the same card frame as the slides. Muted, so browsers let it autoplay. */
function renderVideo(video) {
  // A YouTube video (`youtube: id`) uses the privacy-friendly youtube-nocookie player.
  const player = video.youtube
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(video.youtube)}?rel=0" title="${esc(video.title ?? 'Video')} (YouTube)" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    : `<video src="${esc(video.src)}" width="1440" height="1080" controls autoplay muted loop playsinline preload="metadata"></video>`;
  return `
    <figure class="project-card project-video">
      <div class="slide-picture">
        ${player}
      </div>
      ${video.title ? `<figcaption class="slide-caption">${esc(video.title)}</figcaption>` : ''}
    </figure>`;
}

/**
 * A playable web game. Shows a cover with a Play button; slides.js swaps in
 * the game (an iframe) on click, so the big game files only load if wanted.
 */
function renderGame(game, title) {
  return `
    <section class="project-section project-game-section" aria-labelledby="play-title">
      <h2 class="project-section-title" id="play-title">Play the game</h2>
      <figure class="project-card project-game">
        <div class="project-game-frame" style="aspect-ratio: ${Number(game.width)} / ${Number(game.height)}" data-game-src="${esc(game.src)}" data-game-title="${esc(title)}">
          ${game.cover ? `<video class="project-game-cover" src="${esc(game.cover)}" autoplay muted loop playsinline aria-hidden="true"></video>` : ''}
          <a class="project-game-start" href="${esc(game.src)}" role="button">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
            <span>Play ${esc(title)}</span>
          </a>
        </div>
        <div class="project-game-bar">
          ${game.note ? `<span class="project-game-note">${esc(game.note)}</span>` : '<span></span>'}
          <button type="button" class="project-game-fullscreen" hidden>Fullscreen</button>
        </div>
        ${
          game.controls?.length
            ? `<dl class="project-controls" aria-label="Controls">
                ${game.controls.map(([key, action]) => `<div><dt><kbd>${esc(key)}</kbd></dt><dd>${esc(action)}</dd></div>`).join('')}
              </dl>`
            : ''
        }
      </figure>
    </section>`;
}

/** A short looping clip with a heading above it, e.g. one game mechanic. */
function renderClip(clip, i) {
  const id = `clip-${i + 1}`;
  return `
    <section class="project-section" aria-labelledby="${id}">
      <h2 class="project-section-title" id="${id}">${esc(clip.title)}</h2>
      ${renderVideo({ src: clip.src })}
    </section>`;
}

/** A Figma embed (or any iframe) in the card frame, with an optional label above. */
function renderEmbed(embed, title, extraClass = '') {
  return `
    <figure class="project-card project-embed${extraClass}">
      ${embed.label ? `<figcaption class="project-embed-label">${esc(embed.label)}</figcaption>` : ''}
      <div class="project-embed-frame">
        <iframe src="${esc(embed.src)}" title="${esc(embed.label ? `${title} (${embed.label})` : title)}" loading="lazy" allowfullscreen></iframe>
      </div>
    </figure>`;
}

/** "Project 1: User Research … (2 weeks)" and its embeds. */
function renderSection(section, i) {
  const id = `phase-${i + 1}`;
  return `
    <section class="project-section" aria-labelledby="${id}">
      <h2 class="project-section-title" id="${id}">
        <span class="project-section-number">Project ${i + 1}:</span> ${esc(section.title)}
        ${section.duration ? `<span class="project-section-duration">(${esc(section.duration)})</span>` : ''}
      </h2>
      ${section.embeds.map((embed) => renderEmbed(embed, section.title)).join('')}
    </section>`;
}
