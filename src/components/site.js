import { allPages, pageContent } from "../pages/content.js";
import {
  churchEvents,
  getEventBySlug,
  sortEventsByDateAndTime,
} from "../data/events.js";
import { latestServiceVideos } from "../data/youtube-services.js";
import { churchStaff } from "../data/staff.js";
import { sundayServices } from "../data/worship.js";
import { beliefCards, carePageCards, waysToGive } from "../data/cards.js";
import { ministryFeatures, ministryPages } from "../data/ministries.js";
import { churchOfficeEmail, churchOfficePhone, churchOfficeTel } from "../data/contact.js";
import {
  careContactCard,
  informationCardGrid,
  staffProfileCard,
} from "./cards.js";
import { eventCard, eventDetailCard } from "./event-cards.js";
import { ministryIntro, ministryPage } from "./ministry-page.js";
import { escapeHtml } from "./html.js";
import { sectionHeading } from "./section-heading.js";

const pageHref = (slug) => allPages.find((page) => page.slug === slug)?.href ?? "/";
const youtubeStreamsUrl = "https://www.youtube.com/@HopeElyria/streams";
const youtubePodcastsUrl = "https://www.youtube.com/playlist?list=PLEYMDhOFI9pI";
const spotifyPodcastsUrl = "https://open.spotify.com/show/033TsYDuyDzRNvaZBsgqlm";
const applePodcastsUrl =
  "https://podcasts.apple.com/us/podcast/hope-community-church-podcast/id6793676857";
const applePodcastsIcon =
  '<svg viewBox="0 0 24 24" focusable="false"><path fill="#8c45c7" d="M5.34 0A5.33 5.33 0 0 0 0 5.34v13.32A5.33 5.33 0 0 0 5.34 24h13.32A5.33 5.33 0 0 0 24 18.66V5.34A5.33 5.33 0 0 0 18.66 0zm6.525 2.568c2.336 0 4.448.902 6.056 2.587c1.224 1.272 1.912 2.619 2.264 4.392c.12.59.12 2.2.007 2.864a8.5 8.5 0 0 1-3.24 5.296c-.608.46-2.096 1.261-2.336 1.261c-.088 0-.096-.091-.056-.46c.072-.592.144-.715.48-.856c.536-.224 1.448-.874 2.008-1.435a7.64 7.64 0 0 0 2.008-3.536c.208-.824.184-2.656-.048-3.504c-.728-2.696-2.928-4.792-5.624-5.352c-.784-.16-2.208-.16-3 0c-2.728.56-4.984 2.76-5.672 5.528c-.184.752-.184 2.584 0 3.336c.456 1.832 1.64 3.512 3.192 4.512c.304.2.672.408.824.472c.336.144.408.264.472.856c.04.36.03.464-.056.464c-.056 0-.464-.176-.896-.384l-.04-.03c-2.472-1.216-4.056-3.274-4.632-6.012c-.144-.706-.168-2.392-.03-3.04c.36-1.74 1.048-3.1 2.192-4.304c1.648-1.737 3.768-2.656 6.128-2.656zm.134 2.81c.409.004.803.04 1.106.106c2.784.62 4.76 3.408 4.376 6.174c-.152 1.114-.536 2.03-1.216 2.88c-.336.43-1.152 1.15-1.296 1.15c-.023 0-.048-.272-.048-.603v-.605l.416-.496c1.568-1.878 1.456-4.502-.256-6.224c-.664-.67-1.432-1.064-2.424-1.246c-.64-.118-.776-.118-1.448-.008c-1.02.167-1.81.562-2.512 1.256c-1.72 1.704-1.832 4.342-.264 6.222l.413.496v.608c0 .336-.027.608-.06.608c-.03 0-.264-.16-.512-.36l-.034-.011c-.832-.664-1.568-1.842-1.872-2.997c-.184-.698-.184-2.024.008-2.72c.504-1.878 1.888-3.335 3.808-4.019c.41-.145 1.133-.22 1.814-.211zm-.13 2.99c.31 0 .62.06.844.178a2.17 2.17 0 0 1 1.04 1.259c.464 1.578-1.208 2.96-2.72 2.254h-.015c-.712-.331-1.096-.956-1.104-1.77c0-.733.408-1.371 1.112-1.745c.224-.117.534-.176.844-.176zm-.011 4.728c.988-.004 1.706.349 1.97.97c.198.464.124 1.932-.218 4.302c-.232 1.656-.36 2.074-.68 2.356c-.44.39-1.064.498-1.656.288h-.003c-.716-.257-.87-.605-1.164-2.644c-.341-2.37-.416-3.838-.218-4.302c.262-.616.974-.966 1.97-.97z"></path></svg>';
const youtubeVideoUrl =
  "https://www.youtube.com/watch?v=" + latestServiceVideos.traditional.videoId;
const youtubeLatestLivestreamUrl =
  "https://www.youtube.com/embed/" +
  latestServiceVideos.traditional.videoId +
  "?playsinline=1&rel=0";
const join = (items) => items.join("");

export function youtubeStreamsCard() {
  return (
    '<section class="hope-youtube-card" id="hope-youtube-latest" aria-label="Latest worship service video"><div class="hope-youtube-frame"><iframe src="' +
    youtubeLatestLivestreamUrl +
    '" title="Latest traditional worship service" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><div><p class="hope-eyebrow">Watch on YouTube</p><h3>This Is Us</h3><p>Watch the latest 11:15 AM service here. Browse the channel for more worship services and community stories.</p><div class="hope-youtube-links"><a class="hope-text-link" href="' +
    youtubeVideoUrl +
    '" target="_blank" rel="noopener noreferrer">Watch this service on YouTube <span aria-hidden="true">&nearr;</span></a><a class="hope-text-link" href="' +
    youtubeStreamsUrl +
    '" target="_blank" rel="noopener noreferrer">Browse all streams <span aria-hidden="true">&nearr;</span></a></div></div></section>'
  );
}

