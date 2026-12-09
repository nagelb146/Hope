import { escapeHtml } from "./html.js";
import { churchOfficeEmail, churchOfficePhone, churchOfficeTel } from "../data/contact.js";
import { allPages, pageContent } from "../pages/content.js";

export function officeContactActions({
  className = "hope-care-contact-links",
  emailClass = "hope-text-link",
  emailArrow = false,
  includeCallLabel = true,
} = {}) {
  return `<div class="${escapeHtml(className)}">
    <a class="${escapeHtml(emailClass)}" href="mailto:${churchOfficeEmail}">Email the church office${
      emailArrow ? ' <span aria-hidden="true">&rarr;</span>' : ""
    }</a>
    <a class="hope-text-link" href="${churchOfficeTel}">${includeCallLabel ? "Call " : ""}${churchOfficePhone}</a>
  </div>`;
}

export function careContactCard({
  photo,
  kicker = "Church office",
  title = "Get in touch.",
  description = "Call or email us, and we will connect you with someone who can help.",
} = {}) {
  const photoMarkup = photo
    ? `<figure class="hope-care-support-photo"><img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" width="1800" height="1200" loading="lazy"></figure>`
    : "";

  return `<div class="${photo ? "hope-care-support-layout" : "hope-care-contact-only"}">
    ${photoMarkup}
    <article class="hope-care-contact-card${photo ? " hope-care-contact-card-with-photo" : ""}">
      <div class="hope-care-contact-copy">
        <p class="hope-card-kicker">${escapeHtml(kicker)}</p>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        ${officeContactActions({ emailArrow: true })}
      </div>
    </article>
  </div>`;
}

export const youthIcon =
  '<svg viewBox="0 0 48 48" focusable="false"><circle cx="24" cy="15" r="6"></circle><path d="M12 40c0-7 4-11 12-11s12 4 12 11M10 18a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M38 18a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M3 38c0-5 3-8 8-8m26 0c5 0 8 3 8 8"></path></svg>';

export function staffProfileCard(profile, officeEmail) {
  const name = escapeHtml(profile.name);
  const title = escapeHtml(profile.title);
  const bio = escapeHtml(profile.bio);
  const email = escapeHtml(profile.email);
  const phone = escapeHtml(profile.phone || "");
  const phoneHref = String(profile.phone || "").replace(/[^+\d]/g, "");
  const image = typeof profile.image === "string" ? escapeHtml(profile.image.trim()) : "";
  const imageAlt = escapeHtml(profile.imageAlt || `Photo of ${profile.name}`);
  const imageFocusClass = profile.imageFocus === "left" ? " hope-staff-photo-focus-left" : "";
  const portrait = image
    ? '<img class="hope-staff-photo' +
      imageFocusClass +
      '" src="' +
      image +
      '" width="720" height="540" alt="' +
      imageAlt +
      '" loading="lazy">'
    : '<div class="hope-staff-avatar" role="img" aria-label="Portrait not yet available for ' +
      name +
      '"><svg viewBox="0 0 96 96" aria-hidden="true" focusable="false"><circle cx="48" cy="33" r="17"/><path d="M17 83c2-18 14-29 31-29s29 11 31 29a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3Z"/></svg></div>';
  const placeholderLabel = profile.placeholder
    ? '<p class="hope-staff-placeholder-label">Coming soon</p>'
    : "";
  const contact = profile.placeholder
    ? '<p class="hope-staff-email-placeholder">Staff details will be added soon.</p>'
    : '<div class="hope-staff-contacts"><a class="hope-text-link" href="mailto:' +
      (email || escapeHtml(officeEmail)) +
      '">' +
      (email ? "Email " + name : "Email the church office") +
      ' <span aria-hidden="true">&rarr;</span></a>' +
      (phone
        ? '<a class="hope-text-link" href="tel:' + phoneHref + '">Call ' + phone + "</a>"
        : "") +
      "</div>";
  return (
    '<article class="hope-staff-card hope-panel">' +
    portrait +
    '<div class="hope-staff-copy">' +
    placeholderLabel +
    '<p class="hope-card-kicker">' +
    title +
    "</p><h3>" +
    name +
    '</h3><p class="hope-staff-bio">' +
    bio +
    "</p>" +
    contact +
    "</div></article>"
  );
}

