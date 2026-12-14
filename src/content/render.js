/**
 * Pure string templates for the portfolio and project pages, run at build
 * time in Node (see vite.config.js). They take data as arguments and never
 * touch the DOM.
 */

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const esc = escapeHtml;

export function renderTags(tags = []) {
  if (!tags.length) return '';
  return `<ul class="tags" aria-label="Tags">${tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
}

export function renderLinks(links = []) {
  if (!links.length) return '';
  return `<p class="links">${links
    .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`)
    .join('')}</p>`;
}

export function renderAbout(about, headingLevel = 2) {
  const h = `h${headingLevel}`;
  return `
    <${h}>${esc(about.title)}</${h}>
    ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
    ${renderTags(about.skills)}`;
}

export function renderContact(contact, headingLevel = 2) {
  const h = `h${headingLevel}`;
  return `
    <${h}>${esc(contact.title)}</${h}>
    ${contact.intro ? `<p>${esc(contact.intro)}</p>` : ''}
    ${contact.email ? `<p><a class="email" href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></p>` : ''}
    ${renderLinks(contact.links)}`;
}