export function podcastPlatformLinks() {
  const platforms = [
    ["YouTube", youtubePodcastsUrl, "youtube", "Listen on"],
    ["Spotify", spotifyPodcastsUrl, "spotify", "Listen on"],
    ["Apple Podcasts", applePodcastsUrl, "apple", "Listen on"],
  ];
  const icons = {
    youtube:
      '<svg viewBox="0 0 24 24" focusable="false"><rect x="2" y="4.5" width="20" height="15" rx="5" fill="#ff0033"></rect><path d="m10 8 6 4-6 4z" fill="#fff"></path></svg>',
    spotify:
      '<svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="11" fill="#1db954"></circle><path d="M6.2 9.2c3.9-1.2 8.3-.6 11.5 1.2M7 12.1c3.1-.9 6.8-.4 9.4 1M7.8 14.9c2.4-.7 5.2-.3 7.4.9" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="1.5"></path></svg>',
    apple: applePodcastsIcon,
  };
  return (
    '<nav class="hope-podcast-platforms" aria-label="Podcast platforms">' +
    platforms
      .map(
        ([name, url, platform, action]) =>
          '<a class="hope-podcast-platform hope-podcast-platform-' +
          platform +
          '" href="' +
          url +
          '" target="_blank" rel="noopener noreferrer"><span class="hope-podcast-platform-icon" aria-hidden="true">' +
          icons[platform] +
          '</span><span class="hope-podcast-platform-label"><small>' +
          action +
          "</small><strong>" +
          name +
          '</strong></span><span class="hope-podcast-platform-arrow" aria-hidden="true">&nearr;</span></a>',
      )
      .join("") +
    "</nav>"
  );
}

export function announcement() {
  return '<aside class="hope-announcement" aria-label="Church welcome"><p><span class="hope-announcement-mark" aria-hidden="true">✦</span> All are welcome here</p><button class="hope-announcement-close" type="button" aria-label="Dismiss announcement">×</button></aside>';
}

export function header(currentSlug) {
  const currentPage = currentSlug ? pageHref(currentSlug) : null;
  const currentAttribute = (href) => href === currentPage ? ' aria-current="page"' : "";
  const careItems = [
    ["Request Care", pageHref("request-care")],
    ["Prayer Requests", pageHref("prayer-requests")],
    ["Become a Member", pageHref("become-a-member")],
    ["Baptisms", pageHref("baptisms")],
    ["Weddings", pageHref("weddings")],
    ["Funerals", pageHref("funerals")],
  ];
  const careMenu = careItems
    .map(([label, href]) => `<li><a href="${href}"${currentAttribute(href)}>${label}</a></li>`)
    .join("");
  const navItems = [
    ["New Here", pageHref("plan-your-visit")],
    ["About", pageHref("about-us")],
    ["Ministries", pageHref("ministries")],
    ["Events", pageHref("events")],
    ["Watch & Listen", pageHref("sermons")],
    ["Care", null],
    ["Give", pageHref("online-giving")],
  ];
  const items = navItems
    .map((item) =>
      item[0] === "Care"
        ? '<li class="hope-nav-dropdown"><button class="hope-nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="hope-care-menu">Care <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="m2.5 4.5 3.5 3 3.5-3" /></svg></button><ul class="hope-nav-dropdown-menu" id="hope-care-menu">' +
          careMenu +
          "</ul></li>"
        : `<li><a href="${item[1]}"${currentAttribute(item[1])}>${item[0]}</a></li>`,
    )
    .join("");
  return (
    '<header class="hope-header"><a class="hope-brand" href="/" aria-label="Hope Community Church home"><img class="hope-brand-logo" src="/images/hope-community-church-logo.png" alt="Hope Community Church, Elyria" /></a><button class="hope-menu-button" type="button" aria-expanded="false" aria-controls="hope-primary-nav" aria-label="Open navigation"><span></span><span></span><span></span></button><nav class="hope-primary-nav" id="hope-primary-nav" aria-label="Primary navigation"><ul class="hope-nav-list">' +
    items +
    '</ul><a class="hope-button hope-button-small" href="' +
    pageHref("plan-your-visit") +
    '">Plan a visit</a></nav></header>'
  );
}

export function homeHero() {
  return (
    '<section class="hope-hero" aria-labelledby="hope-hero-title"><img class="hope-hero-backdrop" src="/images/hope-elyria-building-front.jpg" width="1080" height="720" alt="" fetchpriority="high" aria-hidden="true"><div class="hope-hero-copy"><p class="hope-eyebrow">A place to belong in Elyria</p><h1 id="hope-hero-title">Find hope.<br><em>Grow together.</em></h1><p class="hope-hero-lede">Come as you are. Connect with God, one another, and the community we call home.</p><div class="hope-button-row"><a class="hope-button" href="' +
    pageHref("plan-your-visit") +
    '">Plan your visit <span aria-hidden="true">↗</span></a><a class="hope-button hope-button-outline" href="' +
    pageHref("sermons") +
    '">Watch online</a></div><p class="hope-hero-note">Sundays at ' +
    sundayServices.map(({ time }) => time + " AM").join(" and ") +
    '</p></div><figure class="hope-hero-media"><video class="hope-hero-video" muted autoplay loop playsinline preload="none" poster="/images/hope-elyria-building-front.jpg" data-hls-src="https://video.squarespace-cdn.com/content/v1/6a3549c075945740ee361f41/949157d6-22e2-49d0-ab09-8427d78c1ebd/playlist.m3u8" aria-hidden="true"></video><figcaption>Worship and community together</figcaption></figure></section>'
  );
}

export function communityPhotoGallery() {
  return '<section class="hope-community-gallery" aria-label="Photos from Hope Community Church"><figure><img src="/images/hope-community-message.webp" width="1500" height="1000" loading="lazy" alt="A pastor shares a message at the lectern while the congregation listens."><figcaption>Listening and growing together</figcaption></figure><figure><img src="/images/hope-elyria-sanctuary-worship.jpg" width="960" height="720" loading="lazy" alt="The sanctuary filled for worship, with the choir gathered near the altar."><figcaption>A community gathered in worship</figcaption></figure><figure><img src="/images/hope-sanctuary.webp" width="1500" height="1000" loading="lazy" alt="Stained glass windows brighten the sanctuary."><figcaption>A place to gather and worship</figcaption></figure></section>';
}

