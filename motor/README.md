# motor

The code that builds the pieces: stills in PNG and videos in MP4, made with HTML
templates that are captured in headless Chrome. It carries no data from any business:
the brand (colors, fonts, logotype) and the images are read from the case.

## What you need

- Node 24 or newer (it uses the WebSocket that Node already ships; there is no
  `npm install`).
- Google Chrome or Chromium. It is looked for in the usual places; if it's somewhere
  else, set the `CHROME` variable to its path.
- ffmpeg, only for video. It is looked for in `FFMPEG`, in the PATH and in the folder
  where winget puts it on Windows.

## The programs

| File | What it does |
|---|---|
| `cdp.mjs` | Opens headless Chrome with a temporary profile and drives it through the debugging protocol: go to a page, wait for the fonts and the images, tap, type and take the screenshot. The other two use it |
| `servir.mjs` | A static server on `127.0.0.1`, to open an already built web app (with its fallback route for single-page apps). `node motor/servir.mjs <carpeta> [puerto]` |
| `pantalla.mjs` | Walks through a real app and saves one screenshot per step. `node motor/pantalla.mjs <recorrido.json> <carpeta-de-salida> [--ver]` |
| `armar.mjs` | Builds one or more pieces from their file. `node motor/armar.mjs <pieza.json>…`. With `tiempo` (seconds) in the piece, it takes the still at that instant of a video: useful for covers and for checking frames |
| `revisar.mjs` | Reviews a piece before it's delivered, without building it: what the finish review can measure without eyes. `node motor/revisar.mjs <pieza.json> [carpeta]`. It leaves the frame sheet and the report (see below) |
| `gradar.mjs` | Runs an image, a video or a clip through the case's color grade and brings it to the piece's size. The case sets the presets (`toques`) in a JSON. It outputs an image, an mp4 or a folder of frames (`0001.jpg`…) for `accion.html`. `node motor/gradar.mjs <entrada> <salida> --toques <gradacion.json> [--toque suave]`; the other options, at the top of the file |

### The walkthrough (`pantalla.mjs`)

```json
{
  "sirve": "path/to/the/built/app",
  "url": "/path/inside/the/app/?demo-mode",
  "ancho": 390, "alto": 844, "escala": 3,
  "css": "a rule that hides what must not show",
  "pasos": [
    { "espera": 5000 },
    { "toca": "Button text" },
    { "toca": { "selector": "input", "n": 0 } },
    { "toca": { "x": 195, "y": 400 } },
    { "escribe": "text" },
    { "evalua": "page code" },
    { "red": false },
    { "foto": "name" }
  ]
}
```

- `toca` with text first looks for the exact text, then the text that starts that way
  and then the text that contains it. It prefers what is in view and not covered. If
  the button is off the screen or under a fixed bar, it brings it to the center and
  saves that frame too.
- Each step can carry `dice` (the text that goes on top in the video) and
  `espera_despues` in milliseconds (900 by default).
- The output is one `NN.png` per frame and `pasos.json` with each one's tap, in image
  pixels, to draw the tap circle.
- When a step can't find its button, it stops and lists what there is to tap.
  With `--ver`, it also lists it at the end of a walkthrough that went well.
- An on-screen keypad is tapped key by key: `{"toca": "2"}`, `{"toca": "000"}`.
- `{"red": false}` turns off the browser's network from that step on (`true` turns it
  back on). It's useful to show that an app works offline: what gets recorded is truly
  offline, and `pasos.json` saves in `red` from which screenshot on and whether the
  browser was left offline. It's the browser without a network, not a phone in
  airplane mode: the piece's text says it that way.
- `evalua` runs code in the page. It's useful to leave the app the way it will be
  recorded before the first screenshot: switching its light or dark mode in local
  storage and reloading, for example. One walkthrough per mode: the screenshots come
  out with the same numbering and the same taps.
- So that the camera in `lienzo.html` can zoom in without losing sharpness, record with
  `escala` 4 or 5.

### The piece (`armar.mjs`)

```json
{
  "plantilla": "consejo",
  "marca": "path/to/marca.css",
  "ancho": 1080, "alto": 1920,
  "salida": "video.mp4",
  "duracion": 12.5, "fps": 30,
  "audio": "voz.m4a"
}
```

- `plantilla` is a name from `plantillas/` or the path to another one.
- If `salida` ends in `.png`, it's a still (`tiempo` picks the instant, if the
  template moves). If it ends in `.mp4`, it's an H.264 video with its sound track;
  without `audio`, the track is silent, because some networks require one.
- Paths to files are relative to the piece's file.
- Everything else passes to the template as `window.DATOS`.
- Without `duracion`, a video lasts until its closing ends plus half a second (the
  template says when in `window.FIN`), or 10 seconds if it has no closing.
- Two things stop the piece instead of delivering it wrong: a brand font that didn't
  load (a bad path in its `@font-face`), and a `duracion` shorter than the closing's
  last movement. The error says what to fix.

