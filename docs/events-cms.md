# Manage events with Pages CMS

Pages CMS gives church admins a form for event updates. It edits files in the GitHub repository, and the existing GitHub Pages workflow rebuilds the site after each commit to `master`.

## One-time setup

1. Commit and push `.pages.yml`, `src/data/events.json`, and the related code changes to GitHub.
2. Open [Pages CMS](https://app.pagescms.org/) and sign in with GitHub.
3. Add the `nagelb146/Hope` repository as a project and select the `master` branch.
4. Open **Events** in the sidebar. Existing events should appear as editable entries.

Pages CMS reads `.pages.yml` from the repository root. The config exposes event details and the event poster picker. Poster uploads are saved in `src/assets/images` and referenced on the site from `/images/`.

## Add an event

1. In **Events**, add an item to the event list.
2. Enter the event name and use the picker to choose the start date and time as it will be in Elyria. Add an end date and time if you know it.
3. Write a short description and upload a poster or photo. If the poster has details that are missing from the event description, add them in **Poster description**.
4. Add a venue, address, or registration link if needed. Enter the address as text to add a Google Maps directions link. For a landmark like Ely Square, enter the name as the venue and the city and state as the address. Paste the full registration link and open it in a private browser window to confirm visitors can sign up.
5. Drag events into the order you want them to appear. The homepage and Events page both use this order.
6. Save when the event is ready to share. GitHub Actions will publish it to the site after the build succeeds.

Pages CMS saves each update as a Git commit; it does not publish independently or store a separate event database. See the [Pages CMS quick start](https://pagescms.org/docs/quick-start/) and [how publishing works](https://pagescms.org/docs/how-it-works/) for its GitHub workflow and editor access.
