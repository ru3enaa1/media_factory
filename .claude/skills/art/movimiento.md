# How it moves: the canvas, the hook and the brand video

Reference for `/art` and `/shift` for every piece that moves, and for stills that want
to look branded and not like a template. [matrices.md](matrices.md) says where the brand
goes; this file says how the canvas is filled, how what's on it moves, and how a video
is built with a character in action. There is no data from any business here: the
case's material goes in `caso/ESTILOS.md`. The numbers are working rules and get
adjusted with the case's data.

## 1. The register: meme, direct or serious

Before designing, the piece picks a register. A joke is not designed the same way as a
direct message.

| Register | When | What leads | The canvas | The text | The motion | The closing |
|---|---|---|---|---|---|---|
| **Meme** | It makes people laugh with a situation the customer knows. It gets shared | The joke | The whole scene, with its character. The brand comes in through the tone and through an object | One line, inside the scene or on top | Little: what the joke asks for | The logo, small |
| **Brand direct** | The message is direct and seeks more people: what the product does and who it's for | The product doing its job, or the character doing it | The full canvas (section 2) | On the same layer as the product | Camera, short shots and transitions with a cause (section 4) | One single action (section 6) |
| **Serious impact** | A data point, a report, something that teaches | The number or the idea | Field, the signature edge to edge and a single hero | Big number, short label, one subline | Slow: one change per still or per scene | The logo and, if the data comes from outside, its source |

- A piece has one register, and it is noted in the script.
- A meme can end as a direct: the character makes the joke and then the product
  appears. The turn is the seam. From there on, the direct rules apply.
- The register doesn't change the brand's roles (`matrices.md`, section 3). It changes
  how much canvas each one takes and how much it moves.
- The cinematic scene (section 5) is a brand direct with a serious tone: it tells a
  story with cinematic imagery and no joke.

## 2. The full canvas

What looks generic: a background, a card on top, and inside the card, the product. A box
inside another. That is how templates look, and the piece wastes half the screen.

**Five planes, and none enclosed in another:**

| Plane | What it is | How it touches the edges |
|---|---|---|
| **Field** | The color, the photo or the gradient | Edge to edge. In video, alive: something moves slowly |
| **Signature** | The brand's own pattern, curve or device | Crosses the whole canvas and the edges cut it. Passes behind the hero or over the photo |
| **Hero** | A single element: the product, the figure, the number or the subject of the photo | Takes at least 60% of the height or the width, or runs off an edge |
| **Text** | The idea | On the same grid as the hero and in the quiet area of the image |
| **Logo** | The logotype or the icon | Small, in its usual place |

**Rules:**

1. **The hero grows until the edge cuts it.** A product element (a bar, a chart, a
   card, a list, a figure) is not shown whole and small in the center: it is taken to
   the full canvas and runs off one side.
2. **The product, without its box.** A screen is not pasted as a card with a shadow
   over a field. There are three ways to remove the box:

   | Way | How | Works when |
   |---|---|---|
   | **The screen is the canvas** | The recording fills edge to edge and the camera moves over it toward what is used (section 4) | A flow is shown: tap, enter, see the result |
   | **The canvas continues the screen** | The field takes the same background color as the screen, the edge disappears and the product's art continues outward | A single element is shown: a number, an alert, a list |
   | **Glass** | Only a thin outline. The field passes through it and the elements sit directly on it | The product has loose elements that hold up without a background (bubbles, a number, a bar) |
   | **Inside the app** | The field is the app's own environment. The real pieces of the recording (the number, the button, the alert card), cut out and without their background, come in one at a time and stack like a conversation. No phone and no full screen (`motor/plantillas/dentro.html`) | A short flow told in three to six product pieces. It is the way that looks most branded and least like a recording |

   If the case asks for the product to be real, it is recorded or cut out. It is not
   redrawn.
3. **The signature crosses the canvas.** It is not an ornament in a corner or a strip at
   the bottom. It goes edge to edge, with one dense area and the rest calm, and lets the
   hero partly cover it.
4. **The text goes on the same layer.** With the product's typeface, aligned to the same
   margin as its content and placed where the image rests (the sky, the wall, the empty
   area of the screen). It can cross an object: pass behind a leaf or behind the figure.
   No bars or boxes behind it. If it can't be read, that area is darkened.
5. **Better if the product says the message.** An alert, a number that changes or a line
   from the screen itself tells more than a subtitle on top. What the product already
   says is not repeated in a separate text.
6. **In video, the field is alive.** Something moves slowly from edge to edge: the
   signature drifting, a gradient, the photo. It goes in one direction and with intent:
   nothing that goes back and forth to fill time. What doesn't move is a title that has
   already arrived.
7. **In a carousel, the stills continue each other.** An image or a figure that crosses
   the cut between two stills invites the swipe. All share the structure; the field's
   tone changes.
8. **The full canvas is for the image; the safe zone, for what is read.** The field, the
   signature and the hero reach the edges. The text and what is tapped stay inside each
   network's safe zone.
9. **One piece at a time, large and with air.** The whole screen, with all the small
   things it carries, reads as a recording and looks generic. Show the piece that
   matters (the number, the button, the alert), alone and at the width of the safe
   zone, with air around it; the rest waits its turn. The one coming in pushes the
   earlier ones up; the one that has done its job leaves.
10. **The environment belongs to the product.** The field comes from the app's own colors
   (its background and the tone of its header), with one or two broad glows that breathe
   and move slowly, the signature barely visible and a fine grain. A flat, still field
   looks like a template. The pieces carry a soft shadow, so they float without a box.

**The test:** squint. If you see a rectangle inside another, redo it.

## 3. The first three seconds

In that stretch the person decides whether to stay. The words of the hook are in
`../shift/guion.md` ("The three-second hook"). This is what is seen:

- **The first frame is the hook.** Never black, never the logo, never the series name
  alone, never an empty panel sliding in.
- **Something is already happening.** The shot starts mid-action: the hand is already
  tapping, the character is already on the way, the number has already changed.
- **The hook text is on screen before 0.3 seconds** and reads in under two: up to eight
  words.
- **The series name goes small** and doesn't compete with the hook.
- **By second 3 something has changed:** the consequence, a cut or a number. If at three
  seconds the screen is the same, the person is already gone.
- The image says the same as the text, for whoever watches without sound.

## 4. The motion rules

