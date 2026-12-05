# The Haraka plan: every field

A plan is one JSON object. Haraka refuses any field not listed here, and says which one and where.

## The plan

| Field | What it is |
|---|---|
| `name` | The video's name (the user sees it in their projects). |
| `format` | `portrait` (9:16, 1080×1920), `landscape` (16:9, 1920×1080), `square` (1:1) or `feed` (4:5). |
| `fps` | Frames per second: 30 (or 24, 25, 60). |
| `duration` | Length in seconds (more than 0, at most 3600). |
| `bg` | The background: `{ "c1": "#RRGGBB", "c2": "#RRGGBB", "angle": 0–360 }`, a gradient from c1 to c2. Same colour twice for a flat one. |
| `theme` | `{ "accent": "#RRGGBB", "text": "#RRGGBB" }`: the video's accent and text colours (Haraka's templates use them). |
| `markers` | Section marks on the timeline: `[{ "t": seconds, "label": "…" }]`. |
| `art` | Your own drawings for `svg` elements: `{ "key": { "vb": [x, y, w, h], "body": "<svg markup without the <svg> tag>" } }`. Plain shapes and paths only: no scripts, no links, no images. |
| `style` | One look over the whole video (colours, fonts, surface, pace, transitions): `editorial`, `clean`, `news`, `bold`, `cinema`, `tech`, `soft`, `light`, `story`, `paper`, `archive`, `explainer`, `swiss`, `blueprint`, `newsprint`, `doodle`, `glass`, `floating`. `editorial` also turns photos black and white. The plan's `bg` and `theme` win over it. |
| `music` | Music for the video, though a plan holds no file. `{ "mood": "calm" }`: music made in Haraka in that mood (`calm`, `upbeat`, `cinematic`, `lofi`, `tech`, `news`, `inspire`, `under`, `sharqi`), at the video's length, put in by itself when the video opens (free to use, nothing to download). `{ "ask": true }`: a bar asks the person for their own music file when the video opens; picked, it goes in from 0, cut to the video's length, faded out at the end. Both together: the made music now, and the person may replace it with their own. `file`: the music's file name in the user's folder (e.g. `"music.mp3"`; a name only, no path): put in when the user picks the folder. `fade_out` (seconds, default 2), `duck` (dB the music goes down under speech, default 10; 0 for none), `seed` (another piece in the same mood). |
| `voice` | The narration, or the whole finished soundtrack, as one file in the user's folder, from 0: `{ "file": "final-audio.m4a" }` (a name only). |
| `elements` | The list of elements, back to front (at least one). |

(`sound` exists too, but it needs an audio file already in a Haraka project: do not use it in a plan the user opens fresh.)

## An element

Every element:

| Field | What it is |
|---|---|
| `type` | `title` (a title design: only `name`, `design`, `start`, `end`, `texts`; see `titles.md`), `photo3d` (an editorial 3D photo: only `name`, `start`, `end`, `title` (words over it, a `{word}` in the accent, 120 letters at most), `cut` (true: the subject cut out of its background), `file` (the picture's file name in the user's folder, e.g. `"1.jpg"`; a name only); a place the user fills when opening the video), `text`, `rect`, `ellipse`, `line`, `svg`, `image` and `video` (the user's own picture or clip: `file`, its name in the user's folder, e.g. `"1.mp4"`; a place the folder fills; see «Files in the user's folder»), `drawing`. |
| `name` | A short name, shown on the timeline. Keep it the same when you rebuild the plan: it keeps the element. |
| `start`, `end` | When it is on screen, in seconds of the video. |
| `x`, `y` | Its centre, in % of the frame. |
| `w`, `h` | Its size, in u (a hundredth of the frame's short side). A text sizes itself; give it `width` instead. |
| `rotation` | Degrees. |
| `opacity` | 0–100. |
| `pivot` | The point it turns and scales around, `[x %, y %]` of itself. |
| `in`, `out` | How it comes in and leaves: a name (lists below) or `null` for none. Default: fade in; no exit for what lasts to the end. |
| `keys` | Your own motion: `{ "prop": [[seconds, value, ease], …] }`. Props: `x`, `y`, `w`, `h`, `rotation`, `opacity`, `scale` and the colours `color`, `fill`, `stroke` (`"#RRGGBB"`). Applied before `in`/`out`. |
| `keys_after` | The same, applied after `in`/`out` (they win). |
| `draw` | `[from, to]` seconds: a line or drawing is drawn on over that time. |
| `shadow` | 0–100: a soft shadow under it. |

A `text`:

| Field | What it is |
|---|---|
| `text` | The words. `\n` starts a new line. |
| `size` | The letters' height in u. Tall video: a title 11–14, a line under it 6–7; wide video: a title 8–10, a line 4.5–5.5. |
| `weight` | 400, 600 or 800 (the font's weights). |
| `font` | A font name (list in SKILL.md). |
| `color` | `"#RRGGBB"`. |
| `align` | `center` (default), `right`, `left`. |
| `line_height` | Between lines, e.g. 1.3. |
| `width` | Its widest line, in u: it wraps there. Leave it out for one line as written. |
| `box` | A box behind it: `{ "color": "#RRGGBB", "opacity": 0–100, "pad": u, "radius": u }`. |
| `words` | Word by word: a word animation's name, or `{ "anim": name, "every": seconds between words, "dur": each word's own coming in, "ease": name }`, or `{ "anim": name, "at": [the second each word comes in, one per word] }`. Replaces the fade in. |
| `words_out` | A word animation to leave by. |

A `rect`: `fill`, `radius` (in %: 50 = round ends), `dash`. An `ellipse`: `fill`, `dash`. A `line`: `fill` (its colour), `dash`; its `w` is its length and `h` its thickness. An `svg`: `art` (a key of the plan's `art`).

## Names

- `in` names: fade, rise, drop, pop, zoom, fromRight, fromLeft, fromBottom, fromTop, slideStart, slideEnd, wipe, softWipe, softWipeEnd, iris, grow, stretch, typeOn, glow, spin, spin3d, flip3d, tilt3d, rubber, squash, anticipate, follow, exaggerate, arcRight, arcLeft, edgeUp, edgeDown, edgeRight, edgeLeft, streakRight, streakLeft, lightPen, trackIn, cubeIn, count, chartGrow, draw, drawFill, creditsRoll.
- `out` names: fade, sink, zoom, blur, slide, wipe, softWipe, toRight, toLeft, toBottom, toTop, pushUp, zoomThrough, cubeOut, anticipate, edgeUp, edgeDown, edgeRight, edgeLeft, streakRight, streakLeft, undraw.
- `words` names: rise, drop, blur, pop, spin, letters, lines, wordsRight, wordsLeft, wordsUp, wordsDown, blurRise, blurSlide, converge, typeWords, typewriter, scatter, lettersUp, random, center, wake, tumble, pile (the words fall from above the frame and pile up at the bottom of the text: put the text low), glowType, glowFlash, typeSlide, beat, flicker, scaleFlicker, flipLetters, twist3d, skewIn, glitch, rgbSplit, echo, outlineFill, longShadow, slice, stackLines.
- Eases: linear, smooth, easeIn, easeOut, easeInOut, inQuad, outQuad, inOutQuad, inCubic, outCubic, inOutCubic, inQuart, outQuart, inOutQuart, inExpo, outExpo, inOutExpo, inCirc, outCirc, inOutCirc, inOutSine, inBack, outBack, inOutBack, elastic, bounce, spring, springSoft, springQuick, springHeavy, springPlay, hold.

## Files in the user's folder

The site cannot open the user's folder by itself. When the pictures, the narration or the music are files in a folder you can see, write each file's **name** in the plan: `file` on each `photo3d`, on each `image` and `video`, `music.file`, `voice.file`. When the video opens, one bar asks for the folder («اختر المجلد»); the user picks it once and each file goes in its place by its name (letters' case does not matter). A `photo3d` with no `file` takes the folder's other pictures in name order.

A clip or a picture as it is (not the 3D photo): `{ "type": "video", "name": "خلفية: المدينة", "start": 0, "end": 5, "file": "1.mp4", "dim": 40 }` or `{ "type": "image", "name": "الشعار", "start": 60, "end": 65, "file": "logo.png", "w": 30, "fit": "whole" }`. With no `w` and `h` it fills the frame (a background); `dim` (0–80) darkens it under a text; `in_at` (the second inside the clip to start from), `speed`, `volume` (0 by default: the clip is silent), `fit` (`fill` or `whole`), `focus`. A clip shorter than its place is said when it goes in. Each file once: a clip in the plan is not also put on its own. A name not found is said, and its place asks on its own. Tell the user: open the video, press «اختر المجلد», choose the folder. Never tell them which file goes where.

## sketch («رسم وضوء»)

`"sketch": { "beats": [ … ], "words": 0.3 }` makes the whole video, one scene a beat, in the «رسم وضوء» look; `elements` may then be left out (any given go over it). `duration` is the beats' total (leave it out). `words`: seconds between the words of each beat's title (default 0.3).

A beat:

- `text`: its sentence, `{a word}` in orange. 200 letters at most.
- `dur`: seconds (default: 1 s + 0.42 s a word, at least 1.8).
- `bg`: `cream` (default), `peach`, `sand`, `navy`, `night`.
- `people`: `[{ "poses": ["stand", [1.2, "lie"], …], "move": [from x, to x], "light": true, "x": 50, "size": 34 }]`. Poses: stand, walk, run, point, ask, think, shrug, cheer, sad, shock, lookUp, raise, dua, kneel, kneelDua, sit, bow, lie; after the first, `[seconds in the beat, pose]`. `move`: walking across (in % of the frame's width). `light`: orange. `size`: % of the frame's height (default 34 tall, 42 wide). Without `x`, people stand side by side round the middle.
- `crowd`: `{ "count": 3, "pose": "think", "light": 1 }`: a row of 2–7 smaller people, one of them orange.
- `symbols`: `[{ "symbol": "bulb", "x": 70, "y": 50, "size": 22, "at": 0.6 }]`: book, bulb, heart, clock, check, cross, arrow, phone, coin, chart, spotlight, pedestal, sun, halo, mark, arcs, dust, stars (the whole sky), moon, question. `at`: when it comes in (seconds in the beat); `size`: % of the frame's height. Without `x` and `y`: beside the first person.
- `door`: `{ "x": 66, "at": 0.5 }`: a door on the ground whose light rises from `at`.
- `sun`: `{ "x": 72, "at": 0.6 }`: a sun rising from behind the ground.
- `scribble`: `{ "person": 0, "at": 0.3, "wipe": 2 }`: a scribble over a person of the beat, wiped off at `wipe`.
- `ground`: `false` to leave out the ground line.
- `tr`: how the beat comes in: `iris` (default: a circle from the door, the sun, the orange person, a symbol or a person of the beat before), `wipe`, `fade`, `cut`.

