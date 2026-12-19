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
   can't be known, say so and propose the question that clears it up. Then the code: the
   one main reason it was won or lost, with the quote that shows it. Fit, value for the
   price, effort to get started, trust, timing, or staying with how they do it today. One
   code per conversation, so they can be counted across shifts.
5. **Reply like this.** The message ready to paste, in the tone of `caso/MARCA.md` and
   within `caso/OFERTA.md`. No pressure and no promises.
6. **Next step**, with a date: the next step in `caso/EMBUDO.md`. No video calls,
   unless it's an organization. Writing once isn't permission for later offers: the
   follow-ups are the ones the case allows (`FABRICA.md`, "The funnel is a plug").
7. **Was it a fit?** If the business is in the offer's "who it's not for", the best
   reply is to tell them so; that counts as a good conversation.
8. **How long the first reply took,** if it's known (the inbox measures it, or the time
   of the messages). A late reply weighs on the score even if the text is good: an
   interested person who waits cools off.

The evidence behind these points (follow-up questions, adapting the pitch, refuting
the objection, reply time, social proof) is in `../media-factory/persuasion.md`, section
6. What it says not to repeat as fact isn't used in a reply either.

## After

- If a new question came up, add it to `caso/RESPUESTAS.md` with its answer and a
  shortcut (`/word`), to save it the same way as a quick reply in the app and in the
  inbox.
- If a pain or an objection came up, take it to `caso/ICP.md` marked as seen in
  conversation, and to `caso/IDEAS.md` with source `cliente`. Keep its count: in one
  conversation it's a lead; in two, it's watched; in three or more, said without being
  asked, it can be written as a fact about the customer. What the person answers to a
  question from the standard reply doesn't count as said without being asked.
- The code goes with the conversation in `caso/conversaciones/`. The shift counts them
  and says them as "6 of 9", not as percentages; with fewer than five in a group (a
  trade, a network), it's a lead.
- If the person moved forward or dropped off at a funnel step, count it in
  `caso/EMBUDO.csv`.
- Remind the owner to log the conversation in POURSA (in the Bitácora, POURSA's log),
  with its channel.

## Limits

This skill advises. It doesn't send messages or reply for the owner. If the case's
inbox comes with an AI assistant, it stays as a draft: it suggests, and never replies
on its own.

## Where this comes from

The code per conversation, counting without percentages and when what the customer says
becomes a fact: from marketingskills (Corey Haines, MIT license), its
sales-enablement, product-marketing and customer-research skills. Asking before
sending offers: from its sms skill, the WhatsApp part. Put in our own words.
