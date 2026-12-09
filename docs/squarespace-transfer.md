# Squarespace DEV and PROD transfer

## Prepare the local snippets

1. Install dependencies, run npm run build, then run npm run export:squarespace.
2. Review the Squarespace code-block manifest, HTML and CSS pairs, and the component notes.
3. Replace labeled placeholders. Upload approved photos to Squarespace and use the resulting asset URL.
4. Confirm all paths in squarespace/routes.json against the actual DEV page slugs.

## Back up before editing Squarespace

1. In Squarespace DEV, copy the current Custom CSS into a dated local backup file.
2. Copy each existing Code Injection area into a dated local backup file. Keep private keys or credentials out of exported snippets and Git.
3. Record the current page list and relevant block layout, or duplicate the DEV site if that workflow is available.

## Apply and review in DEV

1. Add `squarespace/custom-css/shared.css` once in Design → Custom CSS. Add each component's CSS below it, and place the component HTML in a Squarespace Code Block.
2. Add optional JavaScript only when the manifest includes a code-injection file. The header menu script uses delegated events and does not need page-specific setup.
3. Prefer native Squarespace blocks for events, video, giving, forms, and regularly edited content. Replace local demo forms with native Form Blocks.
4. Test desktop, tablet, and mobile layouts; keyboard navigation; page links; form delivery; event/video links; contact details; and image loading.
5. Resolve all placeholder labels and review content with the church before promoting the change.

## Promote to PROD and roll back

1. Back up PROD Custom CSS, Code Injection, and affected page layouts using the same steps.
2. Copy the exact approved snippets from DEV to PROD. This project has no automatic deployment or production credentials.
3. Verify the live page at desktop and mobile widths after publishing.
4. To roll back, restore the saved CSS and Code Injection, then restore the prior page blocks or the duplicate/version available in Squarespace.

## Optional versioned asset hosting

GitHub plus Cloudflare Pages can serve versioned CSS or JavaScript if a later project needs shared assets. Keep the exported snippets usable without that service, use immutable versioned URLs, and test each release on DEV before updating PROD.
