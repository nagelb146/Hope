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
2. Enter an event URL name using lowercase words and hyphens, such as `summer-picnic`. This becomes the event's detail-page link, so keep it unique and avoid changing it after publishing.
3. Add the event name, date, start time, and the time text you want visitors to see. Enter the start time in 24-hour format (for example, `17:30`) so events sort in the right order.
4. Add a short description, accessible image description, and poster. Choose the poster shape that most closely matches the uploaded image.
5. Add the location, directions, and registration link if they apply. Leave optional fields blank when they do not apply.
6. Save the changes to `master`. GitHub Actions will build and publish the updated site.

Pages CMS saves each update as a Git commit; it does not publish independently or store a separate event database. See the [Pages CMS quick start](https://pagescms.org/docs/quick-start/) and [how publishing works](https://pagescms.org/docs/how-it-works/) for its GitHub workflow and editor access.