function serviceVideoMarkup(service, label) {
  const video = latestServiceVideos[service];
  const title = escapeHtml(video.title);
  const embedUrl = "https://www.youtube.com/embed/" + video.videoId + "?playsinline=1&rel=0";
  const watchUrl = "https://www.youtube.com/watch?v=" + video.videoId;
  return (
    '<article class="hope-service-video hope-panel"><h3 class="hope-card-kicker">Latest ' +
    label +
    '</h3><div class="hope-service-video-frame"><iframe src="' +
    embedUrl +
    '" title="' +
    title +
    '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="hope-service-video-title">' +
    title +
    '</p><a class="hope-text-link" href="' +
    watchUrl +
    '" target="_blank" rel="noopener noreferrer">Open video on YouTube <span aria-hidden="true">&nearr;</span></a></article>'
  );
}

function latestServiceVideoGrid() {
  return (
    '<div class="hope-service-video-grid" role="group" aria-label="Recent worship service recordings">' +
    sundayServices
      .map(({ key, name, time }) => serviceVideoMarkup(key, time + " AM " + name.toLowerCase() + " service"))
      .join("") +
    "</div>"
  );
}

function staffDirectory() {
  const cards = churchStaff.map((profile) => staffProfileCard(profile, churchOfficeEmail)).join("");
  return (
    '<section class="hope-section hope-staff-directory" aria-label="Pastors and staff">' +
    sectionHeading(
      "The people who serve",
      "Get to know our team",
      "Meet the people who help lead, care for, and serve our church community.",
    ) +
    (cards
      ? '<div class="hope-staff-grid">' + cards + "</div>"
      : '<div class="hope-staff-empty hope-panel"><p class="hope-eyebrow">Staff profiles are being prepared</p><p>Contact the church office and we will connect you with the right person.</p><a class="hope-text-link" href="mailto:church@hopeelyria.org">Email the church office <span aria-hidden="true">&rarr;</span></a></div>') +
    "</section>"
  );
}

export function serviceTimes({ includeLatestVideos = false, onVisitPage = false } = {}) {
  const expectationsHref = (onVisitPage ? "" : pageHref("plan-your-visit")) + "#what-to-expect";
  const latestVideos = includeLatestVideos
    ? latestServiceVideoGrid() +
      '<nav class="hope-service-media-links" aria-label="More worship and media"><a class="hope-text-link" href="' +
      pageHref("sermons") +
      '">Watch &amp; Listen <span aria-hidden="true">&rarr;</span></a><a class="hope-text-link" href="' +
      youtubeStreamsUrl +
      '" target="_blank" rel="noopener noreferrer">Browse all streams <span aria-hidden="true">&nearr;</span></a></nav>'
    : "";
  return (
    '<section class="hope-section hope-services" aria-label="Sunday service times">' +
    sectionHeading(
      "Come worship with us",
      "Two services. One welcoming community.",
      "Both services offer the same warm welcome and message. Choose the gathering that feels right for you.",
    ) +
    informationCardGrid(
      sundayServices.map(({ name, time, theme, description }) => ({
        theme,
        kicker: name,
        title: time,
        titleSuffix: "AM",
        description,
        related: [
          {
            title: "Paradise Kids",
            href: pageHref("childrens-ministry"),
          },
          {
            title: "Paradise Teens",
            href: pageHref("paradise-teens"),
          },
        ],
        action: { href: expectationsHref, label: "What to expect" },
      })),
      { compact: true, label: "Worship services" },
    ) +
    latestVideos +
    '</section>'
  );
}

export function ministryCards() {
  return informationCardGrid(ministryFeatures, { label: "Ministries and events" });
}

export function eventCards({ includeTestEvents = true } = {}) {
  const events = includeTestEvents
    ? churchEvents
    : churchEvents.filter((event) => !event.testOnly);
  return (
    '<div class="hope-events-carousel" data-hope-events-carousel><button class="hope-events-arrow hope-events-arrow-previous" type="button" data-hope-events-previous aria-label="Show previous events" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m14 5-7 7 7 7"></path></svg></button><div class="hope-event-grid" role="region" aria-label="Church events. Use the arrow buttons or arrow keys to browse." tabindex="0">' +
    sortEventsByDateAndTime(events).map(eventCard).join("") +
    '</div><button class="hope-events-arrow hope-events-arrow-next" type="button" data-hope-events-next aria-label="Show more events" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m10 5 7 7-7 7"></path></svg></button></div>'
  );
}

function eventDetailPage(eventSlug) {
  const event = getEventBySlug(eventSlug);
  if (!event) {
    return `<main id="main-content" class="hope-interior">
      <section class="hope-section hope-event-not-found">
        <p class="hope-eyebrow">Event details</p>
        <h1>We couldn’t find that event.</h1>
        <p>Choose another gathering from the events page.</p>
        <a class="hope-button" href="${pageHref("events")}">Browse events</a>
      </section>
    </main>`;
  }

  return `<main id="main-content" class="hope-interior hope-event-detail-interior">
    <section class="hope-section hope-event-detail-page">
      ${eventDetailCard(event, { eventsHref: pageHref("events"), officeEmail: churchOfficeEmail })}
    </section>
  </main>`;
}

