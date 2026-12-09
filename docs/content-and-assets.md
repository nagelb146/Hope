# Content and asset notes

## Verified from Hope's public site

- Sunday contemporary worship: 9:45 AM.
- Sunday traditional worship: 11:15 AM.
- Paradise Kids serves children from birth through fifth grade during both services.
- Address: 312 3rd St, Elyria, OH 44035.
- Phone: (440) 322-6622.
- Email: church@hopeelyria.org.
- Hope describes itself as a United Methodist and affirming congregation, with a mission to love God and serve people.

The [Hope Events page](https://hopeelyria.org/events) listed these events when checked December 6, 2026: Festival of Lights (December 5), Volunteer Appreciation (November 30), and The Chosen S6:E1 Pre-Screening (November 13). All dates had passed. Cards are marked as past events and link to their detail pages; the local preview also links to the live calendar. This is a static snapshot. Use Squarespace's native Events collection or Summary Block for a live production calendar.

The homepage embeds the newest playable YouTube videos whose titles match each Sunday service time: 9:45 AM contemporary and 11:15 AM traditional. The November 29, 2026 9:45 AM upload currently appears in Hope's feed but fails in YouTube's embedded player, so the updater skips that ID and selects the next playable 9:45 AM video. The project reads Hope's public YouTube RSS feed before starting local dev, building, or exporting Squarespace snippets, and saves the matched video IDs in `src/data/youtube-services.js`. `npm run update:youtube` refreshes them manually. The single Watch & Listen page groups the newest 9:45 AM and 11:15 AM service videos under ‘Watch worship’ and podcast platforms under ‘Listen to Hope.’ The homepage links to Watch & Listen and Hope's [streams](https://www.youtube.com/@HopeElyria/streams). Squarespace exports are static snapshots; rerun the export and transfer the updated snippet when publishing newer videos. This uses no API key or custom backend.

Online giving uses Hope's supplied Vanco portal at https://secure.myvanco.com/YP3S/home. The Text to Give action opens a new SMS message to **833-756-0325** on devices that support SMS links.

## Photo and logo files

All twelve interior pages use the homepage's full-width photo-poster treatment in a compact header. The page-specific image paths and descriptive alt text live in src/pages/content.js; where no ministry-specific photo is available, the design uses a general Hope gathering or sanctuary photo.

The homepage hero uses the historic stone exterior photo from the [Elyria First UMC homepage](https://www.elyriafirstumc.org/). The About gallery uses the sanctuary worship photo from [Encounter](https://www.elyriafirstumc.org/encounter-c21kz), alongside current Hope photos from [hopeelyria.org](https://hopeelyria.org/). The former entrance photo was removed because it showed an outdated church sign. These local copies are stored in `src/assets/images/` and copied to `squarespace/assets/` by the export command. The Paradise Kids mark is from [the Kids page](https://hopeelyria.org/kids); the Community Service mark is from [the Outreach page](https://hopeelyria.org/outreach). Event posters are from the event listings above. Files are stored in `src/assets/images/` and copied to `squarespace/assets/` by the export command.

The header logo and palette follow the supplied Communications Handbook. The handbook names Inter as the primary typeface, Arial as the fallback, and uses bright blue `#58A5DB`, navy `#002360`, and gold `#F4BD19`. Staff names and portraits, the official belief statement, bulletin file, and social URLs still need confirmation.

The homepage hero keeps the church exterior as a still background image and uses Hope's 57-second Squarespace-hosted worship video in the right-side media frame. The exterior photo is also the video's poster, so it remains visible while the loop loads and for visitors who prefer reduced motion. The local preview uses the public HLS playlist and a pinned Hls.js loader for browsers without native HLS support. For the DEV and PROD Squarespace sites, use a native Video Block for the right-side loop and set the church exterior as its poster.

## Local preview behavior

Plan Your Visit, Contact, and Prayer Request forms only show a preview confirmation. They do not submit, store, or transmit information. Use Squarespace Form Blocks for real submissions. The local event cards and livestream selection are static content and need periodic refresh or native Squarespace blocks in production.
