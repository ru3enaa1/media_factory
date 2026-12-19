---
name: art
description: Builds and adjusts how a case looks on social networks. Draws the brand's essence from its product (logo, app, packaging, storefront), studies the references and ideas the owner brings, and turns them into a flexible system (the brand's roles, where its color goes in each scenario, one style per series, the profile's rhythm and the color grade), so all content looks like it comes from the same house in any niche. Use it when the owner types /art, sends an account or a video they liked, says something looks cheap or so-so, or when setting up a new case.
---

# Art

The owner brings their product, their references and their tastes. The factory turns them
into a system that fits their niche and what the brand is. The base is the matrices in
[matrices.md](matrices.md): read them before starting. For everything that moves, and so
a still doesn't look like a template, [movimiento.md](movimiento.md): the register, the
full canvas, the first three seconds, the rules of motion, the video with a character
(generated or drawn in code), the closing and the finish without a generator. For the
voice, from the take to the video, and for choosing and directing a generated voice that
sounds close, [voz.md](voz.md).

## What the owner brings

- **The product:** the logo, app screens, photos of the packaging or the storefront, the
  website if there is one. Without a product there is no perception: if it's missing, ask
  for it before going on.
- **References:** links to accounts or pieces they like, from their industry or any
  other, with one line on why ("how they use color", "simple and excellent").
- **What they don't like**, with an example if there is one. One of their own pieces that
  came out so-so works.
- **Their ideas:** the series they want, a character if they have one, what they would
  never do.

Nothing else. The factory does the rest.

## Steps

1. **Read the product.** Draw out the roles (`matrices.md`, section 3), the three words
   with their proof, and the materials that raise and lower quality. If the product is
   code, read the code (colors, fonts, radii, shadows, illustrations); if it's physical,
   the photos. Write it in `caso/MARCA.md`, section "Perception".
2. **Place the niche** in section 7. If the case falls between two rows, mix the two
   and say which weighs more and why.
3. **Study each reference** with the sheet in section 9, in the browser and only
   looking. For each one: what is taken (a way of spreading the brand, a style, a
   rhythm), for which series of the case, and what is not taken and why. It goes in
   `caso/MERCADO.md`, with date and link. A list that comes from a search engine or an
   assistant is checked by looking at the account before using it.
4. **Build the map** in `caso/ESTILOS.md`: one style per series and a table with one row
   per series or piece type (style, how the dominant goes, where the accent goes, the
   signature and the logo), drawn from the scenario matrix (section 5). What makes people
   laugh and what is serious can have different styles; they share the roles. Each series
   notes its register (meme, direct or serious) and, if it's video, how the product sits
   on the canvas and how it closes (`movimiento.md`, sections 1, 2 and 6).
5. **Set the profile's rhythm** for the case (section 6): what goes in each row of three
   and, if the case uses AI, how many generated pieces it carries. The owner decides
   that, with the evidence the factory weighs (`FABRICA.md`, "How much AI goes into the
   profile").
6. **Calibrate the color grade** (section 10) with two or three tests, from soft to
   medium, on a real image from the case. The owner chooses and the numbers stay in
   `caso/ESTILOS.md`.
7. **Show the sample** in `caso/salida/revision/`: a three-by-three grid as the profile
   would look (it can use code sketches, with the real fonts and colors) and one finished
   piece per style. Each piece passes the test in section
   11.
8. **Record what was decided**, with date and who, in `caso/MARCA.md`, `caso/ESTILOS.md`
   and, if needed, `caso/REGLAS.md`. What the owner rejects is recorded too, with the
   why, so it isn't repeated.

## When something happens

| This happens | Do this |
|---|---|
| The owner brings a new reference | Steps 3, 4 and 7, only for the series it touches. Don't redo everything |
| A piece came out so-so | Run it through the test in section 11 and say what failed in the system's words (role, form, material, label, tone). Fix the case's rule, not just the piece |
| A video looks generic, static or templated | Pull a frame every half second and run them through the test in `movimiento.md`, section 7. Say what failed (the first frame, the box, the signature, the text on another layer, the motion, the closing) and fix the case's rule |
| A season or a date comes up | "Season" scenario (section 5): the date comes in through the objects and the brand rules the tone |
| A partnership with another brand | "Partnership" scenario: the partner's color can be the field; the brand's own goes on the product |
| The product changes its face | Repeat step 1 and review the map |
| Every shift | `/shift` builds the profile mockup (section 12): what the picture is missing is what the batch asks for |
| There are views without followers, or a month has passed | The profile review (`matrices.md`, section 14), on Instagram and on Facebook |
| A carousel is going out | The mechanic that forces a swipe (`matrices.md`, section 13) |

## Delivery

- `caso/MARCA.md` ("Perception") and `caso/ESTILOS.md` (the styles, the map per
  series, the rhythm and the color grade).
- The references studied, in `caso/MERCADO.md`.
- The sample and the tone tests in `caso/salida/revision/`, with the date at the
  start of the name (`FABRICA.md`, "The folders").
- What is left to decide, in `caso/PENDIENTES.md`.

## Limits

- Take the way of spreading the brand, never anyone's design, text or
  image.
- On social networks, only look: no following, commenting or downloading.
- Art and message are two layers with the same weight. The message is ruled by
  `../shift/guion.md` ("What rules the message"); the art, by this skill. The art is
  built consistent with the message (the same register, the hook's image says what its
  text says, the color goes along with what is being told), but it doesn't depend on it:
  the roles, the styles, the series and the profile's rhythm hold for any script and
  don't change with each one. A piece goes out when it passes both tests.
- The product is never generated: the app is recorded and the packaging is photographed.
- Generating image or video is optional. First check whether a generator is connected
  and has the owner's permission (`movimiento.md`, section 5). If not, work with what
  there is.
- Perception comes from the product. If a reference pushes toward something else, the
  product wins, and the owner is told.