const icons = {
  youth: youthIcon,
  card: '<svg viewBox="0 0 32 32"><rect x="3.5" y="7" width="25" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"></rect><path d="M4 12h24M8 19h6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"></path></svg>',
  message:
    '<svg viewBox="0 0 32 32"><path d="M6 6.5h20a2.5 2.5 0 0 1 2.5 2.5v12a2.5 2.5 0 0 1-2.5 2.5H15l-7 4v-4H6A2.5 2.5 0 0 1 3.5 21V9A2.5 2.5 0 0 1 6 6.5Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8"></path><path d="M10 15.5h.1m5.9 0h.1m5.9 0h.1" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.8"></path></svg>',
};

function cardMedia(image, icon) {
  if (image) {
    return `<div class="hope-card-media">
      <img src="${escapeHtml(image.src)}" width="${image.width}" height="${image.height}" alt="${escapeHtml(image.alt || "")}" loading="lazy">
    </div>`;
  }
  if (Object.hasOwn(icons, icon)) {
    return `<div class="hope-card-media hope-card-media-icon" aria-hidden="true">
      <span>${icons[icon]}</span>
    </div>`;
  }
  return "";
}

function cardAction(action, title, hasRelatedLink) {
  if (!action) return "";
  const stretch = action.wholeCard && !hasRelatedLink ? " hope-card-action-stretched" : "";
  const appearance = action.button ? "hope-button" : "hope-text-link";
  const label = action.accessibleLabel || (action.wholeCard ? action.label + " — " + title : "");
  const labelAttribute = label ? ` aria-label="${escapeHtml(label)}"` : "";
  const externalAttributes = action.external ? ' target="_blank" rel="noopener noreferrer"' : "";
  const arrow = action.external ? "&nearr;" : "&rarr;";

  return `<div class="hope-card-footer">
    <a class="${appearance}${stretch}" href="${escapeHtml(action.href)}"${labelAttribute}${externalAttributes}>
      ${escapeHtml(action.label)}${action.arrow === false ? "" : ` <span aria-hidden="true">${arrow}</span>`}
    </a>
  </div>`;
}

function cardRelatedLink(related) {
  if (!related) return "";
  const links = Array.isArray(related) ? related : [related];
  return `<div class="hope-card-related-links">${links
    .map((link) => {
      const themeAttribute = link.theme
        ? ` data-hope-theme="${escapeHtml(link.theme)}"`
        : "";
      return `<a class="hope-card-related" href="${escapeHtml(link.href)}"${themeAttribute}>
        <span><strong>${escapeHtml(link.title)}</strong>${
          link.description ? `<small>${escapeHtml(link.description)}</small>` : ""
        }</span>
        <span aria-hidden="true">&rarr;</span>
      </a>`;
    })
    .join("")}</div>`;
}

export function informationCard({
  page,
  title,
  titleSuffix,
  kicker,
  description,
  action,
  image,
  icon,
  related,
  theme,
}) {
  const destination = page && allPages.find(({ slug }) => slug === page);
  const heading = title ?? pageContent[page]?.title;
  const copy = description ?? pageContent[page]?.intro;
  const link = destination
    ? { label: "Learn more", wholeCard: true, href: destination.href, ...action }
    : action;
  const themeAttribute = theme ? ` data-hope-theme="${escapeHtml(theme)}"` : "";
  return `<article class="hope-card hope-panel"${themeAttribute}>
    ${cardMedia(image, icon)}
    ${kicker ? `<p class="hope-card-kicker">${escapeHtml(kicker)}</p>` : ""}
    <h3 class="hope-card-title${titleSuffix ? " hope-card-title-with-suffix" : ""}">
      ${escapeHtml(heading)}${titleSuffix ? ` <span>${escapeHtml(titleSuffix)}</span>` : ""}
    </h3>
    ${copy ? `<p class="hope-card-description">${escapeHtml(copy)}</p>` : ""}
    ${cardRelatedLink(related)}
    ${cardAction(link, heading, Boolean(related))}
  </article>`;
}

export function informationCardGrid(cards, { columns = 2, compact = false, label } = {}) {
  const widthClass = compact ? " hope-card-grid-compact" : "";
  const group = label ? ` role="group" aria-label="${escapeHtml(label)}"` : "";
  return `<div class="hope-card-grid hope-card-grid-${columns === 3 ? "three" : "two"}${widthClass}"${group}>
    ${cards.map(informationCard).join("")}
  </div>`;
}
