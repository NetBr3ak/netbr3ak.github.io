# netbr3ak.github.io

The personal profile page of Szymon Jędryczko, in English (`docs/index.html`) and Polish (`docs/pl/index.html`).
Static HTML with one shared stylesheet: no build step, no JavaScript, no font files and no requests to other sites. The motion is CSS and SVG animation, no JavaScript (entrance, scroll-driven rules, the photo tracker and a reading progress bar inside `@supports (animation-timeline: view())`, SVG `<animate>` for the hero tracker boxes); motion also runs when the system asks for reduced motion (owner rule, 2026-11-30), on every device and width.

Regenerate the hero trefoil with `python3 checks/knot.py > docs/media/knot.svg`. The two language pages share this drawing. The orbit marker follows a separate SVG path, synchronized to the dotted ring. With reduced motion the engraving stays still and the opening text fades in.

Status: published at https://netbr3ak.github.io/ (English) and https://netbr3ak.github.io/pl/ (Polish).
GitHub Pages publishes branch `main`, folder `/docs`; only the files in `docs/` become pages, and the folder name is not part of any URL.

## What I build

Each language page contains three hand-drawn SVGs. A point cloud and a document stack feed a ranked citation. Vehicle labels stay attached to their boxes as the vehicles move. A processor compares serial and speculative decoding, moving the rejected draft below its replacement. All three scenes use the first 4.3 seconds of the same 11 second CSS cycle. The heading rule follows the drawing on browsers with scroll timelines. Reduced motion keeps the objects in place and fades in the results.

## Files

