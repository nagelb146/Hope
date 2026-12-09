import { EventCard, EventDetailCard } from "./react-components.jsx";
import { renderReact } from "./render-react.js";

export function eventCarousel(events) {
  if (events.length === 0) return '<p class="hope-center-link">No events are listed right now.</p>';

  const speed = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 300;
  const slides = events
    .map((event) => `<swiper-slide>${renderReact(EventCard, { event })}</swiper-slide>`)
    .join("");

  return `<swiper-container
    class="hope-events-carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label="Church events"
    tabindex="0"
    slides-per-view="auto"
    space-between="16"
    speed="${speed}"
    navigation="true"
    keyboard-enabled="true"
    keyboard-page-up-down="false"
    a11y-prev-slide-message="Show previous events"
    a11y-next-slide-message="Show more events"
  >${slides}</swiper-container>`;
}

export function eventDetailCard(event, options) {
  return renderReact(EventDetailCard, { event, ...options });
}