export function eventDetailTemplate() {
  const exampleEvent = {
    title: "Event title",
    description: "Add one or two welcoming sentences about the event and who is invited.",
    dateTime: "2027-01-01",
    time: "Start–end time",
    location: "Venue name",
    address: "Street address, City, State ZIP",
    directionsUrl: "PASTE_DIRECTIONS_URL",
    registrationUrl: "PASTE_EVENT_REGISTRATION_URL",
    image: "event-festival-of-lights.webp",
    imageWidth: 1000,
    imageHeight: 563,
    imageAlt: "Replace with a brief description of the event image.",
  };

  return eventDetailCard(exampleEvent, {
    eventsHref: "/events",
    officeEmail: churchOfficeEmail,
    dateLabel: "Day, Month Date, Year",
    status: "Upcoming event",
  });
}

export function eventsTeaser({ includeTestEvents = true } = {}) {
  return (
    '<section class="hope-section hope-section-tint" aria-label="Upcoming and past events"><div class="hope-section-topline">' +
    sectionHeading(
      "Life together",
      "Upcoming / Past Events",
      "Browse gatherings, celebrations, and ways to serve our community.",
    ) +
    '<a class="hope-text-link" href="' +
    pageHref("events") +
    '">All events <span aria-hidden="true">→</span></a></div>' +
    eventCards({ includeTestEvents }) +
    '<p class="hope-events-live-link"><a class="hope-text-link" href="' +
    pageHref("events") +
    '">Browse all events <span aria-hidden="true">→</span></a></p>' +
    "</section>"
  );
}

export function sermonTeaser() {
  return (
    '<section class="hope-section hope-sermon-section" id="hope-youtube-latest" aria-labelledby="hope-sermon-title"><div class="hope-sermon-art hope-youtube-frame"><iframe src="' +
    youtubeLatestLivestreamUrl +
    '" title="Latest traditional worship service" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><div class="hope-sermon-copy"><p class="hope-eyebrow">This Is Us</p><h2 id="hope-sermon-title">Worship, stories, and life together.</h2><p>Watch the latest 11:15 AM service here. If the embedded player is unavailable, open the livestream on YouTube.</p><div class="hope-youtube-links"><a class="hope-button" href="' +
    youtubeVideoUrl +
    '" target="_blank" rel="noopener noreferrer">Watch this service on YouTube <span aria-hidden="true">&nearr;</span></a><a class="hope-text-link" href="' +
    youtubeStreamsUrl +
    '" target="_blank" rel="noopener noreferrer">Browse all streams <span aria-hidden="true">&nearr;</span></a></div></div></section>'
  );
}

export function kidsTeaser() {
  return ministryIntro(ministryPages["childrens-ministry"], {
    href: pageHref("childrens-ministry"),
    label: "Discover Paradise Kids",
  });
}

export function outreachTeaser() {
  return ministryIntro(ministryPages["community-service"], {
    href: pageHref("community-service"),
    label: "Explore ways to serve",
  });
}

export function givingIntroduction() {
  return (
    '<div class="hope-giving-intro"><div class="hope-giving-intro-copy"><p class="hope-eyebrow">Generosity</p><h2>Love first.</h2><p>Your generosity helps make this life together possible in Elyria.</p></div><figure><img src="/images/giving-offering.jpg" width="1400" height="2100" alt="A worshipper places an offering in the church collection plate." loading="lazy"><figcaption>Giving shared during worship. <a href="https://www.pexels.com/photo/church-donation-ceremony-with-offering-plate-34622830/" target="_blank" rel="noopener noreferrer">Photo by Caleb Oquendo on Pexels</a></figcaption></figure></div>'
  );
}

export function givingOptions() {
  return informationCardGrid(waysToGive, { compact: true, label: "Ways to give" });
}

function locationDetailsCard({ compact = false } = {}) {
  const additionalDetails =
    '<a href="mailto:church@hopeelyria.org">church@hopeelyria.org</a><p class="hope-contact-hours"><strong>Office hours</strong><br>Monday–Thursday, 8 AM–4 PM</p>';
  const mapLoading = compact ? "eager" : "lazy";
  return (
    '<div class="hope-contact-card"><iframe class="hope-location-map" src="https://maps.google.com/maps?q=312+3rd+St%2C+Elyria%2C+OH+44035&amp;z=15&amp;output=embed" title="Map of 312 3rd Street in Elyria" loading="' +
    mapLoading +
    '" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><h3>Hope Community Church</h3><address>312 3rd St<br>Elyria, OH 44035</address><p class="hope-contact-access"><strong>Wheelchair access</strong><br>The elevator entrance is at the rear of the church on Holly Lane. Call us and we would be glad to meet you there.</p><a href="tel:+14403226622">(440) 322-6622</a>' +
    additionalDetails +
    '<a class="hope-text-link" href="https://www.google.com/maps/search/?api=1&amp;query=312+3rd+St+Elyria+OH+44035" target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a></div>'
  );
}

export function locationBlock({ title = "We saved you a seat." } = {}) {
  return (
    '<section class="hope-section hope-visit-section" aria-labelledby="hope-visit-title"><div class="hope-visit-copy"><p class="hope-eyebrow">Find your way to Hope</p><h2 id="hope-visit-title">' + escapeHtml(title) + '</h2><p>Join us in the heart of Elyria. We look forward to meeting you.</p><a class="hope-button" href="' +
    pageHref("plan-your-visit") +
    '">Plan your visit <span aria-hidden="true">↗</span></a></div>' +
    locationDetailsCard() +
    "</section>"
  );
}

