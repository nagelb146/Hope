export const churchEvents = [
  {
    slug: "festival-of-lights",
    title: "Festival of Lights",
    dateTime: "2026-12-05",
    startTime: "15:00",
    time: "3:00–6:00 PM",
    registrationUrl: "", // Add this event's sign-up form URL when registration is open.
    registrationLabel: "Register here",
    location: "Ely Square",
    address: "Elyria, OH",
    directionsUrl: "https://maps.google.com/?q=Ely+Square,+Elyria,+OH",
    description: "Celebrate the season with neighbors at Ely Square.",
    image: "event-festival-of-lights.webp",
    imageWidth: 1000,
    imageHeight: 563,
    imageAlt: "Festival of Lights event poster",
  },
  {
    slug: "volunteer-appreciation",
    title: "Volunteer Appreciation",
    dateTime: "2026-11-30",
    startTime: "17:30",
    time: "5:30–6:30 PM",
    registrationUrl: "",
    registrationLabel: "Register here",
    description: "An evening to thank the people who give their time in service.",
    image: "event-volunteer-appreciation.webp",
    imageWidth: 1000,
    imageHeight: 563,
    imageAlt: "Volunteer Appreciation event poster",
  },
  {
    slug: "the-chosen-s6e1-pre-screening",
    title: "The Chosen S6:E1 Pre-Screening",
    dateTime: "2026-11-13",
    startTime: "18:30",
    time: "6:30–8:30 PM",
    registrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdRE3LMzi2HlVR4_RieCT7KnklKOvBbfp1fQU3Bxch-Np426Q/viewform",
    registrationLabel: "Register here",
    location: "Hope Community Church",
    address: "312 3rd St, Elyria, OH 44035",
    directionsUrl: "https://maps.google.com/?q=312+3rd+St,+Elyria,+OH+44035",
    description: "Join us for an early access screening of The Chosen season 6, episode 1.",
    image: "event-chosen-screening.webp",
    imageWidth: 1000,
    imageHeight: 750,
    imageAlt: "The Chosen season 6 episode 1 screening poster",
  },
  {
    slug: "christmas-at-hope",
    title: "Christmas at Hope",
    dateTime: "2026-12-24",
    startTime: "17:30",
    time: "5:30 PM",
    registrationUrl: "",
    registrationLabel: "Register here",
    location: "Hope Community Church",
    address: "312 3rd St, Elyria, OH 44035",
    directionsUrl: "https://maps.google.com/?q=312+3rd+St,+Elyria,+OH+44035",
    description: "Celebrate Christmas at Hope Community Church.",
    image: "event-christmas-at-hope.png",
    imageWidth: 1400,
    imageHeight: 1400,
    imageAlt: "Christmas at Hope on December 24 at 5:30 PM.",
  }
];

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
