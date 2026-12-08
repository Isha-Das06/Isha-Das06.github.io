# my room — an isometric portfolio

A kawaii 2D isometric bedroom. Every object is a section of the portfolio; the
visitor clicks around to find all seven. No build step, no framework, no
dependencies — open `index.html` and it runs.

```
index.html
css/style.css
js/content.js   <- the only file you need to edit
js/iso.js       <- isometric maths
js/room.js      <- the drawing
js/app.js       <- interaction
```

## Run it

Because the page only loads plain `<script>` tags, double-clicking
`index.html` works. If you'd rather serve it:

```bash
python serve.py
```

Then open <http://localhost:5500>. Use `serve.py` rather than
`python -m http.server` — the stock server sends no `Cache-Control`, so the
browser keeps reusing an old `content.js` and your edits appear to do nothing.
`serve.py` disables caching, so a normal reload always shows the latest.

## Edit your content

Everything readable lives in `js/content.js`. Change the strings, reload.
Projects, Skills, Education and Experience are real. About has real structure
but placeholder answers (favourite colour, foods, songs) — fill those in with
your own.

Left to do: fill in the `about` block — favourite colour, foods, and the three
songs are still guesses.

Contact links (email, GitHub, LinkedIn) and the résumé button are already real.
The résumé points at <https://ishaxdas.tiiny.site/>; change `me.resumeUrl` in
`content.js` if that moves.

## Bundling and hosting

`build.py` inlines the stylesheet and all four scripts into one self-contained
file, so the whole site travels as a single HTML document:

```bash
python build.py
```

That writes `dist/index.html` — drop it on any static host. `--fragment`
writes `dist/artifact.html` instead, without the `<html>/<head>/<body>`
skeleton, for hosts that supply their own.

Re-run it after editing `content.js`; the bundle is a snapshot, not a link.

## Content block types

`content.js` entries are a list of blocks. Available `type` values:

| type | fields | renders as |
| --- | --- | --- |
| `lead` | `text` | larger opening paragraph |
| `text` | `text` | a paragraph |
| `list` | `label?`, `items[]` | heart-bulleted list |
| `tags` | `label`, `items[]` | pill chips |
| `links` | `items[{label, url, hint}]` | link rows |
| `timeline` | `items[{when, what, where, notes}]` | dotted timeline; `notes` may be one string or an array of bullets |
| `cards` | `items[{name, blurb, tags[], links[]}]` | project cards |
| `facts` | `label?`, `items[{icon, label, value, color?}]` | 2-column fact grid; `color` adds a swatch |
| `playlist` | `label?`, `items[{title, artist, url, preview?}]` | music player rows |

### Making the playlist actually play

A track row does one of three things when clicked, in this order:

1. Has a `preview` file -> plays it inline, with the equaliser animating.
2. Has a `url` -> opens that link.
3. Has neither -> searches YouTube for "title artist".

So just typing real song names makes the rows work; adding a `url` upgrades
them to a direct link. Rows that open a link show a small arrow on the right.

```js
{ title: 'Song', artist: 'Artist',
  url: 'https://open.spotify.com/track/...',   // optional
  preview: 'audio/song.mp3' }                  // optional
```

Put the file at `audio/song.mp3` next to `index.html`. Only one track is
audible at a time, and closing the panel stops playback. If the file is
missing the row says so instead of failing silently.

Use short clips you have the right to host. Do not commit full commercial
tracks — link out to them instead.

## The game

Eight things are findable: the desk, the bookshelf, the corkboard, the school
bag, the bed, the trophy shelf, the nightstand, and the cat. Finding all of
them fires a confetti burst and the message in `content.finale`. The counter in
the bottom left tracks progress.

The window is a ninth clickable but doesn't count — it switches the room
between day and night. The choice is remembered in `localStorage`.

Recruiters in a hurry never have to play: the top bar has direct links to
every section plus a résumé button, and pressing `R` opens the résumé from
anywhere.

## Deep links

| URL | What it does |
| --- | --- |
| `index.html#in` | skips the intro card |
| `index.html#projects` | opens straight into a section (any content key) |
| `index.html?night=1` | forces night mode |

Handy for pasting "here's my work" into a message.

## How the drawing works

`iso.js` projects 3D room coordinates onto the screen with a 2:1 isometric
transform:

```
x  runs along the RIGHT wall   -> down-right on screen
z  runs along the LEFT wall    -> down-left on screen
y  is height                   -> straight up

sx = x - z
sy = (x + z) / 2 - y
```

The room is 1200 (x) × 1000 (z) × 600 (y).

Two kinds of art get composed:

- **Hard surfaces** — furniture — are built from `ISO.box()`, which emits the
  three faces a viewer can see, shaded lightest on top.
- **Soft, round things** — the cat, plushies, plants, the lamp — are drawn as
  flat 2D art anchored at a projected point with `ISO.at()`. Trying to make a
  cat isometric is a bad time.

For flat detail *on* a surface (books in the shelf, the duvet pattern, the
window) there are three plane helpers — `planeX`, `planeY`, `planeZ` — that
return an SVG transform letting you draw ordinary 2D SVG inside that plane.
Note `planeX` (the left wall) is mirrored, so keep text off it; `planeZ` (the
right wall) reads fine, which is why the "skills" tag and the poster live
there.

There is no depth sorting. `ROOM.build()` draws back-to-front by hand, so if
you add furniture, insert the call at the right place in that list — roughly
ordered by `x + z`.

Hover labels and the found-badges are **not** drawn with their object. They
go into a separate `#overlay` layer painted last, so a label can never end up
behind a piece of furniture that happens to be drawn after it.

## Adding a new clickable object

1. Write a function in `room.js` that returns SVG, and wrap what you want
   clickable in `hot(id, label, [x, y, z], art)`. The `[x, y, z]` is where the
   hover label floats — pick a point above the object.
2. Call it from `build()` at the correct depth.
3. Add a matching `id` block to `content.js`.
4. Add the `id` to `COLLECTIBLES` in `app.js` if it should count toward the
   counter.