export function faqSection() {
  const serviceDetails = sundayServices
    .map(
      ({ name, time, location, description }) =>
        `<strong>${name} · ${time} AM</strong> — ${description} The service is in the ${location}.`,
    )
    .join("</p><p>");
  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&amp;query=312+3rd+St+Elyria+OH+44035";
  return (
    '<section class="hope-section hope-faq-section" id="what-to-expect" tabindex="-1" aria-label="What to expect">' +
    sectionHeading(
      "Questions are welcome",
      "Plan your first Sunday",
      "A few practical details can make a first visit feel easier. Here is what to expect at Hope.",
    ) +
    '<div class="hope-faq-list"><details><summary>What should I wear?</summary><p>Come as you are. You will see a range of styles, and there is no dress code.</p></details><details><summary>Which service should I attend?</summary><div class="hope-faq-answer"><p>' +
    serviceDetails +
    '</p></div></details><details><summary>Can my children join a ministry?</summary><p>Paradise Kids welcomes children from birth through fifth grade during both Sunday services. Contact the church office for current check-in details. <a href="' +
    pageHref("childrens-ministry") +
    '">Learn about Paradise Kids <span aria-hidden="true">&rarr;</span></a></p></details><details><summary>Is there a place for teens?</summary><p>Paradise Teens is a place to build friendships, explore faith, and serve the community. Contact the church office for current gathering details. <a href="' +
    pageHref("paradise-teens") +
    '">Learn about Paradise Teens <span aria-hidden="true">&rarr;</span></a></p></details><details><summary>Where do services take place?</summary><p>Hope Community Church is at 312 Third Street, Elyria, OH 44035. <a href="' +
    directionsUrl +
    '" target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">&nearr;</span></a></p></details><details><summary>Can I watch a service online?</summary><p>Yes. Watch recent services and find the worship livestreams on our YouTube channel. <a href="' +
    pageHref("sermons") +
    '">Watch &amp; Listen <span aria-hidden="true">&rarr;</span></a></p></details><details><summary>Do I need to be a member or United Methodist?</summary><p>No. Visitors from every background are welcome to join us for worship. You are welcome to come, get to know the church, and take your time deciding whether you would like to get more involved.</p></details><details><summary>Can I ask someone a question before I come?</summary><p>Of course. Call the church office at <a href="' +
    churchOfficeTel +
    '">' +
    churchOfficePhone +
    '</a> or <a href="mailto:' +
    churchOfficeEmail +
    '">email us</a>. We will be glad to help.</p></details></div></section>'
  );
}

export function demoForm(kind = "contact") {
  const form = {
    contact: {
      id: "hope-connect-form",
      heading: "Connect with the ministry team",
      message: "How can we help?",
      action: "Preview message",
    },
    visit: {
      id: "hope-visit-form",
      heading: "Tell us about your visit",
      message: "What would you like us to know?",
      action: "Preview message",
    },
    prayer: {
      id: "hope-prayer-form",
      heading: "Share a prayer request",
      message: "How can we pray with you?",
      action: "Preview request",
    },
  }[kind];
  const formId = form.id;
  const visitField =
    kind === "visit"
      ? `<label for="${formId}-date">When do you hope to visit?
          <input id="${formId}-date" name="visit-date" type="text" placeholder="For example, this Sunday">
        </label>`
      : "";
  return `
    <form class="hope-demo-form hope-panel" id="${formId}" data-demo-form>
      <h2>${form.heading}</h2>
      <p class="hope-form-note">
        This preview form does not send messages. To reach us,
        <a href="mailto:${churchOfficeEmail}">email the church office</a> or
        <a href="${churchOfficeTel}">call ${churchOfficePhone}</a>.
      </p>
      <div class="hope-form-grid">
        <label for="${formId}-name">
          <span class="hope-form-label-text">Your name <span class="hope-form-required" aria-hidden="true">*</span></span>
          <input id="${formId}-name" name="name" autocomplete="name" required>
        </label>
        <label for="${formId}-email">
          <span class="hope-form-label-text">Email address <span class="hope-form-required" aria-hidden="true">*</span></span>
          <input id="${formId}-email" name="email" type="email" autocomplete="email" required>
        </label>
        ${visitField}
        <label class="hope-form-message" for="${formId}-message">
          ${form.message}
          <textarea id="${formId}-message" name="message" rows="4"></textarea>
        </label>
      </div>
      <button class="hope-button" type="submit">${form.action} <span aria-hidden="true">&rarr;</span></button>
      <p class="hope-form-status" role="status"></p>
    </form>`;
}

export function formIntro() {
  return '<section class="hope-form-intro"><p class="hope-eyebrow">Connect with us</p><h2>We would love to hear from you.</h2><p>Questions, visit details, and prayer requests are welcome. Add a native Squarespace Form Block below this introduction to receive submissions.</p></section>';
}

function footerSocialLinks() {
  const socials = [
    [
      "Facebook",
      "https://www.facebook.com/p/Hope-Community-Church-Elyria-61591189633341/",
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="12" fill="#1877f2"></circle><path d="M13.4 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2v3.1h2.7v8z" fill="#fff"></path></svg>',
    ],
    [
      "Instagram",
      "https://www.instagram.com/hopeelyria/",
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="1" y="1" width="22" height="22" rx="6" fill="#e4405f"></rect><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#fff" stroke-width="1.8"></rect><circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="1.8"></circle><circle cx="17.1" cy="6.9" r="1.1" fill="#fff"></circle></svg>',
    ],
    [
      "YouTube",
      "https://www.youtube.com/@HopeElyria",
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="1.5" y="4" width="21" height="16" rx="5" fill="#ff0033"></rect><path d="m10 8 6 4-6 4z" fill="#fff"></path></svg>',
    ],
    [
      "Spotify",
      spotifyPodcastsUrl,
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" fill="#1db954"></circle><path d="M6.2 9.2c3.9-1.2 8.3-.6 11.5 1.2M7 12.1c3.1-.9 6.8-.4 9.4 1M7.8 14.9c2.4-.7 5.2-.3 7.4.9" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="1.5"></path></svg>',
    ],
    [
      "Apple Podcasts",
      applePodcastsUrl,
      applePodcastsIcon,
    ],
  ];

  return socials
    .map(
      ([name, url, icon]) =>
        '<a href="' +
        url +
        '" target="_blank" rel="noopener noreferrer" aria-label="Follow us on ' +
        name +
        '"><span class="hope-footer-social-icon">' +
        icon +
        '</span><span>' +
        name +
        "</span></a>",
    )
    .join("");
}