### The review (`revisar.mjs`)

It opens the piece the same way `armar.mjs` does and sets each instant: the texts are
measured every 0.1 seconds and the image every 0.5. It leaves two files in the folder
(by default, the output's folder; in a shift, `proceso/<propuesta>/03-cuadros/`):

- `<nombre>-hoja.jpg`: one frame every half second, 360 px wide (how it looks on a
  phone), with its second. The frames that fall inside an alert have an orange border.
- `<nombre>-revision.md`: the alerts, from the one that breaks the piece to the detail.

| Severity | What it measures |
|---|---|
| Breaks the piece | A brand font that didn't load; text outside the canvas or cut by its box; an empty frame (the first one, or half a second or more in the middle); a video that ends before its closing; an audio file that isn't there |
| Noticeable | Text below 28 px at 1080 wide; text outside the safe zone (vertical video); a text without time to read it (half a second plus 0.3 per word); no text before 0.3 seconds; more than three seconds without change; low contrast (below 3 to 1); 15 seconds or more without sound, if the audio goes in the file |
| Detail | Contrast that's just enough for small text (between 3 and 4.5 to 1) |

- A phrase is measured whole, even when the template splits it into one box per word
  to animate it: it's the text of the first element that isn't inline. Its position is
  that of each letter's 1 em square, not the taller line box, which sticks out of the
  letters (and out of a mask) without cutting them.
- What lasts less than 0.7 seconds out of place is a transition (a text that comes in
  from the edge, letters being uncovered) and doesn't count, unless it stays that way
  until the last frame.
- Many alerts of the same kind (the labels of an app screen, for example) go in one
  line with their count and three examples; the sheet still marks every frame.
- Contrast is measured per part: the words of one color in a phrase, against the
  median of what's behind them that isn't their color.
- It exits with code 1 if something breaks the piece.

What it doesn't see is left for a person or a separate agent with the sheet and the
piece's spec sheet (`.claude/skills/art/movimiento.md`, sections 7 and 8): whether the
first frame is the hook, a box inside another, whether the text looks like part of the
product or pasted on top, something floating for no reason, identical entrances, what
causes each transition, how it closes, and the text that comes inside an image, a clip or
a canvas.

## The templates

Each template is an HTML page that reads `window.DATOS`, signals with `window.LISTO`
when it has loaded its fonts and images and, if it moves, draws the instant `t` with
`window.pintar(t)` (it can be async: `armar.mjs` waits for it). The video is built
frame by frame: it doesn't depend on the speed of the machine. What each template must
meet when it moves (the first frame, the entrances, the camera, the twist, the video
test) is in `.claude/skills/art/movimiento.md`. What each one receives, in the comment
at the top of its file.

| Template | What it is |
|---|---|
| `lienzo.html` | Full canvas: the real recording fills the width and a camera travels over it, one movement per shot. Where the app ends, the canvas continues it with its color; the dot figure crosses the video; each tap is marked with a circle and the next shot is reached through what was tapped. With `margen`, the zoom doesn't cut the content; with `raya`, a double line from edge to edge separates the text from the app. The logic is in `lienzo.js` and the style in `lienzo.css`, which it shares with `accion.html` |
| `dentro.html` | Inside the app: the field is the app's own setting (its color, glows that breathe and move, its figure and a fine grain) and the story is told by real cutouts from the recording, without their background, which come in one at a time and stack like a conversation. The figure updates in place (`cambia`) and each tap is marked. No phone and no full screen. It uses `lienzo.js` for the texts |
| `accion.html` | The character in action and the cinematic scene: generated and graded clips (frames from `gradar.mjs`), with entrances by cut or sweep and a shadow that lets the text be read, and then the twist: the object's screen lights up with the real recording and grows until it becomes the canvas (`lienzo.js`). With `marco`, the first clip starts in a window over the light field and opens to full bleed; with `pantalla.tapa`, a dark cover follows the object's screen frame by frame (if the clip reflects something on it); with `despues`, the payoff goes back to the scene over the app, and the closing goes over it. Without `app`, it works for a standalone cinematic shot. A shot can also be a still image (`imagen` instead of `cuadros`) with a slow push-in in code (`encuadre.a`): the montage of generated stills, without clips; and a `sombra` with `hasta` above `desde` darkens upward, for text at the top |
| `consejo.html` | Fallback. The advice flipped in one shot: a hand holds the card with the bad advice, the background changes, the card flips over and the real app appears with the line that contradicts it; closing with the logotype and the action |
| `imagen.html` | A still with an already graded image (the character, a special): full bleed, with the series as text and the logotype at the bottom, or inside a frame over the series' field (it works as a video cover for the profile). A `\n` in `serie` breaks the series name in two lines |
| `figura.html` | A cut-out figure that enters from a corner, over a background image or a field, with the series and the headline as text |
| `poster.html` | Brand poster: a large sentence on top and the wordmark below, over a field; at the bottom, the drawing of a skin made from the same pattern as the background: the dots swell and take on its color as they go down, until they become the figure, with no edge cutting it. The field can carry stepped bands from one color family. It reads the figure from its dot SVG (on canvas). No subhead and no call to action |
| `cielo.html` | The launch in the sky: a layered sky (a gradient and clouds with a transparent background, or over a flat background that gets keyed out) that the camera climbs without stopping, each layer at its own speed; a cloud crosses in the same direction (everything brightens). What comes in drops from above and brakes; what goes out keeps going down. It also takes a single-photo sky (zoom, pan and blur by keys). The business in rounded frames (an image or a clip in frames, with its focus and its zoom) and the real app as frosted glass that comes in tilted and turns until it faces front, with a shine crossing it. It uses `lienzo.js` for the texts and `cierre.js` ("luz", over a light sky) |
| `pantalla.html` | "What it does": a headline and the real app in a large phone over a field, with the signature |
| `panel.html` | Fallback for `lienzo.html`. Floating panel: cropped shots of the real app, no phone, over a field; it marks each tap, puts one line per step, reveals the secret with an icon and closes |
| `cuentas.html` | Editorial for doing a calculation: the trade's skin in bands, its large dot figure (vertical, as a counter over the bands), a phrase, a strip of expenses, a figure that fits the width, a panel of the app and the closing. Subtitles only if they say something the screen doesn't. The first scene is seen complete from the first frame. With `portada`, the video's cover |
| `chat.html` | An acted conversation: one side's messages are typed in the box at the bottom and sent; the other side's arrive after the typing dots. The pace comes from each message's text (how long it takes to type it), not by hand; with more than six messages, the thread jumps from one to the next. The hook goes at the top from the first frame, and the thread starts under it and scrolls up when it reaches the box. Neutral bubbles in the brand's colors (`--chat-yo`, `--chat-otro` and their `-texto`), never a messaging app's look. It's a scene written by the script: never text copied from a real conversation, and never presented as a testimonial. It isn't the product's screen either. Closing with `cierre.js` |

What's shared is in `base.js` (`window.Base`: the data, a helper to create
elements, `*acento*` and line breaks, waiting for the fonts and images,
`campo(nombre)` and `logotipo()`, which takes its letters from the brand: no template
writes them) and in `base.css` (the safe zone, the phone and the field's default
values). No notices or pills go inside the image: the idea, the series and the
signature, nothing else.