| File | Purpose |
|---|---|
| `docs/index.html`, `docs/pl/index.html` | The two pages, with head tags and JSON-LD (ProfilePage with a Person) |
| `docs/style.css` | Layout, type, the light and dark colour schemes (same ink and paper palette as szymonjedryczko.vercel.app) the CSS motion, the teal accent (links on hover and focus, the proof numbers, one detail in the RAG and vision figures), the three photo tiles (a 3:2 strip under the heading on a phone, a 4:5 tile sticky with the heading in the label column from 56rem; drifting with their section's scroll inside `@supports (animation-timeline: view())`, a slow drift loop elsewhere), the photo tracker (see below), the corner locks on the portrait, two headings, the figures, the contact address and the controls and the three looping figures of "What I build" (inline SVG in the pages: built by the scroll with a sticky pause inside `@supports (animation-timeline: view())`, 11 s CSS loops elsewhere, the finished frame is the base style for a browser without animation), the ten 3.5 to 9 s glyph loops of the project rows and the git graphs of the open-source rows (drawn by scroll inside `@supports (animation-timeline: view())`, finished drawing elsewhere) |
| `docs/media/` | The square portrait (AVIF 400 and 800 px, JPEG 400 px fallback made from the 640 px original) the four demo screenshots of the project cards `demo-<name>-<width>` and the three photo tiles `tile-<n>-<ratio>-<width>` (AVIF and WebP; 4:5 at 400 and 800 px, 3:2 at 700 and 1000 px; each AVIF at most 60 KB; the same files and names as szymonjedryczko.vercel.app) and their edge maps `tile-<n>-<ratio>-edges-<width>` (grey AVIF, lines widened by ffmpeg dilation so they draw 1 to 2 px on screen; 4:5 at 320, 480 and 640 px for the 288 px tile, 3:2 at 640 and 1280 px; at most 8 KB at 480 px, 12 KB at 640 px and 20 KB at 1280 px) |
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

`checks/browser.sh` serves `docs/` on a local port assigned to that run and runs html-validate on the three pages, then `checks/browser.cjs`: axe in the light and dark schemes at 1280 and 375 px, console errors, requests to other sites, sideways scrolling at 320 and 375 px and at a 200% default font size at 1280 and 375 px, the fonts used for the name and the intro, and a Tab order equal to the DOM order of the links in both schemes. `checks/tracker.cjs` then checks the tracker: no script, at most 12 boxes per crop, the portrait lock, hero boxes clear of the text, the scan moving with the scroll, settled corners 6 px out and whole, one crop of edge maps per view and the control lock on hover and Tab. It writes screenshots to `test-results/frames/` and the share cards to `test-results/og/og.png` and `test-results/og/og-pl.png`. Copy them over `docs/og.png` and `docs/pl/og.png` after a change to `checks/og.html`, `checks/og-pl.html` or to the name and role styles.

## Photo grade

The three tile photos share one grade, baked in at encode with ffmpeg: blacks lifted to the ink `#151515`, highlights capped at 225 of 255 and a light teal cast in the shadows; the rust of photo 37 stays the only warm note. Per photo only the exposure and a saturation trim differ, so each crop lands at a median luminance of 75 to 80 with the source saturation (within 0.03). Filter after the crop and scale:

```
eq=gamma=<g>:saturation=<s>,curves=all='0/0.09 1/0.882',colorbalance=rs=-0.06:gs=0.01:bs=0.03:rm=-0.02:bm=0.01
```

| Crop (source pixels x, y, w, h) | g | s |
|---|---|---|
| 51 4:5 (0, 0, 4252, 5315) | 1.331 | 1.0 |
| 51 3:2 (0, 800, 5315, 3543) | 1.655 | 1.458 |
| 37 4:5 (0, 556, 3712, 4640) | 1.533 | 2.282 |
| 37 3:2 (0, 1670, 3712, 2475) | 1.517 | 2.41 |
| 47 4:5 (0, 256, 3072, 3840) | 0.439 | 0.441 |
| 47 3:2 (0, 1638, 3072, 2048) | 0.402 | 0.278 |

Then `avifenc -s 4 -y 420` (quality 55, lower until the file is at most 60 KB) and `cwebp` (quality 74, lower until at most 90 KB).

## Photo tracker

Each tile carries one tracker frame per crop, pasted into both pages from `scripts/blob-tracks.ts` in the szymonjedryczko.vercel.app repository: a brightness threshold that marks a share of a 160 px wide grey copy of the graded crop (the darkest cells for these three photos), 4-neighbour connected components, the 12 largest kept and numbered in reading order. Box values are shares of the crop, so the frame mirrors `object-fit: cover` with container query units. Labels show only the ID; the generator flips a label near a crop edge and silences it where two labels would meet. The edge maps are ffmpeg `edgedetect` on the same crop; the 4:5 maps at 640 px take a 1.5 px Gaussian blur first, which keeps fine texture out and each map under 12 KB. Settings per photo (share, edge thresholds, zoom of the Experience tile) are in the comment above each frame.

## Credits

| Image | Source |
|---|---|
| Demo screenshots (`docs/media/demo-<name>-<width>`: KSeF Guard, TinyServe, Paste Shield, AstrOS) | The Polish and English screenshots of Paste Shield and AstrOS were captured on 2026-12-12 with Playwright. Paste Shield uses its built-in invoice examples. AstrOS shows the live WebGPU scene. KSeF Guard and TinyServe retain their archival screenshots. Both sites serve the same AVIF and WebP files at 480 and 960 px, with a 20 KB limit for 480 px AVIF files. |
| Portrait (`docs/media/portrait-2026-*.avif`, `docs/media/szymon-jedryczko-2026-*.jpg`) | The owner's own photograph |
| Photo tile 51 (`docs/media/tile-51-*`, edge maps included), concrete block facade with a teal sky | Steve Pancrate, [Pexels photo 4328662](https://www.pexels.com/photo/4328662/), Pexels licence (free use) |
| Photo tile 37 (`docs/media/tile-37-*`, edge maps included), stacked rust balconies | Darya Grey_Owl, [Pexels photo 18718391](https://www.pexels.com/photo/18718391/), Pexels licence (free use) |
| Photo tile 47 (`docs/media/tile-47-*`, edge maps included), concrete edge with a window and blue sky | Prajwal Gowda, [Pexels photo 34901641](https://www.pexels.com/photo/34901641/), Pexels licence (free use) |