export function footer() {
  const footerPages = [
    ["About Us", pageHref("about-us")],
    ["Our Beliefs", pageHref("our-beliefs")],
    ["Pastors and Staff", pageHref("pastors-and-staff")],
    ["Ministries", pageHref("ministries")],
    ["Community Service", pageHref("community-service")],
    ["Paradise Kids", pageHref("childrens-ministry")],
    ["Paradise Teens", pageHref("paradise-teens")],
    ["Events", pageHref("events")],
    ["Watch & Listen", pageHref("sermons")],
    ["Weekly Bulletin", pageHref("weekly-bulletin")],
    ["Prayer Requests", pageHref("prayer-requests")],
    ["Contact Us", pageHref("contact-us")],
  ];
  const links = footerPages
    .map((item) => '<li><a href="' + item[1] + '">' + item[0] + "</a></li>")
    .join("");
  return (
    '<footer class="hope-footer"><div class="hope-footer-top"><div class="hope-footer-brand"><a class="hope-footer-wordmark" href="/">Hope <span>Community Church Elyria</span></a><p>Love first.</p><p class="hope-footer-social-heading">Follow Us</p><nav class="hope-footer-social" aria-label="Follow us online">' +
    footerSocialLinks() +
    '</nav></div><div><p class="hope-footer-heading">Explore</p><ul>' +
    links +
    '</ul></div><div class="hope-footer-contact"><p class="hope-footer-heading">Visit or get in touch</p><address>312 3rd St<br>Elyria, OH 44035</address><a href="tel:+14403226622">(440) 322-6622</a><a href="mailto:church@hopeelyria.org">church@hopeelyria.org</a><p>Office: Monday–Thursday, 8 AM–4 PM</p></div></div><div class="hope-footer-bottom"><span>© <span data-year></span> Hope Community Church Elyria</span><a href="' +
    pageHref("online-giving") +
    '">Online giving</a></div></footer>'
  );
}

function placeholderPanel(title, body, action = "") {
  return (
    '<div class="hope-empty-state"><span class="hope-empty-icon" aria-hidden="true">✦</span><div><p class="hope-card-kicker">Details pending confirmation</p><h3>' +
    title +
    "</h3><p>" +
    body +
    "</p>" +
    action +
    "</div></div>"
  );
}

function homePage() {
  return (
    '<main id="main-content" class="hope-home">' +
    homeHero() +
    serviceTimes({ includeLatestVideos: true }) +
    locationBlock() +
    eventsTeaser() +
    "</main>"
  );
}

export function umcHeritageSection() {
  return `<section class="hope-umc-heritage" aria-labelledby="hope-umc-heritage-title">
    <div class="hope-umc-heritage-copy">
      <p class="hope-eyebrow">Our United Methodist roots</p>
      <h2 id="hope-umc-heritage-title">Open hearts. Open minds. Open doors.</h2>
      <p>Hope is part of the worldwide United Methodist Church. Our Wesleyan tradition reaches back to John Wesley and the 18th-century Methodist movement, with an emphasis on God’s grace and a faith lived out through love and service.</p>
      <p>We share the United Methodist mission to make disciples of Jesus Christ for the transformation of the world. In Elyria, we live that calling through worship, care, and service to our neighbors.</p>
      <a class="hope-text-link" href="https://www.umc.org/en/rethink-church/topics/questioning/what-is-a-united-methodist" target="_blank" rel="noopener noreferrer">Learn about the United Methodist Church <span aria-hidden="true">&nearr;</span></a>
    </div>
    <article class="hope-umc-video-card">
      <div class="hope-umc-video-frame">
        <iframe src="https://www.youtube-nocookie.com/embed/r3GaX0S_BQM?rel=0" title="Understanding our spiritual goal as United Methodists" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <p class="hope-card-kicker">A United Methodist perspective</p>
      <h3>Faith in action</h3>
      <a class="hope-text-link" href="https://www.umc.org/en/content/we-are-the-church-together-lets-beumc" target="_blank" rel="noopener noreferrer">We are the church. Together. <span aria-hidden="true">&nearr;</span></a>
    </article>
  </section>`;
}

function aboutContent() {
  return (
    '<section class="hope-section hope-prose-section">' +
    sectionHeading(
      "Who we are",
      "Cultivating faith and community impact",
      "We are a United Methodist community in the heart of Elyria, committed to faith, community, and service.",
    ) +
    '<div class="hope-about-story"><article><p><strong>Our purpose</strong>We help people connect with God, one another, and their community. Our mission is to love God and serve people.</p></article><article><p><strong>Our welcome</strong>As an affirming congregation, we welcome people from all walks of life. We are committed to authentic worship, meaningful relationships, compassionate service, and spiritual growth.</p></article></div>' +
    umcHeritageSection() +
    communityPhotoGallery() +
    '<div class="hope-inline-links"><a href="' +
    pageHref("our-beliefs") +
    '">Our beliefs</a><a href="' +
    pageHref("ministries") +
    '">Explore ministries</a><a href="' +
    pageHref("pastors-and-staff") +
    '">Meet our team</a></div>' +
    youtubeStreamsCard() +
    "</section>"
  );
}

