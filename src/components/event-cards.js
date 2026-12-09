import { EventCard, EventDetailCard } from "./react-components.jsx";
import { renderReact } from "./render-react.js";

export function eventCard(event) {
  return renderReact(EventCard, { event });
}

export function eventDetailCard(event, options) {
  return renderReact(EventDetailCard, { event, ...options });
}
