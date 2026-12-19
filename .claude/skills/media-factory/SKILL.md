---
name: media-factory
description: The factory's guide. Says in what order the skills are chained so it works end to end, from setting up a case to running ads, which one to use alone when the owner needs a single job, and what the owner does at each step. Use it when the owner opens a new session and asks where to start, types /media-factory or asks for the factory's guide.
---

# Media Factory

That's the name of this factory's engine: `FABRICA.md` (the blueprint),
`.claude/skills/` and `motor/`. The business side lives in `caso/`.

## Two ways to use it

- **The full line.** The case is set up once, and then each session is a shift
  (`/shift`) that measures, learns and produces the next batch. It's the only way the
  factory learns from what was posted. From "Before the first shift" to "When something
  happens".
- **One machine on its own.** The owner needs a single job: a caption, a read of a
  conversation, a study, a look, a paid-test plan, a LinkedIn post or one piece. See
  "One machine on its own".

If it isn't clear which one the owner wants, ask before starting. A machine on its own
doesn't measure or learn: what it makes is measured only if it goes into
`caso/COLA.csv`, where the next `/shift` reads it.

## Before the first shift (once per case)

0. **The way in.** The stage (Liftoff, Fit or Scale) and what hurts the owner
   (`FABRICA.md`, "The way in"). If they arrive with an account already running, the
   audit comes first. Both end up written in `caso/EMBUDO.md`.
1. **Set up the case.** In `caso/`: `ICP.md` (who), `OFERTA.md` (what can be said),
   `MARCA.md` and `ESTILOS.md` (how it looks), `REGLAS.md` (what not), `EMBUDO.md` (the
   channel, the steps and what counts as validation). Every claim with its origin.
   `MARCA.md` carries "Perception", which `/art` builds (step 4).
2. **Connect.** `caso/ACCESO.md`: the accounts, the links to the channel (with each
   network's tag, or one plain link if the source is asked in the conversation) and, if
   there is one, read-only access to the stats.
3. **Study.** `/spy` (competitors, neighbors and format references) and `/study`
   (the videos that stand out in the niche). They leave `caso/MERCADO.md` and
   `caso/IDEAS.md`.
4. **Give it a face.** `/art`, with the product and the references and ideas the owner
   brings. It leaves the case's system: perception in `MARCA.md`, one style per series,
   the map of where the brand goes, the profile's rhythm (with how much AI it carries,
   if it uses any) and the color grade in `ESTILOS.md`, and
   a profile sample to approve. That way each brand looks like what it is, in any
   niche, even if it speaks to a small customer.
5. **Plan each network.** `caso/PLAN_<RED>.md`: the formats being tested, the first
   round with dates and the cutoff. The hashtags, in `caso/HASHTAGS.md`.
6. **The person** (optional, once and outside the case): `persona/FUNDADOR.md` and one
   project sheet per project in `persona/proyectos/`, for `/linkedin`.

## Where the owner looks

Finished work is in `caso/salida/entregas/`, one folder per network (or per networks
that share a piece) and inside, one per proposal: `YYYY-MM-DD Series N topic IA` (date,
series, number, topic, and `IA` if it carries AI). How each one was made, for whoever
edits, is in `caso/salida/proceso/` (`FABRICA.md`, "The folders"). LinkedIn content,
which belongs to the person, is in `persona/salida/entregas/linkedin/`.

## The cascade

Everything flows down five levels (`FABRICA.md`, "The machines and the cascade"): feed
(`/study`, `/spy`), give it a face (`/art`), decide (`/shift`), produce (one machine
per format) and post, talk and come back. What works, outside or in the case, ends up
in `caso/BANCO.csv`, and each machine takes its share from there. If a machine runs
out of rows, feed it again before producing blind.

## Each shift: `/shift`

One session, one shift. Inside, in this order:

| Step | What it does | With what |
|---|---|---|
| Measure | Reads what was posted and records it | `caso/METRICAS.csv`, `caso/EMBUDO.csv` |
| Learn | What worked and what didn't | `caso/APRENDIDO.md` |
| Propose | The batch's pieces, from the ideas and the learnings | `caso/IDEAS.md` |
| Produce | Script, pieces and text for each one | `shift/guion.md`, the `/art` map, `motor/`, `/caption` |
| Queue | Date, time, network and format | `caso/COLA.csv` |
| Cross over | What goes to and comes from POURSA | `/bridge` |
| Ask | What it needs from the owner, with the why | `caso/PENDIENTES.md` |

## When something happens

| This happens | Use |
|---|---|
| A conversation with a prospect came in | `/feedback` |
| The owner brings a reference, or a piece looks mediocre or cheap | `/art` |
| The ideas run out, a machine ran out of rows in the bank or a month went by | `/study` and `/spy` |
| The owner brings an account or a piece they liked | `/study` (measures it and turns it into a bank row) and, if it's about how it looks, `/art` |
| There are views but no followers come | The profile review in `/art` (`matrices.md`, section 14) |
| They want a LinkedIn post about a project or a topic | `/linkedin` (standalone) or `/linkedin thread <project>` |
| The cutoff in `caso/EMBUDO.md` arrived | The verdict from "What counts as validation" |
| The paid-ads gates are open | `/ads`, and its panel (`ads/panel.md`) |

## One machine on its own

Each skill also works alone. It still reads the case: fill in first what it reads.