function pageSpecificContent(slug) {
  if (Object.hasOwn(ministryPages, slug)) return ministryPage(ministryPages[slug]);
  if (Object.hasOwn(carePageCards, slug)) return careInformationPage(carePageCards[slug]);

  switch (slug) {
    case "plan-your-visit":
      return (
        '<section class="hope-section hope-prose-section">' +
        serviceTimes({ onVisitPage: true }) +
        faqSection() +
        demoForm("visit") +
        "</section>"
      );
    case "about-us":
      return aboutContent();
    case "our-beliefs":
      return (
        '<section class="hope-section hope-prose-section">' +
        sectionHeading(
          "What guides us",
          "A community shaped by love",
          "We believe every person is created in the image of God and deeply loved.",
        ) +
        informationCardGrid(beliefCards, { columns: 3, label: "Our values" }) +
        placeholderPanel(
          "Full statement of beliefs",
          "The church’s full statement of beliefs will be added after the ministry team confirms the approved wording.",
        ) +
        "</section>"
      );
    case "pastors-and-staff":
      return staffDirectory();
    case "ministries":
      return (
        '<section class="hope-section hope-prose-section">' +
        sectionHeading(
          "Find your place",
          "A place to worship, grow, and serve",
          "We seek to meet people where they are and help them build meaningful relationships.",
        ) +
        ministryCards() +
        "</section>"
      );

    case "events":
      return (
        '<section class="hope-section hope-prose-section">' +
        sectionHeading(
          "Life together",
          "Upcoming / Past Events",
          "Browse gatherings, celebrations, and ways to serve our community.",
        ) +
        eventCards() +
        '<p class="hope-center-link"><a href="mailto:church@hopeelyria.org">Questions about an event? Contact the church office.</a></p></section>'
      );

    case "sermons":
      return (
        '<section class="hope-section hope-prose-section hope-media-page"><section class="hope-media-group hope-media-watch" aria-label="Watch worship">' +
        sectionHeading(
          "Watch worship",
          "Recent services and sermons",
          "Watch a recent Sunday service or browse the worship streams.",
        ) +
        latestServiceVideoGrid() +
        '<nav class="hope-service-media-links hope-media-stream-link" aria-label="More worship videos"><a class="hope-text-link" href="' +
        youtubeStreamsUrl +
        '" target="_blank" rel="noopener noreferrer">Browse all streams <span aria-hidden="true">&nearr;</span></a></nav>' +
        '</section><section class="hope-media-group hope-media-podcasts" aria-label="Podcasts">' +
        sectionHeading(
          "Listen",
          "Podcasts",
          "Conversations, church stories, and updates from our community, available on your preferred platform.",
        ) +
        podcastPlatformLinks() +
        "</section>" +
        "</section>"
      );
    case "online-giving":
      return (
        '<section class="hope-section hope-prose-section hope-giving-page">' +
        givingIntroduction() +
        givingOptions() +
        '<p class="hope-center-link"><a href="mailto:church@hopeelyria.org">Questions? Contact the church office</a></p></section>'
      );

    case "prayer-requests":
      return (
        '<section class="hope-section hope-prose-section">' +
        sectionHeading(
          "You are not alone",
          "We would be honored to pray with you",
          "Share only what you are comfortable sharing. This local preview does not send or store your request.",
        ) +
        demoForm("prayer") +
        "</section>"
      );
    case "weekly-bulletin":
      return (
        '<section class="hope-section hope-prose-section">' +
        sectionHeading(
          "This week",
          "Weekly bulletin",
          "Service notes, church news, and ways to take part in the life of the congregation.",
        ) +
        placeholderPanel(
          "Current bulletin link pending",
          "The current PDF or bulletin collection will be connected when the church confirms its preferred publication link.",
        ) +
        '<p class="hope-center-link"><a href="mailto:church@hopeelyria.org">Ask the church office for this week’s bulletin</a></p></section>'
      );
    case "contact-us":
      return (
        '<section class="hope-section hope-prose-section">' +
        demoForm("contact") +
        "</section>"
      );
    default:
      return (
        '<section class="hope-section hope-prose-section">' +
        placeholderPanel(
          "Page details coming soon",
          "This section will be updated with confirmed church information.",
        ) +
        "</section>"
      );
  }
}

function careInformationPage({ eyebrow, title, copy, photo, contact }) {
  return `<section class="hope-section hope-prose-section hope-care-page">
    ${sectionHeading(eyebrow, title, copy)}
    ${careContactCard({ photo, ...contact })}
    <p class="hope-center-link"><a href="${pageHref("prayer-requests")}">
      Share a prayer request <span aria-hidden="true">&rarr;</span>
    </a></p>
  </section>`;
}

function interiorPage(slug) {
  const page = pageContent[slug] ?? pageContent["about-us"];
  const isPlanYourVisit = slug === "plan-your-visit";
  const heroImage = page.image
    ? '<img class="hope-page-hero-poster" src="' +
      escapeHtml(page.image) +
      '" alt="' +
      escapeHtml(page.imageAlt) +
      '" loading="eager" fetchpriority="high">'
    : "";
  const heroCredit = page.imageSource && page.imageCredit
    ? '<a class="hope-page-hero-credit" href="' +
      escapeHtml(page.imageSource) +
      '" target="_blank" rel="noopener noreferrer">Photo: ' +
      escapeHtml(page.imageCredit) +
      ' / Pexels</a>'
    : "";
  const heroCopy =
    '<div class="hope-page-hero-inner"><p class="hope-eyebrow">' +
    page.eyebrow +
    '</p><h1 id="hope-page-title">' +
    page.title +
    "</h1><p>" +
    page.intro +
    "</p></div>";
  const hero = isPlanYourVisit
    ? '<section class="hope-page-hero hope-plan-hero" aria-labelledby="hope-page-title">' +
      heroImage +
      heroCopy +
      '<aside class="hope-plan-location" aria-label="Hope Community Church location and contact">' +
      locationDetailsCard({ compact: true }) +
      "</aside></section>"
    : '<section class="hope-page-hero" aria-labelledby="hope-page-title">' +
      heroCopy +
      heroImage +
      heroCredit +
      "</section>";
  return (
    '<main id="main-content" class="hope-interior">' + hero + pageSpecificContent(slug) + "</main>"
  );
}

export function renderSite(slug = "home", { eventSlug } = {}) {
  const main =
    slug === "home"
      ? homePage()
      : slug === "event-detail"
        ? eventDetailPage(eventSlug)
        : interiorPage(slug);
  return (
    '<a class="hope-skip-link" href="#main-content">Skip to content</a><div class="hope-site">' +
    announcement() +
    header(slug) +
    main +
    footer() +
    "</div>"
  );
}

