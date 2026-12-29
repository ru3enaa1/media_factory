---
name: shift
description: Opens a shift of the content factory. Measures what was posted, learns, proposes and produces the next batch, puts it in the queue and ends with what it needs from the owner. Use it when the owner types /shift or asks to start the factory.
---

# Shift

Read `FABRICA.md` and all of `caso/` before you start. Everything about the business comes
from `caso/`; nothing about a specific case is written here.

## Before working

1. Read `caso/REGLAS.md`, `caso/OFERTA.md` and `caso/EMBUDO.md`. They overrule any
   idea. The channel, the action and the steps that are measured come from `EMBUDO.md`.
2. Read `caso/PENDIENTES.md` from the previous shift and ask what got resolved.
3. Check access: if an environment variable from `caso/ACCESO.md` is missing, say so and
   carry on with what can be done without it.
4. If `caso/MARCA.md` doesn't have the "Perception" section, run `/art` before
   producing. Also if the owner brought a new reference.
5. **Did the product change?** If a price, a feature or a limit changed since the last
   shift (the product's repository, its store page or the owner say so), look for every
   place that states the old fact: the pieces in `caso/COLA.csv` not yet posted,
   `caso/RESPUESTAS.md`, the translations in `caso/BANCO.csv` and the profile with its
   pinned posts. List the corrections in `caso/PENDIENTES.md`. Only what has already
   shipped counts. `caso/OFERTA.md` notes the product version it was last checked against.

## The shift

1. **Measure.** For each posted piece in `caso/COLA.csv`, read its stats and add
   a row to `caso/METRICAS.csv`. Then go through the steps in `caso/EMBUDO.md`: each one
   says where its data comes from and who brings it. Ask the owner for the ones that are
   theirs and log the week in `caso/EMBUDO.csv`. Before the results, check the case's
   entry rules (`FABRICA.md`, "The funnel is a plug"): if one wasn't met, say so first
   and draw no conclusions from the steps that depend on it. For the pieces that warrant
   it, ask for the screenshot of the retention graph. For AI videos, also read what
   `guion.md`, section 9 asks for (retention at the turn, the comments that ask about the
   product and the ones that talk about the AI).
   Also log the per-reach measures and the own multiple (`FABRICA.md`, "What counts as a
   winner"), the machine and the hook form. Pieces are compared at the same age (the
   same days since posting), and the own median only takes pieces older than ten days.
   Count the comments by type: the
   requested word, those who ask about the product, those who add something, those who
   ask something else, those who have a problem, and the noise. A question that repeats
   is a piece and goes to `caso/IDEAS.md` with `fuente` (source) set to `cliente`.
2. **Learn.** Apply the order in "What counts as a winner" from `FABRICA.md`. Write the
   shift's entry in `caso/APRENDIDO.md`: what won, what lost, what repeats and what gets
   dropped. What holds stays at the top of the file as a short list, each line with a
   status: active (it's used when writing), watch (a lead, not enough yet) or retired
   (with the reason; it isn't deleted). A line becomes active with a finished test, the
   same pattern in two shifts, or a correction the owner made twice, and it says what it
   applies to and its evidence with the count. Compare the best and the worst piece of
   the shift on the four levers of `guion.md` and note which one changed. With few
   pieces or few views, say the data
   isn't enough to draw a conclusion.
   Also say at which funnel step the most people are dropping off, and compare against
   what the owner defined as validating in `caso/EMBUDO.md`. If a reading or verdict date
   from `caso/EMBUDO.md` has arrived, read its kill criteria first (`FABRICA.md`, "When to
   stop"): reach before results, the offer and the factory separately. Use the diagnosis in "What
   counts as a winner" to say where each piece fails (the hook, the body, the sends,
   the profile or the funnel). An own piece that wins goes into `caso/BANCO.csv` with
   `fuente` set to `propio`.
3. **Promotion rule.** If a piece meets the rule in `FABRICA.md`, propose it with
   budget per day, days and total. Nothing is executed. If the case has a paid test
   running (`caso/PAUTA.md`), run the weekly reading of `/ads`.
4. **Look outside.** If the last `/spy` is more than a week old, the last
   `/study` more than a month old, or a machine has run out of new rows in
   `caso/BANCO.csv`, propose them.
5. **Ideate.** Add ideas to `caso/IDEAS.md` with their source. The batch starts from the
   winners: three variations of each one (another hook, another audience, another format).
   A week's batch carries the three stages (TOFU, MOFU, BOFU) in the split that
   `caso/EMBUDO.md` sets (`guion.md`, section 5, "The stage"), touches at least three
   of the four pillars in `guion.md`, and
   it can include pieces without video (the formats in `guion.md`, point 7). If the case
   uses stories, the batch carries its sequences too, each with its type ("The story in
   sequence"): at least one for each post worth sending followers to. It also fills
   what the profile puzzle is missing (`../art/matrices.md`, section 12).
   The order of the batch follows "What gets tested first" in `FABRICA.md`.
   Each piece in the batch states its series first and then its machine (`FABRICA.md`,
   "The machines and the cascade"), and takes a row from that machine's bank. The series
   sets the register, the figure and the style; the machine doesn't mix them.
6. **Write.** Follow `guion.md` (in this folder), starting with "What rules the
   message": the hook, the backbone, the four levers and what already worked in the
   niche. The art is the other layer, with the same weight, and it is built in step 8 to
   fit the message. One script per piece in
   `caso/guiones/`:
   - Before writing, gather the three inputs: what people ask, in their own
     words, what already worked, with its numbers, and the backbone (problem, authority,
     solution). Note in the script where each one came from.
   - Hook (0 to 3 s): pain, controversy, trick or number (`guion.md`,
     "The three-second hook"). Up to eight words, in the first frame. Write
     three of at least two types, note the type and the form of each one ("The hook
     forms"), run them through "The hook review" and pick one; the others stay as
     variants. If none passes the first-frame test, it isn't produced.
   - The amplifier: one sentence right after the hook. And the goal of the body (teach,
     tell or feel), which sets its order (`guion.md`, "The body by its goal").
   - The body, in beats ("The body of the reel"). A carousel follows "The carousel
     machine", and a story, "The story in sequence".
   - Context: what, where, when.
   - Problem, in the customer's words (`caso/ICP.md`).
   - Authority: what was done or what can be seen. Nothing that isn't in `caso/`.
   - Solution: what is offered (`caso/OFERTA.md`).
   - Proof: something that is seen, not claimed.
   - CTA: the action from `caso/EMBUDO.md`, with the network's link or instruction. In
     the video it goes inside the story and in the caption; the video closes with a
     payoff line and the logo (`movimiento.md`, section 6).
   - On-screen text for each scene, style (`caso/ESTILOS.md`), the register (meme,
     direct or serious: `../art/movimiento.md`, section 1), the pillar, how much the viewer
     already knows and the stage, TOFU, MOFU or BOFU (`guion.md`, section 5), and the
     single variable that changes against the piece it is compared with.
   - The four levers (topic, who it applies to, first seconds, timeliness), each
     one marked weak or strong. With two weak ones, rewrite.
   Then critique it as the ideal customer: at what second would they stop watching, and why?
   Rewrite to fix that, and run it through "The HRST pass" (`guion.md`, section 3): its
   four answers go in the script. If the video uses generated clips, it gets equipped with
   `guion.md`, section 9, before producing.
7. **Caption.** For each script, run the steps in "Writing" of `/caption`: the
   caption for each network and its hashtag set.
8. **Produce** what doesn't need the owner, with the code in `motor/` when it exists.
   Every image and every video follows [matrices.md](../art/matrices.md) and the map in
   `caso/ESTILOS.md`: the brand's roles, where
   the dominant color goes depending on the setting and the niche, the image rules and the
   color grade. Before delivering, run the test in section 11; if an answer
   fails, the piece is redone. Every video also follows
   [movimiento.md](../art/movimiento.md): the full canvas, the first frame, the
   motion rules, the closing and the finish without a generator (section 8). A
   frame is pulled every half second and run through its test (section 7) and the finish
   review: `motor/revisar.mjs` makes the sheet and measures what doesn't need eyes, into
   `proceso/<propuesta>/03-cuadros/`. Before generating an image or a clip, go through "is there a
   generator?" (`movimiento.md`, section 5): if none is connected, or the owner hasn't
   given permission, the piece is made without a generator and the shift goes on. Everything
   goes in `caso/salida/` following the order in `FABRICA.md`, "The folders": what's
   finished, in `entregas/<red>/<propuesta>/`; how it was made, in `proceso/<propuesta>/`
   with its `LEEME.md`. Nothing goes into `entregas/` that isn't going to be posted.
9. **Queue** in `caso/COLA.csv`: date, time, network, format, caption type,
   hashtag set, and whether it goes out as a trial. Before that, build the profile mockup
   (`../art/matrices.md`, section 12) and change the order if a row doesn't fit. One
   row for each of the case's networks
   (`caso/EMBUDO.md`). If two networks accept the same file, it is reused, but each one
   carries its own text and its own link with its tracking tag, and is measured separately.
10. **Connect with POURSA.** Run the steps of `/bridge`.
    LinkedIn doesn't run in the shift: it belongs to the person (`/linkedin`). If something
    from the shift is good for a post, note it in one line in `caso/PENDIENTES.md`, and the
    owner decides whether to ask for it.
11. **Ask.** Rewrite `caso/PENDIENTES.md`: what the factory needs, for which
    piece, why, and the script ready to record. If a piece asks people to comment a
    word, leave the reply ready in `caso/RESPUESTAS.md` and remind the owner to
    answer within the first hour after posting.

## Limits

- Don't post unless the owner has authorized it for that step of the blueprint.
- Don't make up numbers, testimonials or features.
- Don't message anyone.
- Someone else's video contributes structure. Never text, audio or images.