| What | Working rule |
|---|---|
| Entrances | 0.3 to 0.6 seconds, in a single move |
| Exits | 40 to 50% shorter than the entrances |
| Curves | What arrives brakes as it arrives. The camera and color changes accelerate and brake. What leaves accelerates. Linear only for a steady advance or a spin. Never the same curve and the same duration for everything: that looks machine-made |
| Chaining | The next element starts when the previous one is 30 to 50% through |
| Staggering | Words, 60 to 120 milliseconds apart. List rows, 40 to 80 |
| Titles | A title that has arrived stays still. Nothing that floats or breathes |
| Variety | Not everything enters with the same upward fade. Each scene enters differently, because of something that happens on screen |
| Reading | Each text stays half a second plus 0.3 seconds per word. The last line, two seconds or more |
| Vertical rhythm | Shots of one to two seconds (up to three when the piece explains) and something new every two to four. Before the payoff, a pause of 0.3 to 0.75 seconds, and the payoff at normal speed |
| Bounce | Measured by how much the spring brakes: no bounce (damping 1) for serious pieces, 0.7 to 0.85 for brand pieces, 0.4 to 0.6 for the meme. Below 0.3 it looks like a cartoon. Position or size bounces; never opacity, color or the interface |
| Cuts in motion | Between two scenes, cut when the motion is fastest, and the new scene continues in the same direction and at the same speed. The travel is partial, about 12% of the width: nothing crosses the whole frame |
| Motion blur | On the fastest frame: 6 to 12 px on text and 15 to 20 px on a whole shot |
| One shot, one idea | A single movement per shot. The star move is used once. What accompanies the hero travels between half and 70% of its distance and starts 100 to 200 ms later |
| Stillness | After a group of movements, half a second of nothing |
| One text per idea | If the big text or the product already says something, no subtitle repeats it: two texts saying the same thing look like filler and compete. With voice, the voice completes what the screen doesn't say; a subtitle only carries what isn't on screen |
| Repeatable | Everything depends on the video's time: no clock, no unseeded randomness, no internet requests or timers. Animate position and size, not the page layout. The same frame comes out the same every time |

**Transitions.** Three to five kinds per video, and each one is caused by something on
screen.

| Transition | How | When |
|---|---|---|
| **Through what is tapped** | The tapped button or element grows until it fills the canvas, and the next screen comes out of it. About one second | From one step to the next inside the product |
| **The object becomes the world** | An object in the scene (the phone, the card) grows until it is the canvas. About 0.65 seconds | From the character to the product |
| **Whip** | A fast camera turn, 0.13 to 0.3 seconds | Change of place |
| **Color flood** | The brand color fills the canvas. About 0.4 seconds | Toward the closing or to another topic |
| **Dim and cut** | The frame dims about 40% for three frames and cuts | Change of topic without using the brand color |
| **Blur and change** | It leaves blurring in 0.13 to 0.2 seconds and enters in 0.13 | The state of the same surface changes. At most once every eight seconds |
| **Hard cut** | No transition | Only within the same scene. At most one of every three seams |

Two different worlds never dissolve into each other.

**The camera over the product.** The real recording is larger than the canvas and the
camera travels over it: it moves in on what is about to be tapped, follows it and pulls
back to show the result. One movement per shot; the camera arrives and stays. What is
tapped stays inside the safe zone. The screen is recorded at two or three times its size
so it can be zoomed without looking blurry.

## 5. AI video: character in action, cinematic scene, animated world or the figure in a real place

Four forms of video made with AI. The first two use generated clips; the third, a few
generated images and all the motion in code; the fourth, a photo of a real place and the
figure moving over it, in code or with a generator. All four show the real product, which
is never generated, and all go through "is there a generator?" (below). The fourth is the
only one that can be made with no AI at all: a real photo and the figure in code.