export const exportableComponents = [
  {
    name: "announcement",
    label: "Announcement banner",
    markup: announcement,
    css: "components/announcement.css",
    native:
      "Squarespace announcement bars are a good native option for frequently changed notices.",
  },
  {
    name: "header",
    label: "Accessible header and navigation",
    markup: header,
    css: "components/header.css",
    js: "header-injection.js",
    native:
      "Use native Squarespace site navigation when possible; this snippet is for the custom branded treatment.",
  },
  {
    name: "homepage-hero",
    label: "Homepage welcome hero",
    markup: homeHero,
    css: "components/hero.css",
    js: "hero-background-video.js",
    native:
      "Use native text blocks for the welcome copy and a native video or image block for the right-side media. Set the church exterior as the video's poster image. The optional injection file powers the local HLS preview.",
  },
  {
    name: "community-photo-gallery",
    label: "Hope community photo gallery",
    markup: communityPhotoGallery,
    css: "components/photo-gallery.css",
    native:
      "Use native Squarespace Gallery or Image Blocks when staff need to manage the photos and captions.",
  },
  {
    name: "united-methodist-heritage",
    label: "United Methodist heritage",
    markup: umcHeritageSection,
    css: "components/umc-heritage.css",
    native:
      "Use a native Video Block, heading, text, and link blocks for an editable introduction to United Methodist history and mission.",
  },
  {
    name: "service-times",
    label: "Sunday service times",
    markup: () => serviceTimes({ includeLatestVideos: true }),
    css: "components/services.css",
    native:
      "Service video embeds refresh from Hope's public YouTube feed before local dev, build, and Squarespace export. Squarespace uses the exported video snapshot; native text and Video Blocks are available if staff prefer manual updates.",
  },
  {
    name: "upcoming-events",
    label: "Upcoming events",
    markup: () => eventsTeaser({ includeTestEvents: false }),
    css: "components/event-carousel.css",
    js: "event-carousel.js",
    native: "Prefer an Events collection with a Summary Block for automatically updated events.",
  },
  {
    name: "event-cards",
    label: "Hope event cards",
    markup: () => eventCards({ includeTestEvents: false }),
    css: "components/event-carousel.css",
    js: "event-carousel.js",
    native:
      "Use a native Squarespace Events collection or Summary Block so event dates and listings stay editable and current.",
  },
  {
    name: "event-detail",
    label: "Reusable event detail page",
    markup: eventDetailTemplate,
    css: "components/event-detail.css",
    native:
      "Duplicate a Squarespace page for each event and replace the poster, event copy, date, time, venue, registration, and directions. Native Events pages are another good option when available.",
  },
  {
    name: "ministry-feature-cards",
    label: "Ministry and events feature cards",
    markup: ministryCards,
    css: "components/cards.css",
    native:
      "Use native image, text, and button blocks when staff need to edit these destination cards.",
  },
  {
    name: "latest-service-videos",
    label: "Latest 9:45 AM and 11:15 AM services",
    markup: latestServiceVideoGrid,
    css: "components/services.css",
    native:
      "Use two native Squarespace Video or YouTube blocks, labeled 9:45 AM and 11:15 AM, when staff prefer to update each recording manually.",
  },
  {
    name: "latest-sermon",
    label: "Latest sermon",
    markup: sermonTeaser,
    css: "components/sermon-teaser.css",
    native:
      "This component embeds Hope's selected livestream in a YouTube player and includes a direct watch link. Update its video ID when a new stream is published, or use a native Video Block to select a fixed video.",
  },
  {
    name: "podcast-platforms",
    label: "Podcast platform links",
    markup: podcastPlatformLinks,
    css: "components/podcast-platforms.css",
    native:
      "Use native Squarespace Button Blocks for each platform so staff can update the listening links without code.",
  },
  {
    name: "youtube-streams",
    label: "This Is Us YouTube card",
    markup: youtubeStreamsCard,
    css: "components/youtube-streams.css",
    native:
      "This card embeds Hope's selected livestream and links to its YouTube watch page and streams channel. Update its video ID when a new stream is published, or use a native Video Block to select a fixed video. Keep podcast platform links in the separate Listen section on the Watch & Listen page.",
  },
  {
    name: "paradise-kids",
    label: "Paradise Kids",
    markup: kidsTeaser,
    css: "components/ministries.css",
    native: "Use native image and text blocks when the ministry team needs to edit copy.",
  },
  {
    name: "staff-directory",
    label: "Pastors and staff directory",
    markup: staffDirectory,
    css: "components/staff.css",
    native:
      "Create one Squarespace profile group per staff member with their portrait, title, short bio, and email button.",
  },
  {
    name: "community-outreach",
    label: "Community outreach",
    markup: outreachTeaser,
    css: "components/ministries.css",
    native:
      "Native text, image, and button blocks are recommended for evolving service opportunities.",
  },
  {
    name: "giving-introduction",
    label: "Giving introduction",
    markup: givingIntroduction,
    css: "components/resources.css",
    native:
      "Use a native image block, heading, and text block so church staff can update the photo and generosity message.",
  },
  {
    name: "giving-options",
    label: "Online and text giving options",
    markup: givingOptions,
    css: "components/cards.css",
    native:
      "Use two native Squarespace Button Blocks for the secure online giving link and text message option so staff can edit the destinations. Keep the number 833-756-0325 visible on the text button.",
  },
  {
    name: "location-contact",
    label: "Location and contact",
    markup: locationBlock,
    css: "components/location.css",
    native: "Native address, map, and contact blocks are easier for staff to maintain.",
  },
  {
    name: "frequently-asked-questions",
    label: "Frequently asked questions",
    markup: faqSection,
    css: "components/faq.css",
    native: "Use native accordion blocks if available in the selected Squarespace template.",
  },
  {
    name: "form-introduction",
    label: "Form introduction",
    markup: formIntro,
    css: "components/form.css",
    native:
      "Add a Squarespace Form Block immediately below this introduction. Local demo forms are not exported and do not send data.",
  },
  {
    name: "site-footer",
    label: "Site footer",
    markup: footer,
    css: "components/footer.css",
    native: "Use native footer navigation and text blocks for editable contact information.",
  },
];
