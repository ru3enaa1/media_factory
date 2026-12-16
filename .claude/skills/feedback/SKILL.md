---
name: feedback
description: Analyzes a conversation with a prospect the way a sales coach would. Gives a score, what went well, what cost the sale, the real objection, the suggested reply and the next step. Use it when the owner types /feedback or pastes a conversation and asks how it went.
---

# Feedback on a conversation

It works for any channel where the owner talks with a prospect: chat, direct messages,
email or a transcribed call. Which channel the case uses and what rules it has is in
`caso/EMBUDO.md`.

## Before

1. If the conversation has names, phone numbers or addresses, ask the owner to remove
   them or remove them yourself before saving anything. Only the type of business and
   the city go into `caso/conversaciones/`. If the conversation comes from an inbox
   (`FABRICA.md`, "The funnel is a plug"), copy the text with its labels and its
   fields, never the contacts export, which carries names and phone numbers. A number
   written inside a message is removed too.
2. Read `caso/OFERTA.md` (what is offered today and who it's not for), `caso/EMBUDO.md`,
   `caso/RESPUESTAS.md` and `caso/REGLAS.md`.

## The analysis

1. **Score from 1 to 10** with one sentence: in which message it was won or lost.
2. **What was done well** (up to three things, concrete).
3. **What it cost** (up to three): for example, giving the price before understanding,
   accepting an "I'll think about it" without asking, closing without a next step.
4. **The real objection.** What the person said and what they probably meant. If it
   can't be known, say so and propose the question that clears it up.
5. **Reply like this.** The message ready to paste, in the tone of `caso/MARCA.md` and
   within `caso/OFERTA.md`. No pressure and no promises.
6. **Next step**, with a date: the next step in `caso/EMBUDO.md`. No video calls,
   unless it's an organization.
7. **Was it a fit?** If the business is in the offer's "who it's not for", the best
   reply is to tell them so; that counts as a good conversation.
8. **How long the first reply took,** if it's known (the inbox measures it, or the time
   of the messages). A late reply weighs on the score even if the text is good: an
   interested person who waits cools off.

## After

- If a new question came up, add it to `caso/RESPUESTAS.md` with its answer and a
  shortcut (`/word`), to save it the same way as a quick reply in the app and in the
  inbox.
- If a pain or an objection came up, take it to `caso/ICP.md` marked as seen in
  conversation, and to `caso/IDEAS.md` with source `cliente`.
- If the person moved forward or dropped off at a funnel step, count it in
  `caso/EMBUDO.csv`.
- Remind the owner to log the conversation in POURSA (in the Bitácora, POURSA's log),
  with its channel.

## Limits

This skill advises. It doesn't send messages or reply for the owner. If the case's
inbox comes with an AI assistant, it stays as a draft: it suggests, and never replies
on its own.
