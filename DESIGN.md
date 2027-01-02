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

Commit Mono in three sizes: `--big` for the headline lines, `--mid` for other code and section titles, and text. Weight 450 for text, 500 for code, 700 for names. Its zero has a slash and all figures have one width. Code breaks before an operator. The sign stands in its own column. Names of projects have 21 px, their facts 16 px. Code is never under 16 px.

## Layout

- The border of the two fields is at 40.7 percent of the first screen.
- Full-width fields, no cards, no rounded corners, no shadows.
- "Before" and "After" stand under the signs, in the indent of the second row, so red does not read as an error.
- In the green field one sentence for a reader who does not code stands above the new line. When the border opens, it makes room, and the technical explanation appears under the code.
- The projects start with the three pages that open in the browser, as added lines in headline size on green. Four columns follow.
- A pull request shows one red and one green line: what happens without the change and with it. The green line is filled when the change is accepted. A dashed line marks an open one.
- Below the first screen a 12-column grid starts each part with name, date and explanation.
- On a phone from 320 x 700 the example fits on one screen: both lines, the controls and both results. The word for the limits is for screen readers there, because the scale ends at 100 and 1000. A correction takes the place of the scale.
- Under 945 px every comparison breaks into short lines, so the code can be larger than on a tablet.

## Drawings and icons

- Every picture has its scale: a thin and a bold "a" at the ends of the font weights, seconds under the speakers, and the ten signs of the map between its lowest and highest value. When large text leaves too little room, the middle labels go first.
- Icons are drawn with square strokes on a 16 unit grid, 2.5 units wide. A cross or a tick stands beside the words "font loads later" or "font loads earlier", never alone.
- The switches for motion and theme have a word beside the icon from 1200 px up and under it on smaller screens, at 14 px.
- "In progress" is a fact beside the licence, not a sentence.

## Motion

| What | How |
|---|---|
| The border opens | Everything below it moves as one sheet by `transform`, 420 ms. Past the end it resists the pull. |
| The green field shrinks | `clip-path` to the comparison that returned false, 220 ms. While the range is being dragged or typed it follows at once. |
| Names become values | 200 ms, blur 4 px, in place. |
| First visit | The border parts by 28 px once and closes. |
| Progress | The green field is the progress bar of a recorded run, 3 times faster. It starts when it is on screen, waits while it is out of view and has a Stop button. Without motion only the result is shown. |
| A file was read | The text appears from the top in 18 steps, 600 ms. |

`--m` is 0 when the system or the switch in the bar asks for no motion. Every state is then reached at once.

## Not here

No terminal window, no prompt, no black background, no syntax colours, no badges, no star counts, no portrait.
