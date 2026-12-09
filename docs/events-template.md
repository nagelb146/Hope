# Event pages

The Events page and homepage cards use the event data in `src/data/events.js`. Each card opens the local reusable page at `pages/event-detail.html?event=<slug>`, so the details stay in this project rather than sending visitors to the current production website.

## Add or update an event locally

1. Add a new object to `churchEvents` in `src/data/events.js`.
2. Give it a unique URL-safe `slug`, such as `community-supper`.
3. Fill in `title`, `dateTime` (`YYYY-MM-DD`), `time`, and `description`.
4. Add the poster file to `src/assets/images` and set `image`, its dimensions, and descriptive `imageAlt` text.
5. Add `location`, `address`, and `directionsUrl` when confirmed. The venue and address become the directions link. For sign-ups, paste the event's form URL into `registrationUrl`; the page then shows a **Register here** button. Leave it blank when no registration form is needed. `registrationLabel` can customize the button wording.
6. Open `/pages/event-detail.html?event=community-supper`. The listing card is generated from the same object, including the event date and past/upcoming label.

The existing three records are examples taken from the event posters already in the project. Their dates have passed; replace or archive them as new gatherings are confirmed.

## Squarespace

Create one Squarespace page per event, using the event slug for the page URL (for example, `/events/community-supper`). Add a Code Block with `squarespace/code-blocks/event-detail.html`, replace its sample text and poster URL, and paste `squarespace/custom-css/event-detail.css` into Custom CSS. Remove the Register/RSVP or directions link when the event does not use it. The exported event-card links use `/events/<slug>` paths, so create pages with the matching slugs before publishing those cards.

A native Squarespace Events collection is also suitable when you want Squarespace to manage the event calendar and date-based archives. The custom detail block is useful when each event needs the same designed layout with manually entered details.