**The field.** `campo("oscuro")` puts the classes `con-campo campo-oscuro` and
`con-firma` on the body. The brand defines each `.campo-<nombre>` with `--campo`,
`--campo-texto`, `--campo-texto-2`, `--campo-acento` and `--campo-trama`, and
`.con-firma` draws its pattern. The templates only read those variables, so a new
field (a trade's skin, for example) is added in the brand, without touching the engine.

**The color grade.** Generated images and clips are graded before the piece is built
(the house tone, `.claude/skills/art/matrices.md`, section 10) with `gradar.mjs`.
Each preset carries saturation, gamma, contrast, per-channel curves and a vignette, and
it can carry a `realce`: a color that keeps its saturation when the rest is toned down.

**The closing** of the video templates is built by `cierre.js` (with `cierre.css`), the same in all of them: the phrase that pays off the story, word by word and with its accent, and then the logotype assembling itself (its first stroke comes in rotated and the letters come out from behind it), with the tagline. Over the ink, the light field or the last shot of a scene (`sobre`). No call-to-action card and no account handle: the action goes in the story and in the caption (`.claude/skills/art/movimiento.md`, section 6). It reads the logotype's letters from the `--logotipo-texto` variable in the case's brand, and it sets `window.FIN` to the moment its last movement ends, so `armar.mjs` never cuts it.

## What the brand has to provide

A stylesheet with:

- The fonts with these family names: `Titulo`, `Texto`, `Datos` and `Mano`.
- The variables `--fondo`, `--superficie`, `--tinta`, `--tinta-2`, `--marca`,
  `--marca-clara`, `--lema`, `--noche`, `--noche-tinta` and the `--letra-*` ones.
- The `.logotipo` class, which draws the logotype with text and CSS, and the
  `--logotipo-texto` variable with its letters.
- The fields it uses (`.campo-claro`, `.campo-oscuro` and any others it wants) and
  `.con-firma`, as explained above.
- For `cuentas.html`, one `.piel-<nombre>` class per trade with `--acento` and
  `--acento-suave`, and the skin's dot figure in SVG.

## The rules the code follows

- The phone screen is always a screenshot of the real app. The code doesn't draw the
  app's figures.
- Every generated image is disclosed the way the case requires (`caso/REGLAS.md`). The
  engine doesn't put notices inside the image.
- The text goes inside the 1080 × 1920 safe zone: 220 px at the top, 450 at the bottom,
  60 on the left and 150 on the right.
