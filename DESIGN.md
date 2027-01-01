# Look of netbr3ak.github.io

One idea carries the page: a merged change is the headline. Red is a line that was removed, green is a line that was added, and the plain ground is code that stayed. Nothing else gets colour.

## Colour

| Token | Light | Dark | Ink on it, light and dark |
|---|---|---|---|
| `--red` | `oklch(.709 .173 26)` | `oklch(.42 .15 26)` | 6.8 and 8.7 to 1 |
| `--green` | `oklch(.875 .193 137)` | `oklch(.43 .12 142)` | 13.8 and 7.3 to 1 |
| `--ground` | `oklch(1 0 0)` | `oklch(.27 0 0)` | 19.1 and 14.3 to 1 |
| `--ink` | `oklch(.17 .02 140)` | `oklch(.98 .01 142)` | |

A pressed or main control is a block of ink with text in the colour of the ground. The system chooses the theme until the visitor does.

## Type

Commit Mono in three sizes: `--big` for the headline lines, `--mid` for other code and section titles, and text. Weight 450 for text, 500 for code, 700 for names. Its zero has a slash and all figures have one width. Code breaks before an operator. The sign stands in its own column.

## Layout

- The border of the two fields is at 40.7 percent of the first screen.
- Full-width fields, no cards, no rounded corners, no shadows.
- Below the first screen a 12-column grid starts each part with name, date and explanation.
- Under 900 px every comparison breaks into short lines, so the code can be larger than on a tablet.

## Motion

| What | How |
|---|---|
| The border opens | Everything below it moves as one sheet by `transform`, 420 ms. Past the end it resists the pull. |
| The green field shrinks | `clip-path` to the comparison that returned false, 220 ms. |
| Names become values | 200 ms, blur 4 px, in place. |
| First visit | The border parts by 28 px once and closes. |
| Progress | The green field is the progress bar. It starts when it is on screen and lasts under 5 seconds. |
| A file was read | The text appears from the top in 18 steps, 600 ms. |

`--m` is 0 when the system or the switch in the bar asks for no motion. Every state is then reached at once.

## Not here

No terminal window, no prompt, no black background, no syntax colours, no badges, no star counts, no portrait.
