import churchEvents from "./events.json";

export { churchEvents };

export function getEventBySlug(slug) {
  return churchEvents.find((event) => event.slug === slug);
}

export function sortEventsByDateAndTime(events, now = new Date()) {
  const startTimestamp = (event) =>
    new Date(`${event.dateTime}T${event.startTime || "00:00"}:00`).getTime();
  const isUpcoming = (event) => eventStatus(event, now) === "Upcoming event";

  return [...events].sort((a, b) => {
    const aUpcoming = isUpcoming(a);
    const bUpcoming = isUpcoming(b);
    if (aUpcoming !== bUpcoming) return aUpcoming ? -1 : 1;

    const chronological = startTimestamp(a) - startTimestamp(b);
    return aUpcoming ? chronological : -chronological;
  });
}

export function eventDateLabel(dateTime) {
  const date = new Date(dateTime + "T12:00:00");
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function eventStatus(event, now = new Date()) {
  const eventEnd = new Date(event.dateTime + "T23:59:59");
  return eventEnd < now ? "Past event" : "Upcoming event";
}
