---
name: media-factory
description: The factory's guide. Says in what order the skills are used so it works end to end, from setting up a case to running ads, and what the owner does at each step. Use it when the owner opens a new session and asks where to start, types /media-factory or asks for the factory's guide.
---

# Media Factory

That's the name of this factory's engine when it's published: `FABRICA.md` (the
blueprint), `.claude/skills/` and `motor/`. The business side lives in `caso/`.

## Before the first shift (once per case)

0. **The way in.** The stage (Liftoff, Fit or Scale) and what hurts the owner
   (`FABRICA.md`, "The way in"). If they arrive with an account already running, the
   audit comes first. Both end up written in `caso/EMBUDO.md`.
1. **Set up the case.** In `caso/`: `ICP.md` (who), `OFERTA.md` (what can be said),
   `MARCA.md` and `ESTILOS.md` (how it looks), `REGLAS.md` (what not), `EMBUDO.md` (the
   channel, the steps and what counts as validation). Every claim with its origin.
   `MARCA.md` carries "Perception", which `/art` builds (step 4).
2. **Connect.** `caso/ACCESO.md`: the accounts, the links to the channel with each
   network's tag and, if there is one, read-only access to the stats.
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
