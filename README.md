# Bujinkan Shizen Dojo

Run these commands from the directory containing config.toml. Tested with Hugo 0.111.3. No external theme, npm or database required.

    hugo server --disableFastRender

Visit http://localhost:1313/ and edit a Markdown file to see the change. Use hugo server -D to preview drafts. The preview folder contains two local screenshots.

## Editing

- content/_index.md controls the homepage title, introduction and first-class text. Keep the YAML between the two lines of three hyphens.
- content/*.md contains pages. Preserve the url fields for existing links and the filenames for photo collections.
- data/dojo.yaml holds venues, fees, phone, portal and hero filename. Keep phone in UK local format with initial 0. Update the hero alt text in layouts/partials/shell.html when replacing the photo.
- Copy content/events/example.md under another name in that folder. Set date to the publication date and when to the displayed seminar date. Set expiryDate including the time zone or remove it. Set draft to false. Events disappear on the first rebuild after expiry. The list shows the full Markdown body.
- Add photos to static/media and add filenames to data/albums.json in display order. Use commas between entries. Each photo opens at full size. Gallery labels and group order live in the same file.
- Policies live in static/media. Replace a PDF using its existing filename to keep both the footer and corresponding page working.
- static/style.css contains colours at the top and mobile rules at the end. layouts/partials/shell.html contains shared markup. The small entry templates cover both newer and older Hugo layout conventions.

## Publishing

Run hugo --minify and upload only the contents of public/ to the web root. Serve from the domain root, with HTTPS. Generate into a fresh empty directory for each deployment so deleted files do not persist. For a different hostname change baseURL in config.toml.

This is a starter. Home, training and contact copy has been shortened. Review the imported biographies and Bujinkan text, prices, photos and policies before launch. Existing public Weebly photographs and documents are local copies. Check permissions and metadata before republishing. The contact page links directly to Jotform. No Weebly scripts or generated imagery are used.
