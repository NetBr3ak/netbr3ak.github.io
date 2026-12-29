# netbr3ak.github.io

The portfolio of Szymon Jędryczko, AI Solutions Engineer: https://netbr3ak.github.io/ in English and https://netbr3ak.github.io/pl/ in Polish. GitHub Pages publishes branch `main`, folder `/docs`.

The page is a build of the portfolio at https://szymonjedryczko.vercel.app, so both addresses show the same work and the same look. The canonical address of both pages is the one on Vercel, so search engines list the work once.

The source of the portfolio is in a private repository, so only the maintainer can run the update command below. Public projects are at https://github.com/NetBr3ak.

## Update

Run this in the portfolio repository, then commit the changed `docs/` here:

```sh
bun run pages <path to this repository>/docs
```

The command replaces everything in `docs/` except the files below. GitHub Pages sends no headers of its own, so the build writes the content security policy into the pages.

| Kept file | Purpose |
|---|---|
| `docs/robots.txt`, `docs/sitemap.xml`, `docs/sitemap-apps.xml` | Crawler rules and the sitemap index for Fruitend, Cook Book Chronicles and llm.wasm. The two portfolio pages use their Vercel canonical addresses. |
| `docs/google6fb784815f11aa0c.html`, `docs/BingSiteAuth.xml`, `docs/3d53a8cc08d3abffad6d6ceef8a53419.txt` | Ownership files for Google Search Console, Bing Webmaster Tools and IndexNow. Deleting one ends that verification |
| `docs/.nojekyll` | Turns off Jekyll |

## Credits

The typeface is Archivo, under the SIL Open Font License. The portrait belongs to Szymon Jędryczko.

The films show Voxmill (an earlier version for Apple computers) and Helio. Helio uses public data of one rooftop installation from NREL PVDAQ, under CC BY 4.0.
