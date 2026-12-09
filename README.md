# Hope Community Church website

This repository contains the Hope Community Church Elyria website. React provides the app shell and reusable UI components; Vite runs the local preview and builds the static files published on GitHub Pages.

## Run locally

Install Node.js 22.12+ or 24.x, then run:

```sh
npm install
npm run dev
```

Open <http://127.0.0.1:5173>. Build the static site with `npm run build` and preview that build with `npm run preview`.

The service video updater runs before development and builds. Run `npm run update:youtube` to refresh the video IDs manually. It reads Hope's public YouTube feed and needs no API key or custom backend.

## Publishing

Pushing to the `master` branch runs the workflow in `.github/workflows/pages.yml`. GitHub Actions builds the site with the repository-aware base path and publishes `dist/` to GitHub Pages. A repository named `<owner>.github.io` uses the root path; other repositories use `/<repository>/`.

## Shared components and content

Reusable React components are in `src/components/react-components.jsx`. The existing page templates use a small static-markup adapter in `src/components/render-react.js` to reuse those components without changing the current layouts and navigation all at once. New and changed UI should use the React components; the remaining page templates can move to JSX as they are revised.

- `src/data/` contains service times, contact details, ministry content, and the event and staff lists managed in Pages CMS.
- `src/pages/content.js` defines page titles, introductions, and header images.
- `src/styles/` contains the site-wide and component styles.
- `src/assets/` contains the church logos, photos, and event images.
- `pages/` contains Vite HTML entry points for the website routes.

Use Pages CMS to edit [events](docs/events-cms.md), staff, and the weekly bulletin. The event records in `src/data/events.json` drive both the event cards and detail pages.

In **Staff**, add or edit a profile, drag it into the order you want, and save. Only the name and role are required. A missing portrait uses the person icon, and a missing email directs visitors to the church office. The staff records are in `src/data/staff.json`.

In **Weekly Bulletin**, add an item for each issue. Pick its date, upload or select the PDF, and save. The website previews the newest issue and lists the older ones under **Past bulletins**. Use filenames that include the date so staff can tell the PDFs apart in the media library.

## Current limits

Plan Your Visit, Contact, and Prayer Request forms are preview-only and do not send or store information. The site has no application backend. Online giving opens Hope's Vanco portal; Text to Give opens an SMS link to 833-756-0325.

The event listings are a static snapshot and need updates as gatherings are announced. Church facts that still need confirmation are identified in `docs/content-and-assets.md`.
