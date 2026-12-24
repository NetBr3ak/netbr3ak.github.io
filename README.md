# netbr3ak.github.io

The personal profile page of Szymon Jędryczko, in English (`docs/index.html`) and Polish (`docs/pl/index.html`).
Static HTML with one shared stylesheet and one small script: no build step, no font files and no requests to other sites. The page is the sibling of szymonjedryczko.vercel.app: white ground, ink, one azure accent, the same type scale and one axis at 40% of the content width. Both take their look from the author's email signature. There is one light theme, also on a dark system.

The opening repeats the signature: the name over the role, a grey line with a travelling light, then the portrait with the contacts beside it. The same light marks the start of every section. All motion is CSS; the script repeats the drawings. It runs on every device and width, also when the system asks for reduced motion (owner rule, 2026-11-30).

Published at https://netbr3ak.github.io/ (English) and https://netbr3ak.github.io/pl/ (Polish).
GitHub Pages publishes branch `main`, folder `/docs`; only the files in `docs/` become pages, and the folder name is not part of any URL.

## Drawings

The three drawings of "What I build" are the ones of szymonjedryczko.vercel.app (`src/Systems.tsx` and `src/systems.css` there), copied as static HTML and SVG. A question finds its passage and the answer names the page. A car and a van keep their numbers, and a table lists them. The same sentence is written one piece at a time and several pieces at once. Each part has its start time in `--at`. The base style is the finished picture, so a page without script shows the result. `docs/films.js` starts a drawing when it comes on screen, holds the result for 2.6 s and runs it again. The drawing is hidden from screen readers, and a hidden `figcaption` describes it.

The small drawings beside the open-source rows show the state of each contribution: a branch that returned to the main line, a branch that still waits, or a comment.

## Films

The eight projects and their order are the ones of szymonjedryczko.vercel.app, and the film files come from there. Seven show a recording of their interface, and BETON shows a drawing of one edit. Every film that shows at least one pixel plays, all at the same time, in a loop. The markup alone does this (`autoplay muted loop playsinline`). A click on a film opens its application: a link with the address of the name beside it covers the frame (owner, 24 December 2026). Nothing shows the position of a film. `docs/films.js` adds what markup cannot do:

- Enter or Space on a focused film stops only that one until it leaves the screen; nothing is stored,
- playback starts half a screen before the film arrives and rests further away and in a hidden tab,
- an animated AVIF shows the same recording when the browser refuses to play, for example on an iPhone in Low Power Mode.

## Files

| File | Purpose |
|---|---|
| `docs/index.html`, `docs/pl/index.html` | The two pages, with head tags and JSON-LD (ProfilePage with a Person) |
| `docs/style.css` | Colour tokens, layout, type and all CSS motion |
| `docs/films.js` | Behaviour of the films and the drawings, described above, and the mark of the active section in the bar |
| `docs/media/portrait-2026.avif` | The square portrait, 768 px, the same file as on szymonjedryczko.vercel.app |
| `docs/media/demo-<name>-<lang>-<shape>*` | One recording per project, language and shape. `wide` is 1152 px wide, twice the desktop frame; `tall` is the phone recording and plays below 36rem. Each has an AV1 file, an H.264 file for browsers without AV1, the first frame (WebP) and the animated AVIF. Voxmill differs: `wide` is 1280 px, `tall` is a square and has only H.264. A visitor with AV1 loads about 2.7 MB of wide or 2.8 MB of tall films |
| `docs/og.png`, `docs/pl/og.png` | Share cards, 1200 x 630 px: screenshots of `checks/og.html` and `checks/og-pl.html` |
| `docs/404.html`, `docs/robots.txt`, `docs/sitemap.xml`, `docs/favicon.svg`, `docs/.nojekyll` | GitHub Pages files |
| `docs/google6fb784815f11aa0c.html`, `docs/BingSiteAuth.xml`, `docs/3d53a8cc08d3abffad6d6ceef8a53419.txt` | Ownership files for Google Search Console, Bing Webmaster Tools and IndexNow; deleting one ends that verification |
| `checks/text/en.md`, `checks/text/pl.md` | The accepted page text; the visible text of each page must equal it word for word, apart from the language switch label; the text of each figure (drawing, then `figcaption`) comes before its item paragraph, as in the markup |

## Checks

Static checks, any machine with Python 3, from the repository root:

```sh
python3 -I checks/check.py
```

It prints one line per problem and exits 1, or prints `ok` and exits 0. It covers the headings, title and description lengths, canonical and hreflang links, JSON-LD (every block must parse), the page text word by word, the links in `main` in order with their targets, `http://` links, resources from other sites, em dashes, `llms.txt`, the size of both share cards and the contrast of the accent.

Browser checks need three tools, on Linux or macOS: Playwright and `@axe-core/playwright` on `NODE_PATH`, and `html-validate` on `PATH`. From the repository root:

```sh
NODE_PATH=<node_modules folder> PATH=<node_modules folder>/.bin:$PATH sh checks/browser.sh
```

`checks/browser.sh` serves `docs/` on a local port assigned to that run and runs html-validate on the three pages, then three scripts. `checks/browser.cjs` covers axe, console errors, requests to other sites, sideways scrolling, text at a 200% default font size, fonts, the Tab order and motion under reduced motion. `checks/layout.cjs` covers the order of the sections, the opening, the type scale, the section links and the project cards. `checks/scroll.cjs` covers the scripts of the page and sideways scrolling along the way. Screenshots go to `test-results/frames/` and the share cards to `test-results/og/og.png` and `test-results/og/og-pl.png`. Copy them over `docs/og.png` and `docs/pl/og.png` after a change to `checks/og.html`, `checks/og-pl.html`, the portrait or the opening styles.

The film check runs by itself, in Chromium and WebKit, because WebKit plays a film only from a server that answers byte ranges:

```sh
NODE_PATH=<node_modules folder> node checks/films.cjs
```

It scrolls both pages in small steps at 1280 x 800 and 375 x 812 with reduced motion on, and checks that every film with a visible pixel moves, that films play together, loop, stop alone and return, and that a refusal shows the animated image.

## Credits

| Image | Source |
|---|---|
| Project recordings (`docs/media/demo-*`) | Recorded by the author from Voxmill (the earlier version for Apple computers) and, with Playwright, from Paste Shield, AstrOS, Helio, Millwright, llm.wasm, hdfour and BETON; the same files as on szymonjedryczko.vercel.app. They show a sample meeting, a built-in example message, the ISS in WebGPU, a report on public inverter data, a simulated shop floor, a recorded answer of Qwen3.5-2B at its measured speed, a MOD13A2 file (data: NASA LP DAAC) and a drawing with the real messages of BETON. llm.wasm and hdfour have the same film in both languages. |
| Portrait (`docs/media/portrait-2026.avif`) | The owner's own photograph |
