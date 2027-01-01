# netbr3ak.github.io

The page of Szymon Jędryczko for programmers: https://netbr3ak.github.io/ in English and https://netbr3ak.github.io/pl/ in Polish. GitHub Pages publishes branch `main`, folder `/docs`.

The first screen is a change merged into Astro, [withastro/astro#18660](https://github.com/withastro/astro/pull/18660). Pull its two lines apart to run them. Below are a progress callback for [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/pull/4171), a reader for HDF4 files and the list of public repositories.

## Files

There is no build step and nothing to install. Edit the files in `docs/` and serve that folder with any static server.

| File | Purpose |
|---|---|
| `docs/index.html`, `docs/pl/index.html` | The two pages. They have the same structure, so change both. |
| `docs/assets/page.css`, `docs/assets/page.js`, `docs/theme.js` | Look and behaviour. `theme.js` applies the stored theme before the first paint. |
| `docs/assets/check-weight.js` | Both versions of the Astro function. The page runs them and prints their source. Astro's MIT licence is in `astro-LICENSE.txt`. |
| `docs/assets/diarization-run.js` | The recorded run of sherpa-onnx: the time of each progress report and the segments. |
| `docs/assets/hdf-worker.js`, `docs/assets/ascii.js`, `docs/assets/hdfour/` | The HDF4 reader. `hdfour/` is the unchanged package of [hdfour 0.1.0](https://github.com/NetBr3ak/hdfour/releases/tag/v0.1.0). |
| `docs/robots.txt`, `docs/sitemap*.xml` | Crawler rules. The index also lists Fruitend, Cook Book Chronicles and llm.wasm. |
| `docs/google6fb784815f11aa0c.html`, `docs/BingSiteAuth.xml`, `docs/3d53a8cc08d3abffad6d6ceef8a53419.txt` | Ownership files for Google Search Console, Bing Webmaster Tools and IndexNow. Deleting one ends that verification. |

The list of repositories and the state of the open pull requests are written by hand and carry a date. Check them with `gh repo list NetBr3ak --visibility public` and change the date in both pages.

GitHub Pages sends no headers of its own, so the content security policy is in the pages. The policy does not allow WebAssembly. The reader runs in a worker, which a policy in a page does not cover.

## Tests

```sh
node --test test/
```

The tests run the Astro function on the cases of the pull request, compare both maps and the recorded run with what the pages show, check the limits of the preview, compare the structure of both languages and follow every local link.

## Recorded run

`diarization-run.js` holds one real run, and the page replays it 3 times faster. It was made on 1 January 2027 on an Apple M2 with 8 GB and macOS, while other programs were running.

- sherpa-onnx 2.0.4 from PyPI, called through its Python API, on the processor with one thread per model. The Rust API calls the same library, but the times were not measured through it.
- Models from the releases of k2-fsa/sherpa-onnx: `sherpa-onnx-pyannote-segmentation-3-0/model.onnx` and `3dspeaker_speech_eres2net_base_sv_zh-cn_3dspeaker_16k.onnx`.
- Recording `0-four-speakers-zh.wav`, 56.861 seconds, with `num_clusters=4`, `min_duration_on=0.3` and `min_duration_off=0.5`.
- Result: 77 reports and 10 segments in 12.401 seconds. The first report came after 2.478 seconds, because finding the speech reports nothing. Grouping the speakers after the last report took under 1 millisecond. Two more runs took 12.341 and 12.379 seconds and gave the same segments.

The [documentation](https://k2-fsa.github.io/sherpa/onnx/speaker-diarization/models.html) prints the same segments for these files, except that the third one ends at 13.632 instead of 13.970.

## Limits of the HDF reader

The page refuses files over 16 MiB before it reads them. A preview has at most 120 × 60 characters. An array over 16 MiB after unpacking is read row by row, only the rows that are shown. Reading stops after 20 seconds or with Cancel. The binding of hdfour itself refuses arrays over 256 MiB.

## Credits

- Typeface: [Commit Mono](https://github.com/eigilnikolajsen/commit-mono) by Eigil Nikolajsen, SIL Open Font License 1.1, reduced to Latin letters and weights 400 to 700.
- `checkWeight`: [Astro](https://github.com/withastro/astro), MIT licence.
- `sea-temperature.hdf`: [JPL MUR SST](https://podaac.jpl.nasa.gov/dataset/MUR25-JPL-L4-GLOB-v04.2) v4.2, monthly mean for November 2026, every fourth point of the 0.25 degree grid, from NOAA CoastWatch ERDDAP (`jplMURSST42mday`), written to HDF4 with pyhdf. These data were provided by JPL under support by NASA MEaSUREs and COVERAGE programs.
- Example recording and models of the recorded run: [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx). The page ships only the times, not the files.
