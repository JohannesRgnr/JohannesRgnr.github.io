# johannesregnier.com

Personal site. Plain HTML and CSS, no build step. `player.js` loads a Vimeo, YouTube or SoundCloud player only when a visitor presses play; nothing else comes from outside.

- `index.html`: home page and bio.
- `works/`, `code/`, `spatial/`, `teaching/`, `writing/` (Publications), `privacy/`: one `index.html` per page.
- To add a work, copy an `<article class="work">` block in `works/index.html`.
- The menu and footer are repeated in each page, so change them in all seven.
- `style.css`: colours and type are set at the top.
- `theme.js`: light/dark switch. The dark colours are in `style.css` under `data-theme=dark`.
- `mail.js`: builds the email link in the footer, to keep the address out of the page source.
- Each page has a Content-Security-Policy that blocks everything from outside except the three players. A new embed service must be added to `frame-src` in it.
- `404.html`, `redirect.js`: send links from the old site to the matching page.

To preview locally, run `python3 -m http.server` here and open http://localhost:8000.
