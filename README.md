# Bujinkan Shizen Dojo

This is a standalone Hugo project for the domain root. Extract into a fresh directory to avoid loading templates from the earlier design. Use Hugo 0.172.4.

From this directory, run `hugo server` and open http://localhost:1313/. If you keep the Windows executable in a hugo subdirectory, run `.\hugo\hugo.exe server`. Build with `hugo` and publish only public/.

## Editing

- content/_index.md is the homepage. Each other .md file corresponds to the original .html URL. Preserve the front matter and edit text between the HTML tags. The HTML in Markdown retains the original formatting. Only use trusted content.
- layouts/partials/header.html, mobile.html and footer.html hold the shared banner, desktop and mobile menus and footer. Update both menus when changing navigation.
- Training times appear in the shared footer and training page, as on the source site. Edit both when they change.
- static/media contains the photographs, logos, QR image and policy PDFs. data/slides.json lists slideshow filenames in order.
- static/css contains the original style rules and fonts plus local controls. static/controls.js handles menus, slides and lightboxes.
- The maps use the same coordinates directly through Google Maps. YouTube embeds, social links and the Jotform portal need internet access. Weebly account and tracking scripts are omitted. Confirm rights to self-host the original theme and fonts before publishing.
