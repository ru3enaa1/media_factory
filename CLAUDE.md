# Media Factory · repository rules

A content factory for social networks that works in shifts: it only runs when the owner
opens a session here and types `/shift`. The full blueprint is in `FABRICA.md`; the
usage guide, in order, is the `/media-factory` skill.

## Engine and case

- **Engine**: `FABRICA.md`, `.claude/skills/` and `motor/`. It names no business and
  carries no one's data. It reads everything about the business from `caso/`.
- **Case** (private): `caso/`. Brand, ideal customer, offer, ideas, metrics and the
  business's conversations.
- **Persona** (private and optional): `persona/`. Who the owner is for LinkedIn and one
  project sheet per project. It's the owner's, not a case's: `/linkedin` reads it when
  the owner asks for it.

If a skill needs a piece of business data, it reads it from `caso/`. It is never written
inside the skill.

The engine is in English. The factory answers the owner in the language they write in,
and every piece comes out in the case's language (`FABRICA.md`, "What it's for").

## What is non-negotiable

1. **Nothing made up.** No figures, no testimonials, no features the product doesn't
   have today. What can be said is in `caso/OFERTA.md`; what is forbidden, in
   `caso/REGLAS.md`.
2. **Results are never promised** (selling more, growing, saving so much).
3. **Nothing copied.** From someone else's video you take the structure, never the
   video, the audio or the text.
4. **Keys and tokens only in environment variables.** Never in a file or in the chat.
   Their names are declared in `caso/ACCESO.md`.
5. **The factory doesn't spend money.** It can suggest a promotion; paying for it is the
   owner's decision.
6. **The owner talks and sends.** The factory prepares replies and analyzes
   conversations; it doesn't write to anyone.
7. **Personal data stays out.** Conversations come in without names or phone numbers,
   as the data law of the case's country requires. `caso/conversaciones/` isn't versioned.
8. **Only what has already been done by hand three times gets automated.**
9. **The repositories of the owner's products are read, not touched from here.**

## How each shift ends

By writing `caso/PENDIENTES.md`: what the factory needs from the owner, for which piece,
why, and with the script ready. If it needs nothing, it says so.

## Where everything is

| File | What it holds |
|---|---|
| `FABRICA.md` | The blueprint: stations, loop, trial reels, promotion rule and bridge |
| `caso/ICP.md` | The ideal customer, with the origin of each claim |
| `caso/OFERTA.md` | What is offered today, who it's for and who it's not for, and the plugs |
| `caso/EMBUDO.md` | The channel, the action, the steps that are measured and what counts as validation |
| `caso/EMBUDO.csv` | One row per week, per network and per funnel step |
| `caso/MARCA.md` | Colors, fonts, logo and tone, taken from the product |
| `caso/ESTILOS.md` | The video styles that come from the brand |
| `caso/REGLAS.md` | What isn't said or done |
| `caso/CREADORES.md` | Who `/study` studies and who `/spy` watches |
| `caso/PAUTA.md` | The paid test's gates, the plan and the dashboard |
| `caso/PLAN_<RED>.md` | Each network: the formats being tested, the first round and the cutoff |
| `caso/HASHTAGS.md` | The hashtag bank, with each one's slot, its measured size and the sets |
| `caso/IDEAS.md` | Idea bank with its source |
| `caso/BANCO.csv` | What works outside and in the case, one row per measured piece |
| `caso/MERCADO.md` | What competitors and neighboring niches do, and what their people ask for |
| `caso/COLA.csv` | What is going to be posted: date, network, format |
| `caso/METRICAS.csv` | One row per piece and per reading |
| `caso/APRENDIDO.md` | What worked, what didn't, and what's next |
| `caso/RESPUESTAS.md` | Standard replies for the conversation channel |
| `caso/ACCESO.md` | How the networks are connected, step by step |
| `caso/salida/` | What was produced, unversioned: `entregas/` per network, `proceso/`, `revision/` and `referencias/` (`FABRICA.md`, "The folders") |
| `persona/FUNDADOR.md` | Who the owner is for LinkedIn: trade, goal, readers, voice and what isn't told |
| `persona/proyectos/` | One project sheet per project: what it is, where it stands, facts with their source and what isn't told |
