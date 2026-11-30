# netbr3ak.github.io

The personal profile page of Szymon Jędryczko, in English (`docs/index.html`) and Polish (`docs/pl/index.html`).
Static HTML with one shared stylesheet: no build step, no JavaScript, no font files and no requests to other sites. The motion is CSS only (entrance, scroll-driven rules and a reading progress bar inside `@supports (animation-timeline: view())`); motion also runs when the system asks for reduced motion (owner rule, 2026-11-30), on every device and width.

Status: published at https://netbr3ak.github.io/ (English) and https://netbr3ak.github.io/pl/ (Polish).
GitHub Pages publishes branch `main`, folder `/docs`; only the files in `docs/` become pages, and the folder name is not part of any URL.

## Files

| File | Purpose |
|---|---|
| `docs/index.html`, `docs/pl/index.html` | The two pages, with head tags and JSON-LD (ProfilePage with a Person) |
| `docs/style.css` | Layout, type, the light and dark colour schemes (same ink and paper palette as szymonjedryczko.vercel.app) the CSS motion, the teal accent (links on hover and focus, the proof numbers, one detail per figure), the three photo bands (opened from the left edge and drifting with the scroll inside `@supports (animation-timeline: view())`, a slow drift loop elsewhere) and the three looping figures of "What I build" (inline SVG in the pages: built by the scroll with a sticky pause inside `@supports (animation-timeline: view())`, 11 s CSS loops elsewhere, the finished frame is the base style for a browser without animation), the ten 3.5 to 9 s glyph loops of the project rows and the git graphs of the open-source rows (drawn by scroll inside `@supports (animation-timeline: view())`, finished drawing elsewhere) |
| `docs/media/` | The square portrait (AVIF 400 and 800 px, JPEG 400 px fallback made from the 640 px original) and the three photo bands `brutal-<n>-<width>` (AVIF and WebP at 640, 1280 and 1920 px, cropped to 2.6:1) |
| `docs/og.png`, `docs/pl/og.png` | Share cards, 1200 x 630 px: screenshots of `checks/og.html` and `checks/og-pl.html` |
| `docs/404.html`, `docs/robots.txt`, `docs/sitemap.xml`, `docs/favicon.svg`, `docs/.nojekyll` | GitHub Pages files |
| `docs/google6fb784815f11aa0c.html`, `docs/BingSiteAuth.xml`, `docs/3d53a8cc08d3abffad6d6ceef8a53419.txt` | Ownership files for Google Search Console, Bing Webmaster Tools and IndexNow; deleting one ends that verification |
| `checks/text/en.md`, `checks/text/pl.md` | The accepted page text; the visible text of each page must equal it word for word, apart from the language switch label; the text of each figure (title, SVG text, caption) comes before its item paragraph, as in the markup |

## Checks

Static checks, any machine with Python 3, from the repository root:

```sh
python3 -I checks/check.py
```

It prints one line per problem and exits 1, or prints `ok` and exits 0. It covers the headings, title and description lengths, canonical and hreflang links, JSON-LD (every block must parse), the page text word by word, the links in `main` in order with their targets, `http://` links, resources from other sites, em dashes, `llms.txt`, the size of both share cards and a contrast of at least 4.5:1 for the accent on every surface it meets.

Browser checks need a Linux machine with three tools: Playwright and `@axe-core/playwright` on `NODE_PATH`, and `html-validate` on `PATH`. From the repository root:

```sh
NODE_PATH=<node_modules folder> PATH=<node_modules folder>/.bin:$PATH sh checks/browser.sh
```

`checks/browser.sh` serves `docs/` on a local port assigned to that run and runs html-validate on the three pages, then `checks/browser.cjs`: axe in the light and dark schemes at 1280 and 375 px, console errors, requests to other sites, sideways scrolling at 320 and 375 px and at a 200% default font size at 1280 and 375 px, the fonts used for the name and the intro, and a Tab order equal to the DOM order of the links in both schemes. It writes screenshots to `test-results/frames/` and the share cards to `test-results/og/og.png` and `test-results/og/og-pl.png`. Copy them over `docs/og.png` and `docs/pl/og.png` after a change to `checks/og.html`, `checks/og-pl.html` or to the name and role styles.

## Credits

| Image | Source |
|---|---|
| Portrait (`docs/media/portrait-2026-*.avif`, `docs/media/szymon-jedryczko-2026-*.jpg`) | The owner's own photograph |
| Photo band 51 (`docs/media/brutal-51-*`), concrete block facade with a teal sky | Steve Pancrate, [Pexels photo 4328662](https://www.pexels.com/photo/4328662/), Pexels licence (free use) |
| Photo band 37 (`docs/media/brutal-37-*`), stacked rust balconies | Darya Grey_Owl, [Pexels photo 18718391](https://www.pexels.com/photo/18718391/), Pexels licence (free use) |
| Photo band 47 (`docs/media/brutal-47-*`), concrete edge with a window and blue sky | Prajwal Gowda, [Pexels photo 34901641](https://www.pexels.com/photo/34901641/), Pexels licence (free use) |
