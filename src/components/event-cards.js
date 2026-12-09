import { eventDateLabel, eventStatus } from "../data/events.js";
import { escapeHtml } from "./html.js";

function isSquarePoster({ imageWidth, imageHeight }) {
  const ratio = imageWidth / imageHeight;
  return ratio >= 0.9 && ratio <= 1.1;
}

function eventPoster(event, { isPreview = false } = {}) {
  const imageClass = isPreview
    ? ` class="hope-event-image${isSquarePoster(event) ? " hope-event-image-square" : ""}"`
    : "";
  const loading = isPreview ? 'loading="lazy"' : 'fetchpriority="high"';
  return `<img${imageClass} src="/images/${escapeHtml(event.image)}" width="${event.imageWidth}" height="${event.imageHeight}" alt="${escapeHtml(event.imageAlt)}" ${loading}>`;
}

export function eventCard(event) {
  return `<article class="hope-event-card hope-panel">
    <a class="hope-event-card-link" href="/pages/event-detail.html?event=${encodeURIComponent(event.slug)}">
      <span class="hope-event-image-frame">${eventPoster(event, { isPreview: true })}</span>
      <div class="hope-event-card-copy">
        <span class="hope-event-status">${eventStatus(event)}</span>
        <h3>${escapeHtml(event.title)}</h3>
        <p><time datetime="${escapeHtml(event.dateTime)}">${escapeHtml(eventDateLabel(event.dateTime))}</time><br>${escapeHtml(event.time)}</p>
        <span class="hope-event-more">View event details <span aria-hidden="true">&nearr;</span></span>
      </div>
    </a>
  </article>`;
}

function eventLocation({ location, address, directionsUrl }) {
  if (!location) return "";

  const addressMarkup = address ? `<br><span>${escapeHtml(address)}</span>` : "";
  const label = escapeHtml(location) + addressMarkup;
  const contents = directionsUrl
    ? `<a class="hope-event-location-link" href="${escapeHtml(directionsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Get directions to ${escapeHtml([location, address].filter(Boolean).join(", "))}">${label} <span aria-hidden="true">&nearr;</span></a>`
    : label;

  return `<div><dt>Location</dt><dd>${contents}</dd></div>`;
}

export function eventDetailCard(
  event,
  {
    eventsHref,
    officeEmail,
    dateLabel = eventDateLabel(event.dateTime),
    status = eventStatus(event),
  },
) {
  const registration = event.registrationUrl
    ? `<a class="hope-button" href="${escapeHtml(event.registrationUrl)}" target="_blank" rel="noopener noreferrer">
        ${escapeHtml(event.registrationLabel || "Register here")} <span aria-hidden="true">&nearr;</span>
      </a>`
    : "";

  return `
    <a class="hope-event-back" href="${escapeHtml(eventsHref)}">&larr; All events</a>
    <article class="hope-event-detail-card hope-panel${isSquarePoster(event) ? " hope-event-detail-card-square" : ""}">
      <figure class="hope-event-detail-poster" style="--hope-event-poster-ratio: ${event.imageWidth} / ${event.imageHeight}">
        ${eventPoster(event)}
      </figure>
      <div class="hope-event-detail-copy">
        <p class="hope-event-status">${escapeHtml(status)}</p>
        <h1>${escapeHtml(event.title)}</h1>
        <p class="hope-event-detail-description">${escapeHtml(event.description)}</p>
        <dl class="hope-event-detail-facts">
          <div><dt>Date</dt><dd><time datetime="${escapeHtml(event.dateTime)}">${escapeHtml(dateLabel)}</time></dd></div>
          <div><dt>Time</dt><dd>${escapeHtml(event.time)}</dd></div>
          ${eventLocation(event)}
        </dl>
        <div class="hope-event-detail-actions">
          ${registration}
          <div class="hope-event-contact">
            <span class="hope-event-contact-label">Questions?</span>
            <a class="hope-text-link" href="mailto:${escapeHtml(officeEmail)}">Contact the church office</a>
          </div>
        </div>
      </div>
    </article>`;
}