| Form | What for | Cost | How often |
|---|---|---|---|
| **Animated world** | Explaining something (a trick, a mistake, how it's done), with the series' figure or without a figure | A few images | The cheapest. How many go in the profile is set by the case |
| **Character in action** | The brand direct or the meme that ends in the product, in a series with a character | Several clips | The episodes that are worth it |
| **Cinematic scene** | The brand direct with a serious tone | Several clips | The episodes that are worth it |
| **The figure in a real place** | Explaining something where it happens, with the series' figure living in a photo of the customer's place | A photo, or a few clips | As often as the animated world; with a real photo, no AI notice |

**The series picks the form, not the machine.** Each series of the case has its register
and, if it has one, its figure (`caso/ESTILOS.md` and `FABRICA.md`, "The series rules;
the machine doesn't mix"). A figure belongs to a single series, unless the owner decides
it lives in two (same place). If the series that
explains has no figure, the animated world goes without it, and the product, a hand or
the objects of the place lead the way. Two series can use the same form and look
different: each with its register, its set and its style.

**The message and the image, each with its own weight.** The message of an AI video is
built by the method in `../shift/guion.md` ("What rules the message") and equipped with
section 9 of that guide. The image is built here, with its own rules and consistent with
that message: the hook shot shows what the hook says, and the turn arrives where the
script puts the solution. Neither rescues the other: a weak script isn't saved by the
image, nor a good script by a cheap image.

### The character in action

For the brand direct, or for the meme that ends in the product, when the case has a
character, and only in the series that has it. The character doesn't pose or point:
**it does the customer's task from start to finish**. The journey is the service. A
character that comes out of the product's own shapes can be drawn in code instead,
with no clips: section 8, "A character drawn in code".

| Shot | Seconds | What happens |
|---|---|---|
| **1. Hook** | 0 to 3 | The character is already living the problem or doing the task wrong. The hook text, on the same layer |
| **2. Consequence** | 3 to 6 | It goes wrong, in a way the customer recognizes. It laughs at the situation, not at the person |
| **3. Turn** | About 1 | The character takes out the product. The object becomes the world |
| **4. The task** | 4 to 6 | The real product does the right thing, full canvas (section 2) |
| **5. Closing** | 3.5 to 4.5 | The line that lands it and the logotype that assembles (section 6) |

12 to 20 seconds in total.

**Rules:**

- Each shot starts mid-action and the character is always heading toward something.
- The shots change size: a wide one, a close one on the hands or the object, and the
  product.
- The brand color goes on the character and on the objects. The background, natural and
  with the color grade (`matrices.md`, section 10).
- Two to five words per shot.
- **The product is never generated.** The clip ends with the object blank, turned away
  or leaving the frame, and the code brings in the real recording with the transition.
- No generated person in focus: the character's customer, from behind, out of focus or
  just a hand (`matrices.md`, section 8).
- No generated text inside the clip: signs and labels are avoided or added in code.
- **First the keyframe, then the clip.** Generate the image of the first frame (the
  pose, the framing and the light), review it, and the clip starts from it. Repeating an
  image costs much less than repeating a clip.
- **The clip is reviewed frame by frame before it is used.** If the character turns to
  face the camera, it may duplicate features (two pairs of eyes, two beaks, an extra
  hand): cut before the turn (`fin` in `motor/plantillas/accion.html`) or generate it
  with an end frame.
- **Text over a clip** needs a calm area or a shadow rising from the bottom, with no
  box; over dark areas, the text in light and the word that flips in the light accent.
- **The prompt carries the gesture, not the idea.** "Something occurs to them", "they
  have an idea" or "it dawns on them" make the generator paint a light bulb over the
  head, and redoing the frame doesn't remove it. Write what the body does: "lifts the
  head, stays still for an instant and takes out the phone".

### The cinematic scene

For the brand direct with a serious, creative tone: a short story in the language of
cinema and with no joke. The brand comes in through color, not through text.

| Shot | Seconds | What happens |
|---|---|---|
| **1. Hook** | 0 to 3 | The customer's place or situation, already in motion, with the hook text. It can be the problem in a detail: the empty cash box, the notebook, the hand counting |
| **2. The detail** | 2 to 3 | Close shot on the hands or the object. Here the brand object appears, sometimes as a reveal: a jacket opens, a screen lights up |
| **3. The action** | 3 to 5 | The customer does the task, from behind, in silhouette or only with the hands |
| **4. The product** | 4 to 6 | The screen lights up and becomes the canvas: the real product, full canvas (section 2) |
| **5. The payoff** | 2 to 3 | A calm wide shot: the task done. One line |
| **6. Closing** | 3.5 to 4.5 | The line that lands it and the logotype over the last shot, or with the color flood (section 6) |

15 to 22 seconds in total.

**Rules:**

- **Color, only on the brand.** The whole scene is muted and pulled toward the brand's
  base (`matrices.md`, section 10, from the midtones toward cool). The only saturated
  things are an object in the brand color (the clothes, the bag, the apron) and the
  product's screen. The eye goes only there.
- **No faces.** The person is from behind, in silhouette, from the neck down or only
  hands. That way they can be anyone in the segment, and you don't see where the AI
  fails.
- **The grammar of cinema:** a wide shot that sets the place, a close one on the detail
  and a medium one of action. Light from a single visible source (the window, the shop's
  light bulb, the sunset). Shallow depth of field. Slow camera moves (push-in, pan,
  tracking) and a fast one to go from one place to another (a whip with blur, a flash or
  a fade to black).
- **Little text:** the hook in the first shot and one line in the payoff. The image
  tells the rest.
- **One brand object, not three.**
- **Nothing licensed:** no characters, no recognizable costumes, no other brands in the
  frame, except in a signed partnership.
- **Vertical from the prompt:** the subject in the middle third and air above for the
  text. A horizontal shot is not cropped.
- **Energy, not sadness.** Serious isn't sad. Each shot heads toward something: hands
  finishing a job, someone delivering, the city lighting up. Someone walking off alone
  in the dimness, or standing still, reads as defeat and the feed skips it. The payoff
  is a quiet achievement or a celebration, not a farewell.
- **The montage that evokes.** Another way of telling, for the brand piece: images that
  don't show the task but what it feels like (a sunrise, some hands, a jar of coins, the
  street lighting up), all with the same two-tone color grade. It can start in a small
  frame over the light field, with the hook on top, and open to full bleed around second
  2 (`marco` in `motor/plantillas/accion.html`; the hook leaves before the window reaches
  it, because in light it can't be read over the scene). The product comes in as glass
  pieces over the scene or with the screen that lights up, and the logotype closes over
  the last sky (the payoff goes in `despues`, on top of the app).
- **The screen, black and matte.** A shiny black phone reflects a face, even if the
  person is from behind. The prompt asks for "matte black screen, no reflections, turned
  off". If the reflection shows up anyway, the clip is neither thrown away nor used as
  is: a dark cover follows the screen frame by frame (`pantalla.tapa` in `accion.html`;
  its keyframes come from the bright edge along the top of the phone) and covers only
  the dark area, without covering the fingers.
- **From inside looking out, with a ceiling.** If the shot looks from the shop toward
  the street (a door, a roll-up shutter), the prompt asks for the ceiling and the door
  frame. Without that, the generator opens the sky above the shop and the lamp is left
  hanging in the air.
- **No generator, no cinematic scene.** The piece is made full canvas with the product
  (section 2).

### The animated world

A single place lasts the whole video, the series' figure lives in it if the series has
one, and everything else moves in code. It is the cheapest form of AI video; how many go
in the profile is set by the case (`FABRICA.md`, "How much AI goes into the profile").
Everything that moves follows the finish in section 8.

| Layer | Where | What it is |
|---|---|---|
| **The world** | The whole canvas | A place of the customer's (the counter, the street, a terrace) that doesn't change for the whole video. It is generated once, vertical and with air above for the text. The place doesn't change; the light does. Between episodes it does change: it goes with the piece's segment (`caso/ICP.md`), and the series isn't locked into a single type of business |
| **The figure, if the series has one** | The bottom third | That series' approved figure, in 3 to 5 poses from the same reference. It reacts with short gestures when something happens: it points, turns around, lights up. It never floats without a reason. If the series has no figure, that third is taken by an object of the place that acts (the phone, the cash box, the notebook) or a hand, and the objects in the middle grow in size |
| **The objects** | The middle third | The product's real screens, the numbers, a list, a pointer. They come in as objects of the world, resting on something and with a shadow, never as a box pasted in the center (section 2). They move: a counter goes up, a bar fills, the pointer taps |
| **The text** | The top third | What the voice says, word by word as it is said. The spoken word, in light; the ones to come, dimmed. One word per line in the brand accent, always the same way in the series |

**Light tells the acts.** Daylight for the problem. Low light for the "how", and the
figure or the main object lights up. A sunset for the closing. These are two or three
versions of the same world, generated or graded in code (`matrices.md`, section 10).

**What holds attention.** It works in all three forms, especially in this one:

- **The promise that stays:** the video's title, at the top, the whole time. Whoever
  arrives halfway knows what it's about.
- **The section marker:** a small label at the top that changes in each act: the
  problem, how, what you take away.
- **The progress bar:** a thin line at the bottom that fills. It says how much is left.
- **The shown ask:** at the closing, the word to comment is typed the way it would be
  typed, letter by letter or in the comment box. You see what to do.

These are hypotheses taken from the organic peaks of an account that uses them in all
its reels. They are measured with the case's retention.

It lasts 20 to 36 seconds, with stretches of 2 to 4 (section 4). The message follows
"The body of the reel" in `../shift/guion.md`.

**Without a generator,** the world is built in code (flat or illustrated, with the color
grade) and the figure, if the series has one, comes from the images the owner already
approved. It is the same piece with another finish.

**Before generating: is there a generator?** Generating images or video is optional. The
factory works without it.

1. **Check whether a generator is connected** in the session (Higgsfield or another):
   that its tools are at hand and respond, for example when checking the balance.
2. **Check what the case says** in `caso/ESTILOS.md`: which generator it uses, whether it
   is ready and with what permission (an already approved cap, or ask each time).
3. **If the case doesn't say, ask once:** "Can I use the generator for this piece? It
   costs this much." With the quoted cost, not a guess.
4. **If no generator is connected, the owner says no, or hasn't answered:** this part
   doesn't apply. The piece is made with what there is (below, "Without a generator")
   and the shift continues. It never waits for a permission, and never spends without
   one.

**How clips are generated**, when there is a generator and permission:

1. **A single reference for the character.** All clips start from the same approved
   image, and the prompt asks for the same face, the same colors and the same
   silhouette from start to finish. If the generator accepts several references, use
   the character sheet (front, profile and back), not a single image: that way it
   doesn't invent the side it didn't see.
2. **One clip, one action.** 4 to 8 seconds for one action; 8 to 12 for an action and
   its payoff. Anything that asks for more is split into two clips.
3. **The prompt, always in the same order:** the scene and the mood; what is in each
   part of the frame; the character, tied to its reference; the motion, one action with
   a start and an end; the last frame, which is where the transition hooks in; the
   place; and the camera, with its movement and its lens (point 4).
4. **The camera:** fixed or with a slow push-in on every shot that carries text or ends
   on the product. Handheld only in the joke shot. The lens goes with the shot size and
   is written the way a photographer would say it: the wide at about 24 mm and f/4, the
   action shot at 35 mm, and the hands or object detail at 50 or 85 mm and f/1.4, with
   shallow depth of field. This is the factory's proposal: what works gets noted in
   `caso/ESTILOS.md`.
5. **Ask in positive terms.** Describe what is seen. Asking for "without such a thing"
   sometimes brings it in. The exception that is written: no text, no subtitles and no
   signs in the frame. No quality tags either ("8K", "ultra detailed", "award-winning"):
   they push toward the gloss of weak AI. If the generator has a separate field for
   what to leave out, that fixed list goes there (text, signs, subtitles, watermark,
   extra fingers) and not in the prompt.
6. **First the first shot and the last.** If those two match, the middle one is made.
   All go through the same color grade. If the clip ends in the transition to the
   product, the image of the last frame is generated too and the clip is requested with
   a start and end frame: the object lands exactly where the code hooks in. Anything
   past 12 seconds continues from the last frame of the previous clip.
7. **Each clip is quoted before it is requested** and the cost goes to the owner with a
   cap per episode. The factory doesn't spend without permission.
8. **Each clip is reviewed:** hands, eyes, faces, that the character is the one in the
   reference and that nothing looks cheap (`matrices.md`, section 8, rule 6). One that
   doesn't pass is not posted.
9. **Upscale only what passed.** Generate at 720p, review, and only the approved clip is
   upscaled to 1080p; then it is graded and gets the grain. When upscaling, check that
   no plastic skin or halos on the edges are left.
10. It is declared as made with AI the way the case asks (`caso/REGLAS.md`): the
    character or the scene generated is labeled; an AI touch on a real recording, by
    itself, is not (`matrices.md`, section 8, rule 4).

**What each take asks for.** The generator is chosen for what it can do, not for its
brand:

| Take | What the generator must be able to do |
|---|---|
| The clip that ends on the product | Start and end frame |
| The character in several shots | Several references at once |
| The cinematic shot without a character | Image to video from the keyframe |
| The continuation of a clip | Extend from the last frame |
| The figure that talks | Image and recorded voice, lip-synced (`voz.md`, section 5) |

Which one worked for each take gets noted in `caso/ESTILOS.md`.

**Without a generator,** the character in action is made with the same five-shot
structure and what the case already has:

- The images of the character the owner already approved, one per shot, with the camera
  over each one: a push-in, a pan, a cut to the detail.
- The cut-out figure moving over the background: it comes in, crosses, peeks out. The
  background and the figure move at different speeds to give depth.
- The scene's objects, loose and in code: the card, the phone, what falls.
- The real product, full canvas, which needs no generator.

It is less action than an animated clip, but it meets the motion rules and the first
three seconds. The script notes "without a generator", to compare it later with a
generated one if permission arrives.

### The figure in a real place

The series' drawn figure lives inside a photo of the customer's place: it peeks out from
behind the counter, jumps onto it, marks the real objects and steps aside for the
product. The flat drawing against the real photo is the contrast that stops the scroll;
what makes it believable is that the photo touches the figure.

| What puts it in the photo | How |
|---|---|
| **Something real covers it** | An edge of the photo (the counter, a box, a door frame) cuts the figure while it's behind. The cut follows the edge's real line, measured on the photo: in perspective it is rarely horizontal, and a horizontal cut leaves a strip of air under the figure |
| **It stands on the surface** | Its base follows the slope of the surface where it stands, and leans with it. In perspective the slope changes with depth (a counter's back edge and front edge don't slope the same), so it's measured at the point it stands on |
| **Contact shadow** | A soft dark ellipse where it touches, turned with the surface, smaller and lighter when it jumps. None while it's behind |
| **Depth** | A little bigger as it comes forward |
| **Its marks on real things** | In the figure's line color, drawn stroke by stroke: it circles an object, points with an arrow, writes the question next to it. They leave before the product comes in |
| **The product as an object** | The real screen comes in as a glass card resting on the surface, with its shadow (section 2) |
| **No cutout edge** | The figure keeps only its own outline, without the white edge of a sticker: that edge makes it look pasted on. The handwritten labels can carry a soft halo so they read over a busy photo |
| **Flat figure, graded photo** | The photo takes the series' grade (`matrices.md`, section 10); the figure stays flat, as in its sheet |
| **One camera** | A slow push-in over the whole frame, the same for the photo, the marks and the figure |

**Two ways to make it:**

- **In code,** with the engine: the photo is the background and the figure is drawn in
  code (section 8, "A character drawn in code"), so everything above is controlled frame
  by frame. With a real photo of a business, with written permission from whoever owns
  it and with no people or private data in view, the piece carries no AI notice; with a
  generated photo it does.
- **With a generator:** the drawing and the photo as references, and one action per clip
  ("the drawing comes in from the left and jumps onto the counter"). It goes through "is
  there a generator?". Each clip is reviewed against the figure's sheet: generators tend
  to add a mouth, change the line or give the drawing volume, and a clip that changes the
  figure is discarded. It carries the AI notice.

**Which series.** It's a way of placing the figure a series already has. A series without
a figure doesn't borrow another's to use this form (`FABRICA.md`, "The series rules; the
machine doesn't mix"). If the owner decides that a figure moves to another series, or
lives in two, that goes in `caso/ESTILOS.md` as a decision with its date, and the figure
keeps one sheet in both.

### The felt film: moments, lettering and the product's gestures

For a brand piece whose goal is to make someone feel (`../shift/guion.md`, "The body by
its goal"). Three layers, and each has one job:

| Layer | Its job | How |
|---|---|---|
| **The moments** | They rule. What the person lives | Five to eight close shots of one person or of hands, each around one sense (light on the skin, cold water, cloth, a laugh, rain on glass). Real, or generated from the same reference so the face holds |
| **The lettering** | It says what the image doesn't | One word or short line per moment, large, at the same place. A long line only at the turn |
| **The product's gestures** | They join one moment to the next | The movements of the interface, without its screens: the sheet that rises, the card that opens, the button that turns and becomes a window, the check that lands, the arrow that goes back. Its illustrations appear small and moving, never as the main image |

- **One object crosses the whole piece.** A dot, a thread, a light: it causes each
  transition and ends as part of the closing. If a cut works the same without it, that
  cut isn't joined yet.
- **How it's used is told by the gesture** (touch, keep, go back), not by a screen. The
  gesture has to be true: if the product needs four steps, the text doesn't say one touch.
- **Dense and empty take turns.** After a run of cuts every half second to a second, a
  held shot of three or four seconds with almost nothing. The turn goes there.
- **Three devices that say something, not just decorate:** the frame that splits into the
  moments already seen (too much at once); a word or an image that breaks into dots and
  falls (it's forgotten); many dots that, seen from far away, are the person (it adds up).
- **The first question comes back** near the end, word for word, and this time it's
  answered with the same moments from the beginning.
- **An abstract version isn't enough on its own.** If the frames only show patterns,
  icons and words, the piece explains but nobody lives it. Test: with the lettering
  covered, does each frame still make you feel something?
- Generated moments carry the network's AI notice, and count toward the profile's share.
- A film like this can say little about the product. The caption carries what it is and
  how to get it.

### The small documentary: a big form for an everyday life

The grammar of a film about a great founder, used for the ordinary customer. The contrast
between the form and the subject is what moves people. About 35 seconds, in this order:

1. **A screen inside the screen.** An old television, a projector or a window shows
   something immense; the line that names the viewer is already there in the first frame,
   and the camera goes into the screen.
2. **The burst.** Five or six extreme close-ups, 0.1 to 0.15 s each, the tiny next to the
   immense. Stills are enough: each one gets a small zoom and a hit in the sound.
3. **The wall of screens.** Nine cells that switch on one by one, with the center cell
   black. The phrase is written there, and the black cell grows until it is the cut.
4. **One verb, one world.** Each everyday verb gets a scene where the trade changes scale
   (a loaf the size of a planet). It isn't an illustration of the job: it's how big it
   feels. A sideways push joins them.
5. **The black.** Under a second, with the sound cut. Then portraits looking at the
   camera, half a second each. If they are generated, no name, no quote, and nothing that
   suggests they use the product.
6. **The card and the question.** A plain light card, then the question alone in a wide
   shot, unanswered for three seconds.
7. **The answer is the real product** (a real piece of its screen, never generated), and
   the same last scene, out of focus, receives the logo.

One light film grain over everything ties together clips that don't match. Its weak point:
the product arrives late (around 70 %). For a paid ad, compare it with a piece that shows
the product in the first third, and carry the small logo from the first frame.

### The design in motion: one color, squares and objects

For showing several functions without filming the screen. It's built in code; a generator,
if there is one, only makes the objects.

- **One color does everything.** It floods the canvas, highlights a word, marks a cell and
  closes. The accent appears only for what is missing or owed.
- **The square comes from the product's world** (a notebook's grid, a tile, a stitch). It
  floods cell by cell from the point of the last action, with an uneven edge; it switches
  off to open the next scene; it assembles the logo; and it counts (one cell, one unit).
- **The word made of things.** In the hook, one letter per line is a real object of the
  trade with the same diameter as the letter. They swap twice and then become type.
- **The frame with four handles** takes the text, then the objects (one every 0.1 s,
  slowing down on the one that matters), and grows into the product's card. Something
  always passes from one scene to the next.
- **The highlighter block** sweeps behind the word 0.1 s before the word lands.
- **The turning objects.** Generate one 3 × 3 sheet of objects on the piece's own plain
  background, then one clip of the sheet with every object turning in place and a still
  camera: nine turntables for the price of one clip. In code, lift the background to
  white and draw with multiply, over a soft patch of the background color so the grid
  doesn't show through. Clip each cell so neighbors don't leak.
- **No empty instant.** The next headline enters while the last one leaves. Check the cuts
  at ten frames a second: a half-second sheet doesn't show the gap.
- **A counter only stops on real values.** Snap it to the sums, not to in-between figures.

## 6. The closing

The closing lands the story; it doesn't give an order. A "do this" card at the end looks
generic and salesy, and breaks the feeling that everything was flowing.

- **A line that closes what the video told**, three to eight words: the corrected
  advice, the proof said in one line, what is now known. It carries the brand name or
  its tagline when it fits, and the word that flips goes in the accent. It comes in word
  by word. Each video has its own; the format is the same in all of them.
- **Then, the logotype assembles** from its shape (the icon that spins until it becomes
  the letter, the stroke that draws itself) and stays still for a second or more, with
  the tagline below.
- **The action goes inside the story or in the caption.** The voice says it within the
  explanation, the product shows it, or it goes in the network's text. It is not
  repeated as a card. If the case wants it in the video, it goes small, once, at the
  end.
- **It doesn't repeat what the profile already says:** the account's username doesn't
  go.
- The whole closing lasts 3.5 to 4.5 seconds. It comes in with the color flood or, over a
  scene, with a shadow that comes down and the logotype over the last shot.
- **The field is a choice, not a habit.** Going dark isn't the default: if the piece has
  its own field (a wall, a sky, a pattern), the closing stays on it and only the line, the
  logotype and the tagline change color until they read well (`cierre.js`, `colores` and
  `velo`). The flood is for when the last shot leaves no room to read, or when the jump
  means something. If there is a figure, it stays for the closing.
- The line stays the time it takes to read: half a second plus 0.3 per word, counted
  from its first word. The logotype comes when it leaves, so a long line makes the
  closing longer, up to about 4.6 seconds with eight words.
- The line, the logotype and the tagline go between 150 px margins on both sides: the
  safe zone's right margin, mirrored so the closing stays centered. Each line the script
  wrote stays whole; if one doesn't fit, its type shrinks up to 20%, and only beyond
  that does it break into two even lines. A line that has to break is better rewritten
  shorter.
- `motor/plantillas/cierre.js` builds it the same way in every template.

## 7. The video test

It adds to the one in `matrices.md`, section 11, and to the finish review (section 8).
Watch the video frame by frame, one every half second:

- Is the first frame the hook, and does it already have motion?
- Did something change by second 3?
- Is there a box inside another in any frame?
- Does the hero fill the canvas or run off an edge?
- Does the signature cross the canvas, or did it end up as an ornament?
- Does the text look like part of the product, or like a subtitle pasted on top?
- Does anything float, breathe or bounce without a reason?
- Are all the entrances the same?
- Is each transition caused by something on screen?
- Do more than four seconds pass with nothing new?
- Does the closing land with a line and the logotype, without a card of orders or the
  account's username?
- Is there a subtitle that repeats the big text?
- In the product: do you see the whole screen with everything small, or one piece at a
  time with air? Is the field the product's environment, and is it alive?
- In the cinematic scene: does any shot read as sad or still?
- If something is generated: does it show? Does the last frame match the keyframe? Did
  the upscale leave plastic skin or halos? If someone speaks, do the lips close on p, b
  and m?
- In the animated world: is the place the same from start to finish, and does the light
  change with the acts? Does the text at the top go with the voice, word by word?
- In the reel that explains: is the promise visible the whole time?

If an answer fails, the piece goes back to production and, if the failure comes from the
case's rule, the rule is fixed.

## 8. Quality without a generator: the finish of code-built video

Many cases will make most of their videos without a generator, and some all of them.
What makes a code-built video look branded and not like a template is the finish. This
adds to sections 2 to 4 and also applies to the animated world, which moves in code.

**The spec sheet before animating.** Before the code, the piece has its spec sheet next
to the script. If the script doesn't set the path, sketch two or three (the place, the
device and the first two seconds of each) and pick one. Every adjective becomes a
number: "branded" can't be animated; "flat background with 2% grain, title at 7% of the
height, 0.4-second entrances" can. The sheet states the size and the frames per second,
the duration, the background, the ink and a single accent, the typefaces with their
weight and their size in pixels, the curves by name, the shots and what that piece
doesn't do.

**What gives a template away.** It is avoided by name, unless the case's brand asks for
it:

- everything centered, or everything entering with the same upward fade;
- a text that keeps moving after it arrives;
- three cards in a row, a grid of indicators, a title over a darkened screenshot;
- glows, neon, sparkles and particles; purple or blue gradients; glass used out of
  habit;
- labels in the corners, frames and decorative screen readouts;
- a label in capitals with wide letter-spacing, the series name included: it's written
  in sentence case, with the font's own spacing and at 28 px or more;
- the logo stuck in a corner for the whole video;
- an empty dark background, with no field or signature;
- generic ad words: "te presentamos" (we present), "conoce" (meet), "desbloquea"
  (unlock), "sin esfuerzo" (effortless), "revoluciona" (revolutionize), or "en segundos"
  (in seconds) if it isn't measured.

**Typefaces.**

- The title, between 4 and 9% of the height (77 to 173 px at 1920). The quiet lines,
  between 2.5 and 4% (48 to 77 px). Nothing that is read below 28 px at 1080 wide.
- A sentence that states something: five to six words per line. Up to about ten when
  the piece explains without voice.
- A single word in the accent color.
- Numbers in fixed-width (tabular) figures, so they don't jump when they change.
- A title doesn't always enter the same way. Ways that work: word by word from a slight
  blur (about 6 px to zero in 0.13 seconds, each word 0.07 later); from gray to ink; the
  whole line from an 8 px blur; or as a cascade, with the words rising in a single
  direction, the weighty ones 60 to 80 px in 0.16 to 0.2 seconds and the rest 40 to 50
  px in 0.13 to 0.16. In the cascade each word appears at once, with no fade, and the
  gap between one and the next shortens toward the end.

**The text that goes with the voice.** How it is aligned with what was said: `voz.md`,
section 4.

- Groups of two to three words if the piece moves fast, three to five if it is
  conversational and four to six if it is calm. Break at the end of a sentence, at a
  pause of 150 ms or more, or on reaching the cap.
- Starting size, 78 px; minimum, 42 px; maximum width, 900 px. Adjust it so it fits.
- Each group appears on its first word or before, and leaves on its last word or after.
  The first doesn't start at zero, but between 0.1 and 0.3 seconds.
- Fade the group or its words, not both.
- Never on top of the speaker's face. Over a light image, a shadow 30 to 40% of the text
  size, not an edge-to-edge bar.
- If a machine transcribes the voice, it is reviewed: in silences it invents words (a
  "gracias" (thank you) at the end). Remove the ones that fall in the final silence, and
  match the words by their position, not by their text.

**The safe zone, measured.** At the top is the network's bar; at the bottom, the
caption, the username and the buttons; on the right, the column of buttons. At
1080 × 1920:

- For organic content, the engine's zone applies (`motor/README.md`).
- If the piece can become an ad (`FABRICA.md`, "Ad-ready from the script"), what is read
  and what is tapped goes between 288 and 1248 px in height and between 120 and 888 px
  in width. With a legal notice at the bottom, leave the bottom 40% free.
- Outside the zone, only field, signature and image.

**The number and the chart.**

- One number per scene, earned by the scene before, and the largest thing on screen. It
  counts up over 1.2 to 1.6 seconds and stays still. Never all the numbers counting at
  once.
- The chart is built in order: the frame and the axis, the reference line, the data and
  a single note on the point that matters. No legend: one highlighted series and the
  rest in gray.
- A single data source feeds all the numbers in the video. If it comes from outside,
  its source goes on screen.
- No pie chart, no grid of indicators, no decorative drawn dashboard. The product's real
  screen is something else (section 2).

**The explainer, in code.** One idea and one concrete example from start to finish. It
opens on a person or a situation with a question, and comes back to it at the end. A
single drawing that grows one part per stretch: each part appears when the voice names
it, and transforms instead of cutting. With voice, about 19 words per scene. It ends on
the idea, in one line. No bullets, no icons in circles and not the whole drawing at once.

**The finger or the pointer over the product.**

- Large: about 7% of the width at full screen, a bit less inside a phone. A single style
  per video.
- It enters from outside the frame in a single path, 0.4 to 0.9 seconds. It never
  appears in place with a fade.
- The tip lands on the center of what it taps. The tap: it shrinks to 0.84 in 0.1
  seconds and returns in 0.22, and what is tapped reacts at the same time (drops to
  0.94).
- The tap triggers the next thing on the same frame: the new screen, the number that
  changes.
- No decorative tap rings. It leaves the frame, or moves on to the first tap of the next
  scene.

**Sound,** when it goes in the file. The recorded voice is prepared first with `voz.md`
(record, clean, align the subtitles and review):

- A video that tells something and runs past about 15 seconds gets background music and
  effects on what is seen, unless the case asks for silence.
- Under the voice, the music at about 0.14 of the volume (about -17 dB). The hits, 3 to
  6 dB above the music.
- Each effect has its cause on screen: the tap, the cut, the text that arrives, what
  falls into place, a riser before the payoff (only once). No synthetic chimes. A sound
  that repeats alternates two or three takes.
- **Against the voice,** each effect by its role, below the voice's loudest moments: a
  tap or a screen about 14 dB under, a whoosh about 12, a hit about 8. Starting points
  from one source, adjusted by ear. From 6 to 12 subtle effects a minute, never on top
  of a word. Only the two or three moments that matter most get a layered sound.
- **An effect that matters has to be heard:** in its 0.3-second window it raises the
  level by 4 dB or more. One buried under continuous speech is moved to a pause or
  removed, not pushed up.
- **The effects come from the case's library,** each clip with its source, its license,
  its measured loudness and the pieces that used it, brought to about -20 LUFS before
  they are placed.
- The effect sounds one frame after its image.
- The music comes in on its downbeat, not on the intro, and ends at the end of a bar,
  with a short fade under the closing. Without voice, the payoffs land on the strong
  beats. The frames per beat (frames per second × 60 ÷ beats per minute) are calculated
  from the beat number each time, not by adding.
- The final loudness, between -16 and -14 LUFS integrated, with the true peak at -1 dBTP
  or lower. It is measured on the finished file, after the AAC encode: the encoder can
  push the peak over the ceiling. If it does, raise the audio bitrate (256 or 320 kbps)
  before lowering the ceiling.
- The music, from the network's library or licensed. Never the music from someone else's
  video. A library that is free for commercial use can still get claims on YouTube
  (`FABRICA.md`, "YouTube Shorts").
- The last frame has picture and the closing's sound fades into silence, not into a cut:
  the networks play the video again from frame 0.

**The image that survives compression.**

- A full-screen linear gradient over a dark background breaks into bands when
  compressed. Better radial or flat, or with a light grain.
- An accent at 5% opacity disappears. For atmosphere, 15 to 25%; on what is looked at,
  full color.
- The case's colors and typefaces go as variables at the start, to change case without
  touching the animation. Typefaces are loaded from a file of the case, not by name.
- The canvas background, always opaque: otherwise a cut shows a white flash.

**A character drawn in code.** A series with a character doesn't need a generator if
the character comes out of the product's own shapes: the face the app already shows, the
body of the logo, the dot pattern of the signature. It costs nothing per episode, needs
no AI notice and never drifts between episodes, because it is the same code.

- **Take it from the product, don't invent it.** Its body, its colors and its eyes are
  read from the logo and the app's code (read, not touched). If the app already gives it
  states (listening, asleep without signal), the character keeps them, and it never
  shows a state the product doesn't have.
- **Flat, in the logo's register.** If the logo is flat and naive, so is the character:
  one color, no gradient, no highlight and no shadow inside; the floor shadow is a flat
  patch of the ink at 6 to 10%. Light and volume turn it into a 3D toy and break the link
  with the logo. The accounts that live off a single character draw flat bodies with
  drawn expressions.
- **The logo's eyes.** The same pair as the logo, with their sizes and spacing; no white
  rim and no glint. No mouth unless the logo has one: the face is the eyes, the body and
  a few marks.
- **An outline, if the references have one and the logo doesn't.** Draw it in the
  brand's own accent, a deeper tone of the body's color (the one the app uses for that
  element, if it has one), not in black: it gives the drawn look of the references, stays
  in the palette and sits softer on the body. One line, as thick as the face's marks,
  with a slight pen pulse (the width varies a little, always the same at the same point).
  It draws itself from the head down when the character forms; the marks (a drop, a
  blush) go without one. **At the closing it takes the body's color** while the character
  is still moving, so it becomes part of the body and the usual closing runs unchanged:
  the logo has no outline and stays as it is. A separate effect for the line (breaking
  it into dots that fly to the eyes) was tested and pulls attention away from the
  closing.
- **An expression sheet before the first episode.** Each expression drawn with strokes
  in the ink (round caps, one stroke width for all) and few color marks: calm,
  listening, the sarcastic half-lidded look, happy, surprised, asleep, melted, proud,
  the blink. It lives in the case (`caso/marca/`), with the coordinates in the logo's
  units, so every episode draws the same face.
- **Gummy motion.** It squashes before a jump, stretches on the way up and springs on
  landing; when it melts, the width grows as the height drops. Still, it breathes (about
  2% of its height) and blinks every three to four seconds. One expression per beat,
  held long enough to read.
- **The edge moves a little:** a slight wobble, about 2% of its size, keeps it from
  looking like a vector icon, never so much that it reads as another shape.
- **The set doesn't change between episodes:** the brand's ground edge to edge, the line
  on top in the title font, the character in the same place. The profile is recognized
  without reading its name.
- **The product enters as itself:** the real recording, as an object of the scene,
  before the closing.
- **It ends turning into the logo.** It's section 6's closing, born from the character:
  the body comes apart into the brand's signature (the dot pattern, the stroke), the
  signature assembles the logo's shape with its eyes, and that shape turns into the
  logotype's letter, landing exactly on the last frame of the case's usual closing. The
  sound logo's second 0 goes at the start of that turn, not at the start of the
  dissolve.

**The finish review.**

- Capture the frames of each stretch and also look at them at 360 px wide, as on a
  phone. What can't be read there can't be read.
- Describe each frame the way a stranger would see it. The frames alone, without sound,
  tell the story.
- Alerts: a text there isn't time to read; more than three seconds without change; text
  below 28 px; the first frame empty; half a second or more of nothing between two cuts;
  something to read outside the safe zone; more than 15 seconds without sound, if the
  audio goes in the file.
- Failures are ranked by severity (breaks the piece, noticeable, detail) and fixed in
  that order. No 1-to-10 score.
- `motor/revisar.mjs` measures the alerts that don't need eyes (time to read, size,
  safe zone, contrast, empty frames, frames without change, silence) and makes the sheet
  of frames at 360 px. The rest of this section and section 7 are looked at by eye, with
  that sheet and that report.
- If possible, the review is done by someone who has only the spec sheet and the
  frames, without the conversation: another agent works.

## What to lean on

If the session has a design skill that reviews motion on captured frames, pass it the
test frames before delivering. If it has a video generation skill, the clips are
requested and quoted through it, after going through "is there a generator?" (section
5). None replaces these rules or the case's, and none is mandatory: without them, the
factory works with the code in `motor/`.

**HyperFrames** (HeyGen, open source, Apache 2.0 license) builds video from HTML, like
the engine. It isn't needed: the engine already does it with Chrome and ffmpeg. If a
case uses it, its review (`check`, with each network's safe zone) and its captures per
stretch serve as a second test. Three cautions: decline the usage-data sharing it asks
for at the start; its media path can call generated avatars, voices or video, and that
goes through "is there a generator?" (section 5) and through the case's AI proportion;
and rendering in the cloud costs money, so the owner decides.

**Open Generative AI** (open source, MIT license) is an interface that sends image and
video requests to a pay-per-use provider. The program is free; generating isn't. It
serves as a catalog of modes (start and end frame, multiple references, extend, lips,
upscale) and of lens vocabulary, which are already in section 5. If a case adopts it:
the app stores the key in the browser, and that clashes with "keys only in environment
variables", so decide how, with a separate key holding little balance; its watermark
remover and its motion copying from someone else's video are not used (what is generated
is presented as what it is, and nothing is copied); what is uploaded comes from the
product, never conversations, because its terms let the inputs pass to other providers;
and the cost is compared by quoting the same clip on both generators.

**3D in code.** If a case's style asks for volume (a product that turns, objects with
depth, a set to move through), a three.js scene runs in the same Chrome that films the
pieces, with no generator and no AI notice. Two conditions: the scene is moved by the
piece's time, which the engine sets frame by frame, never by its own clock, so every
capture comes out the same; and the code is written for the three.js version that is
installed, because its interface changed a lot between versions. A skill with current
three.js knowledge (Three.js Skills, MIT license) helps with the second. The style is the
case's choice: flat, 3D, real footage or a mix, by series.

**Motion cloning** (models that move a new clip the way a reference video moves) is used
only with the case's own videos as the reference. With someone else's video it would be
copying the piece, not taking its structure.

## Where this comes from

- From looking in December 2026, with the browser and without downloading anything, at
  four carousels and a video from a personal finance app (the product enlarged until it
  runs off the canvas, the pattern crossing the whole photo, the glass panel over a sky
  that moves) and at two AI-made videos from a delivery app: one with a 3D character
  (seven shots in which the character does the full service journey) and one cinematic
  (32 seconds, the scene muted and color only on the clothes, the bag and the app; the
  protagonist never shows their face).
- From looking in December 2026 at six more pieces from the same finance app, which the
  owner of a case picked for how they felt: a video that lives inside the app (the app's
  environment with a glow that moves and the interface pieces coming in one at a time),
  one with the 3D phone as the only canvas, a launch one that alternates big lines and
  the phone rising, a carousel that mixes static stills and short video ones, and an
  AI-made mission video (a montage of images with a single color grade, that starts in a
  small frame and opens to full bleed). Their closings: a line that lands it and the
  logotype that assembles, asking for nothing.
- From a case's first batch: a small cut-out panel over a field, a card that stayed still
  for seven seconds, a full screen that looked like a recording, a subtitle that repeated
  the big text, a cinematic shot that read as sad and a "do this" closing that felt
  salesy.
- The motion numbers and the finish in section 8, from HyperFrames (HeyGen, Apache 2.0
  license): its public guide (motion, vertical video, subtitles, sound, story, look,
  spec sheet, the explainer and data) and the repository's internal skills on cuts, the
  pointer and subtitles. Where they don't agree (how much shorter the exit is, how many
  transitions), the public guide wins. The safe zone for ads matches the one the Reels ad
  guides repeat (14% at the top and 35% at the bottom); Meta states it in words, without
  numbers.
