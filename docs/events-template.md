# Event pages

The homepage, Events page, and event detail page use the same records in `src/data/events.json`. Use [Pages CMS](events-cms.md) to edit events through a form.

## Add or update an event locally

1. Add a record with `title`, `startsAt`, `description`, and `image`. Enter times in Eastern time, using a value such as `2026-12-24T17:30`. Add `endsAt` in the same format when known.
2. Add the photo to `src/assets/images` and set `image` to its `/images/` path. Set `imageAlt` if the poster adds information the event text does not cover.
3. Add `location`, `address`, or `registrationUrl` as needed.
4. Open the event from the Events page. The link comes from the title and start time, or from the record's `slug` if one is set.
