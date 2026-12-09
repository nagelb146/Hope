import events from "./events.json";

export { events };

// The CMS stores Eastern clock times as YYYY-MM-DDTHH:mm, without an offset.
const easternClock = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/New_York",
  dateStyle: "short",
  timeStyle: "short",
});
const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const timeLabel = new Intl.DateTimeFormat("en-US", { timeStyle: "short", timeZone: "UTC" });

export function eventSlug(event) {
  if (event.slug) return event.slug;
  const name = event.title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${name || "event"}-${event.startsAt.replace("T", "-").replace(":", "")}`;
}

export function getEventBySlug(slug) {
  return events.find((event) => eventSlug(event) === slug);
}

export function eventRegistrationLink(value) {
  const link = typeof value === "string" ? value.trim() : "";
  if (!/^https?:\/\/[^\s\\]+$/i.test(link)) return "";

  try {
    const url = new URL(link);
    return url.hostname.includes(".") && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

export function eventStatus(event, now = new Date()) {
  const easternNow = easternClock.format(now).replace(" ", "T");
  const end = event.endsAt > event.startsAt ? event.endsAt : event.startsAt.slice(0, 10) + "T23:59";
  return end < easternNow ? "Past event" : "Upcoming event";
}

function formatEventDateTime(event, formatter) {
  // Use UTC here to display the saved clock values without shifting them.
  const start = new Date(event.startsAt + "Z");
  return event.endsAt > event.startsAt
    ? formatter.formatRange(start, new Date(event.endsAt + "Z"))
    : formatter.format(start);
}

export function eventDateLabel(event) {
  return formatEventDateTime(event, dateLabel);
}

export function eventTimeLabel(event) {
  return formatEventDateTime(event, timeLabel) + " ET";
}
