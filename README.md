# netbr3ak.github.io

The page of Szymon Jędryczko for programmers: https://netbr3ak.github.io/ in English and https://netbr3ak.github.io/pl/ in Polish. GitHub Pages publishes branch `main`, folder `/docs`.

The first screen is a change merged into Astro, [withastro/astro#18660](https://github.com/withastro/astro/pull/18660). Pull its two lines apart to run them. Below are a progress callback for [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/pull/4171), a reader for HDF4 files and the list of public repositories.

## Files

There is no build step and nothing to install. Edit the files in `docs/` and serve that folder with any static server.

| File | Purpose |
|---|---|
| `docs/index.html`, `docs/pl/index.html` | The two pages. They have the same structure, so change both. |
| `docs/assets/page.css`, `docs/assets/page.js`, `docs/theme.js` | Look and behaviour. `theme.js` applies the stored theme before the first paint. |
| `docs/assets/check-weight.js` | Both versions of the Astro function. The page runs them and prints their source. |
| `docs/assets/hdf-worker.js`, `docs/assets/ascii.js`, `docs/assets/hdfour/` | The HDF4 reader. `hdfour/` is the unchanged package of [hdfour 0.1.0](https://github.com/NetBr3ak/hdfour/releases/tag/v0.1.0). |
| `docs/robots.txt`, `docs/sitemap*.xml` | Crawler rules. The index also lists Fruitend, Cook Book Chronicles and llm.wasm. |
| `docs/google6fb784815f11aa0c.html`, `docs/BingSiteAuth.xml`, `docs/3d53a8cc08d3abffad6d6ceef8a53419.txt` | Ownership files for Google Search Console, Bing Webmaster Tools and IndexNow. Deleting one ends that verification. |

The list of repositories and the state of the open pull requests are written by hand and carry a date. Check them with `gh repo list NetBr3ak --visibility public` and change the date in both pages.

GitHub Pages sends no headers of its own, so the content security policy is in the pages. The policy does not allow WebAssembly. The reader runs in a worker, which a policy in a page does not cover.

## Tests

```sh
node --test test/
```

The tests run the Astro function on the cases of the pull request, compare the map in the pages with the sample file as hdfour reads it, compare the structure of both languages and follow every local link.

## Credits

- Typeface: [Commit Mono](https://github.com/eigilnikolajsen/commit-mono) by Eigil Nikolajsen, SIL Open Font License 1.1, reduced to Latin letters and weights 400 to 700.
- `checkWeight`: [Astro](https://github.com/withastro/astro), MIT licence.
- `sea-temperature.hdf`: [JPL MUR SST](https://podaac.jpl.nasa.gov/dataset/MUR25-JPL-L4-GLOB-v04.2) v4.2, monthly mean for November 2026, every fourth point of the 0.25 degree grid, from NOAA CoastWatch ERDDAP (`jplMURSST42mday`), written to HDF4 with pyhdf. These data were provided by JPL under support by NASA MEaSUREs and COVERAGE programs.
- Speaker segments: output printed in the [sherpa-onnx documentation](https://k2-fsa.github.io/sherpa/onnx/speaker-diarization/models.html).
