# johannesregnier.com

Personal site. Plain HTML and CSS, no build step. `player.js` loads a Vimeo, YouTube or SoundCloud player only when a visitor presses play; nothing else comes from outside.

- `index.html`: home page and bio.
- `works/`, `code/`, `spatial/`, `teaching/`, `writing/` (Publications): one `index.html` per page.
- To add a work, copy an `<article class="work">` block in `works/index.html`.
- The menu and footer are repeated in each page, so change them in all six.
- `style.css`: colours and type are set at the top.
- `theme.js`: light/dark switch. The dark colours are in `style.css` under `data-theme=dark`.
- `mail.js`: builds the email link in the footer, to keep the address out of the page source.
- `404.html`: sends links from the old site to the matching page.

To preview locally, run `python3 -m http.server` here and open http://localhost:8000.
