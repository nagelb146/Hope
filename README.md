# Hope Community Church website

A local, static redesign preview for Hope Community Church in Elyria. The site uses HTML, CSS, and vanilla JavaScript. Vite is only used for local development and static builds; the exported Squarespace snippets do not require a framework runtime.

## Requirements

- Node.js 22.12+ or 24.x and npm.
- Git for local version control.
- Playwright’s Chromium browser for automated tests.

Vite’s current guide requires Node 20.19+ or 22.12+; Playwright’s current installation guide supports Node 22.x, 24.x, and 26.x. A maintained Node 22 or 24 release is recommended.

## Commands

`bash
npm install
npm run dev
npm run build
npm run preview
npm run test
npm run format
npm run export:squarespace
npx playwright install chromium
`

The local preview starts at http://127.0.0.1:5173. Run npm run build before npm run preview. Playwright starts the local Vite server automatically when tests run.

## Pages

The homepage and these page layouts are included: Plan Your Visit, About Us, Our Beliefs, Pastors and Staff, Ministries, Children’s Ministry, Events, Media, Online Giving, Prayer Requests, Weekly Bulletin, and Contact Us. The single Media page separates worship videos and sermons from podcast listening links.

Church-specific facts that could not be verified are labeled as placeholders. The Events section is a static snapshot of Hope's public listings checked December 6, 2026; all three listed dates have passed, and the local page links to Hope's live event calendar. Use a native Squarespace Events collection for current production listings. Staff roster, official belief statement, bulletin file, and social profiles still need confirmation. Online giving links to Hope's supplied Vanco portal, and Text to Give links to `sms:8337560325` (displayed as 833-756-0325).

The latest playable 9:45 AM and 11:15 AM worship videos appear under their matching service times on the homepage. `npm run dev` and `npm run build` refresh those video IDs from Hope's public YouTube RSS feed; `npm run update:youtube` refreshes them on demand. The updater skips the November 29 9:45 recording because its YouTube embed reports that the video is unavailable, and selects the next playable 9:45 recording. No API key or custom backend is used. A Squarespace export contains a static snapshot of the selected video IDs, so run `npm run export:squarespace` again and transfer the refreshed Code Block when updating the live Squarespace site. The homepage This Is Us player also follows the latest 11:15 AM video.

## Local forms

Plan Your Visit, Contact, and Prayer Request forms are preview-only. They prevent submission, clear entered fields, and show a notice that no information was sent or saved. They have no backend. Use native Squarespace Form Blocks for real production submissions.

## Squarespace workflow

Run npm run export:squarespace to generate standalone component HTML in squarespace/code-blocks, scoped CSS in squarespace/custom-css, optional code injection in squarespace/code-injection, a manifest, and installation notes. No deployment is attempted.

Review squarespace/routes.json against the DEV site's page slugs. The local browser icon uses the exact favicon from Hope's current site. The copy in `squarespace/assets/hope-favicon.ico` is included as a reference when matching the DEV site's browser icon. Upload the logo, photos, ministry marks, and event posters from squarespace/assets/. Replace the matching Squarespace asset URL tokens in the snippets. Prefer native Squarespace blocks for events, forms, giving, videos, and content that staff update regularly.

Back up existing Custom CSS and Code Injection before editing Squarespace. Test approved changes in DEV, then copy them manually to PROD. See docs/squarespace-transfer.md for the transfer and rollback process.

## Assets and brand

The homepage uses the historic stone exterior photo from Elyria First UMC's public website, fitted inside a compact landscape frame. The About page gallery combines current Hope photos with a sanctuary worship photo from elyriafirstumc.org; all gallery images use matching landscape frames. The ministry sections use Hope's Paradise Kids and Community Service logos. The Events page places the Hope church logo in the “Gather and grow” card and displays every event poster in a consistent image frame. Event cards use the current event posters and are marked past in the local snapshot. The Hope header logo and palette come from the supplied Communications Handbook; staff portraits remain omitted until approved photos are available.

The css/ and js/ Bootstrap files that were already in Church2 are preserved and not used by this redesign.

## Project layout

### Reusing information cards

Add a card object to a collection in `src/data/cards.js` or pass an array to `informationCardGrid` from `src/components/cards.js`. Each card uses the same responsive layout. Use `page` for an internal destination, `action.href` for a direct link, and optional `image`, `icon`, or `theme` fields for presentation.

```js
{ page: "events", title: "Gather and grow", kicker: "For everyone", theme: "blue" }
```

### Editing ministry pages

Edit a ministry entry in `src/data/ministries.js` to change its banner, logo or icon, introduction, programs, or contact copy. The Ministries directory uses the same logo and theme. Omit `programs` when a ministry has no schedule or program list to display.

### Folders

`text
src/pages/           Page copy and route definitions
src/components/      Shared vanilla HTML rendering
src/styles/          Local and component-scoped CSS
src/scripts/         Browser interactions
src/assets/          Church photos, logos, browser icon, event posters, and placeholders
pages/               Static Vite entry points
squarespace/         Export configuration and snippets
tests/               Playwright browser tests
docs/                Content and deployment notes
dist/                Generated static build output
`