- The camera over real screenshots, one idea per shot and the stillness timings, from
  video-shotcraft (Apache 2.0 license).
- The single character reference, the duration per clip and the order of the prompt,
  from ai-film-pipeline (MIT license).
- The lens per shot, the start and end frame, the multiple references, the upscaling and
  the lip review: from reading in December 2026 the code of Open Generative AI (MIT
  license). Assigning the lens by shot size is the factory's own.
- The recorded voice has its sources in `voz.md`.
- The label in capitals with wide spacing as a giveaway, the closing that must not be
  cut short and the font that must stop the piece if it didn't load: from reading in
  December 2026 the craft rules and the scene reviewer of Remocn (MIT license), a
  library of Remotion components.
- The animated world, the light by acts, the word-by-word text and "What holds
  attention": from looking in December 2026 at the reels of an AI and marketing account
  that builds them with code and a faceless character (144 reels measured against their
  median and two shot by shot).
- The character drawn in code (section 8): from looking in December 2026, with the
  browser, at three accounts that live off a single character (one sarcastic about adult
  life and posting almost daily, one that sells its own apps and once made its app the
  treasure of a playable ad, one tender and weekly), each measured against its profile's
  median; from a case's first mockup, whose character with light and volume its owner
  found "too 3D" next to the flat logo; and from that case's outline tests (black against
  the brand's accent, and two closings for the line), where its owner kept the accent and
  the line that takes the body's color.
- The effects against the voice, their density, the 4 dB that make one heard and the
  library with its licenses: from reading in December 2026 the sound guides of two
  open-source editing skills, ghost-editor and claude-faceless-shorts-creator (MIT
  license). The true peak checked after the AAC encode, from ffmpeg-skill (MIT license).
  The last frame with picture because the video replays, from ghost-editor. The claims
  on free libraries, from YouTube's help pages.

- The figure in a real place: from a public reel by a video creator (December 2026, about
  8.8 times their account's median over its last 28 reels) where a hand-drawn doodle,
  animated with a generator, lives over real photos of a restaurant; and from a case's
  mockup of the same idea in code, where its owner asked for no cutout edge and for the
  figure to lean with the counter's perspective.

It is said in our own words, and no one's code or prompts were copied. These are working
hypotheses: they are checked against the case's retention and shares.
- The felt film: the grammar (a small word with the image, a held pause between dense runs,
  the frame that splits, the motif that returns) from two public brand films by agencies
  seen on Instagram in December 2026, watched without sound. The three layers, the
  product's gestures as transitions and the test come from a case whose owner rejected two
  versions: one that showed the app and one made only of patterns.
