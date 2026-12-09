import { informationCardGrid, officeContactActions, youthIcon } from "./cards.js";
import { escapeHtml } from "./html.js";
import { sectionHeading } from "./section-heading.js";

export function ministryIntro({ intro, image, icon, theme }, action) {
  const artwork = image
    ? `<img src="${escapeHtml(image.src)}" width="${image.width}" height="${image.height}" alt="${escapeHtml(image.alt || "")}" loading="lazy">`
    : icon === "youth"
      ? `<span class="hope-ministry-intro-icon" aria-hidden="true">${youthIcon}</span>`
      : "";
  const link = action
    ? `<a class="hope-text-link" href="${escapeHtml(action.href)}">${escapeHtml(action.label)} <span aria-hidden="true">&rarr;</span></a>`
    : "";
  return `<section class="hope-ministry-intro${artwork ? " hope-ministry-intro-with-art" : ""}" data-hope-theme="${escapeHtml(theme)}">
    <div class="hope-ministry-intro-copy">
      <p class="hope-eyebrow">${escapeHtml(intro.kicker)}</p>
      <h2>${escapeHtml(intro.title)}</h2>
      ${intro.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      ${link}
    </div>
    ${artwork ? `<div class="hope-ministry-intro-art">${artwork}</div>` : ""}
  </section>`;
}

function ministryPrograms(programs) {
  if (!programs?.cards.length) return "";
  return `<section class="hope-ministry-programs" aria-labelledby="hope-ministry-program-title">
    ${sectionHeading(programs.kicker, programs.title, "", {
      className: "hope-section-heading-left hope-ministry-program-heading",
      titleId: "hope-ministry-program-title",
    })}
    ${informationCardGrid(programs.cards, { columns: programs.columns })}
  </section>`;
}

function ministryContact({ title, copy }) {
  return `<aside class="hope-ministry-contact" aria-labelledby="hope-ministry-contact-title">
    <div>
      <p class="hope-eyebrow">Get in touch</p>
      <h2 id="hope-ministry-contact-title">${escapeHtml(title)}</h2>
      <p>${escapeHtml(copy)}</p>
    </div>
    ${officeContactActions({ className: "hope-ministry-contact-actions", emailClass: "hope-button" })}
  </aside>`;
}

export function ministryPage(ministry) {
  return `<div class="hope-section hope-prose-section hope-ministry-page" data-hope-theme="${escapeHtml(ministry.theme)}">
    <div class="hope-ministry-layout">
      ${ministryIntro(ministry)}
      ${ministryPrograms(ministry.programs)}
      ${ministryContact(ministry.contact)}
    </div>
  </div>`;
}
