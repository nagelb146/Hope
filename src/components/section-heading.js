import { escapeHtml } from "./html.js";

export function sectionHeading(eyebrow, title, copy = "", { className = "", titleId = "" } = {}) {
  const classes = ["hope-section-heading", className].filter(Boolean).map(escapeHtml).join(" ");
  const headingId = titleId ? ` id="${escapeHtml(titleId)}"` : "";

  return `<div class="${classes}">
    <p class="hope-eyebrow">${escapeHtml(eyebrow)}</p>
    <h2${headingId}>${escapeHtml(title)}</h2>
    ${copy ? `<p>${escapeHtml(copy)}</p>` : ""}
  </div>`;
}