| The owner only wants | Use | Reads (fill it in first) | Leaves |
|---|---|---|---|
| The caption and hashtags of a piece they already have | `/caption` | `caso/MARCA.md` (the tone), `ICP.md`, `OFERTA.md`, `REGLAS.md`, `EMBUDO.md` and `HASHTAGS.md` | The caption for each network and its hashtag set |
| To know how a conversation with a prospect went | `/feedback` | The conversation, without names or phone numbers; `caso/OFERTA.md`, `EMBUDO.md`, `RESPUESTAS.md` and `REGLAS.md` | The score, the real objection, the reply ready to paste and the next step |
| What works for the creators in the niche | `/study` | `caso/CREADORES.md`; if it's empty, it asks for 5 to 10 accounts | Rows in `caso/BANCO.csv` and ideas with their source |
| What competitors pay to promote | `/spy` | `caso/CREADORES.md` and `caso/ICP.md`; if a ring is empty, it proposes names | `caso/MERCADO.md` and the format that repeats |
| How the brand looks | `/art` | The product (logo, app screens, packaging) and the references the owner likes | "Perception" in `caso/MARCA.md`, the styles in `caso/ESTILOS.md` and a profile sample |
| A paid test | `/ads` | Its four gates: the cutoff in `caso/EMBUDO.md`, someone replying with `caso/RESPUESTAS.md`, a profile that explains and sells, and a written cap | The plan, the ads, the replies and the dashboard; with a gate closed, the list of what's missing |
| A LinkedIn post | `/linkedin` | Only `persona/`: no case needed | The post, ready, in `persona/salida/entregas/linkedin/` |
| One piece of a format (a carousel, a code-built video, a story) | Ask for it by its machine: "a carousel about…" | `caso/REGLAS.md`, `OFERTA.md` and `MARCA.md` with "Perception" | The piece, its cover and its caption |
| Something like a piece or a profile they liked, made for their brand | Ask for it with the link: "model this" (`shift/guion.md`, section 10) | The reference, and the whole case: `ICP.md`, `OFERTA.md`, `REGLAS.md`, `MARCA.md`, `ESTILOS.md` and `EMBUDO.md` | The breakdown, what was taken and what changed, and the piece through its machine |
| A still or a video from a piece file, straight from the engine | `node motor/armar.mjs <pieza.json>` | A template from `motor/plantillas/` and the case's brand | The PNG or the MP4 (`motor/README.md`) |
| The real app's screens, step by step | `node motor/pantalla.mjs <recorrido.json> <carpeta>` | The built app | One screenshot per step |

**One piece outside a shift.** It goes through the same machine as in a shift; what it
skips is measuring, learning and the queue.

1. Read `caso/REGLAS.md`, `caso/OFERTA.md` and `caso/MARCA.md`. If "Perception" is
   missing, `/art` comes first.
2. Name the series first and the machine second (`FABRICA.md`, "The machines and the
   cascade").
3. Take that machine's rows from `caso/BANCO.csv`. If there are none, say so before
   producing: the piece goes out without data in its favor.
4. The message with `shift/guion.md` and the art with `/art`'s map and `motor/`, in the
   machine's sections; then `/caption`. It goes out when it passes both tests.
5. Leave it in `caso/salida/entregas/` like any proposal (`FABRICA.md`, "The folders"),
   and ask the owner whether it goes into `caso/COLA.csv`.

## The evidence base

What the skills repeat about attention, selling and numbers is checked against studies
and the platforms' own pages, in four files. Each claim carries its strength (OFFICIAL,
STUDY, PRACTITIONER, OPINION or FACTORY, as in `../ads/metodo.md`), its source, what it
means in the factory, and a list of what not to repeat as fact.

| File | What it holds | Who reads it |
|---|---|---|
| `enganche.md` | The first three seconds, curiosity, open loops, cuts, mistakes and losses, contrarian hooks, stories, showing, what gets sent | `/shift` (the hook and the body), `/caption`, `/linkedin`, `/art` (the first three seconds), `/study` (breaking a piece down) |
| `medicion.md` | What each platform counts, how to read a retention curve, hook and hold rate, small numbers and when a format can be judged | `/shift` (Measure and Learn), `/study`, `/ads` (the weekly reading), `/bridge` |
| `persuasion.md` | Effort and switching, plain words, acts over intentions, options and prices, free, selling in conversation, loss aversion | `/feedback`, `/ads` (the text and what comes after the click), `/caption`, `/shift` for BOFU pieces, and `caso/RESPUESTAS.md` and `caso/OFERTA.md` |
| `../ads/creativo.md` | Standing out without hiding the brand, one message, when the brand shows up, outcome and feature, naming who it's for, seasons, and the five questions before launching an ad | `/ads`, `/spy` |

- **A new rule from a creator** comes into a skill as PRACTITIONER or OPINION until it's
  checked. Once checked, its verdict and its source go in the matching file, and the
  skill links there instead of repeating it.
- **Evidence doesn't decide alone.** Almost none of it was measured on short video or
  in the case's market. It says where to start; the case's own numbers say what stays
  (`medicion.md`, section 4).
- **What's under "Do not repeat as fact"** isn't said in a piece, a caption or a reply,
  even if a reference says it.
- The files are read again when a platform changes what it counts, or once a year.

## What the owner does, not the factory

Posting and scheduling, talking with people, paying, approving every expense (image
credits too) and filming. Answering the comments in the first hour after posting, and
sending what was promised to whoever commented the word. If they want, about twenty
minutes a day commenting with something useful on accounts in the niche; the factory doesn't comment. The factory prepares and leaves everything ready, in order, in
`caso/PENDIENTES.md`.

## So the thread isn't lost

- One session per shift or per task. If it runs long, write a short handoff (what was
  done, what was decided, the next step) and continue in a new session.
- What was decided goes to the case file where it lives, not just to the chat.
- The non-negotiable rules are in `CLAUDE.md` and in `caso/REGLAS.md`.
