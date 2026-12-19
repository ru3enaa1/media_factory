---
name: ads
description: Prepares and reads a paid ad test to speed up the market test. Checks whether the case is ready, builds the plan with a spending cap, the ads, the reply messages and the weekly dashboard, and says what to fix based on the symptom. It doesn't pay or launch anything. Use it when the owner types /ads, asks whether it's time to run ads, asks to build a campaign or brings the numbers from one.
---

# Paid ads

Paid ads buy speed: they put the message in front of more people in fewer days. They
don't fix a message that doesn't work or a funnel that doesn't answer. That's why this
skill starts with the gates and only then builds ads.

Everything about the business is read from `caso/`. The plan and the readings are saved
in `caso/PAUTA.md`. In this folder, `metodo.md` says how a test is built and decided on
each network (structure, daily budget, thresholds, when there's a winner, policies),
with the source and the strength of each rule; `tablero.md` says how it's read.

**The factory doesn't spend money.** It prepares, proposes and reads. Creating the ad
account, adding the payment method, approving the budget and launching are done by the
owner.

## The gates

No spending is proposed until all four are open. If one is missing, the deliverable
is the list of what's missing.

| Gate | Opens when |
|---|---|
| **The cutoff** | `caso/EMBUDO.md` says what number, and by what date, counts as validating or discarding |
| **The reply** | Someone answers the case's channel within minutes during business hours, with ready answers (`caso/RESPUESTAS.md`). Lots of interested people and nobody replying in time is money lost |
| **The storefront** | The profile answers three questions: what it does, what proof there is and how to take the first step. A fixed link to the channel. What's pinned at the top is what best explains and sells, not what got the most views |
| **The cap** | The owner wrote down how much they're willing to lose in the test. It's a total cap, not a daily quota |

A fifth helps but isn't required: an organic piece that already brought action. Without
it you can still run ads, and then the ad tests a hypothesis, it doesn't scale a winner.

## The plan

1. **What's being tested.** One question per test: which message, which segment or which
   format brings the cheapest action. Everything else stays fixed. It's written as a
   hypothesis with a number, along with the scenarios: what to do if the cost goes up or
   if nobody replies (`metodo.md`, section 1).
2. **The ad's funnel.** Depending on the price of what's sold (`caso/OFERTA.md`):
   - Low price or free: from the ad to the direct action (the channel in
     `caso/EMBUDO.md`).
   - High price or a sale that needs explaining: from the ad to a conversation or an
     appointment, with questions that filter first.
   - No offer that closes on its own: a useful gift (a class, a template, a
     trial) in exchange for the contact.
3. **Who.** The hypothesis from `caso/ICP.md`, turned into location, age and interests.
   It's written as a hypothesis. Uploading a customer list to the platform to find
   lookalikes is processing personal data: only with each person's permission and
   within the law of the case's country.
4. **How much and until when.** The total cap, the network, the daily budget worked out
   with the formula in `metodo.md` (sections 2 and 3), the target cost per action
   (section 6), an early first reading (when about a fifth has been spent) and the
   date it stops even if money is left over. The cap is set as the campaign's total
   budget, because a single day can overspend. Nothing is touched in the first 7 days.
   The factory proposes; the owner approves every figure.
5. **The ads.** Three to five depending on the cap, in a single ad set:
   - They come from pieces that already exist (every piece is made "ad-ready",
     see `FABRICA.md`) or are written with `.claude/skills/shift/guion.md`.
   - Shape: hook, problem, solution, proof and action. The hook is a customer's
     question, an idea that goes against the usual, or a line that calls out the
     segment.
   - Simple recording: the product in hand or a person talking to their phone,
     no production. A still image is also tested.
   - Between ads only one variable changes (the angle, the person or the format), and
     the change has to be noticeable: changing the background doesn't count. Each one
     gets a letter, its own tag in the link and its own prefilled text ("Hi, I saw
     ad B"), so you know which one brought each person.
   - Each one answers the five questions in `creativo.md` before it's launched. Two
     "no" answers and it isn't launched.
   - They follow `caso/REGLAS.md` and the network's ad policies: no promised results,
     no commercial music, and labeled if they are mostly generated or use a
     generated voice (`caso/REGLAS.md`), or whenever the network's policy asks.
6. **After the click.** Three messages, ready before launch and within the rules of
   the case's channel:
   - The immediate reply, with what the ad promised.
   - A single easy question, which also tells whether the person is in the segment.
   - The next step, clearly stated.
7. **The dashboard.** The columns from `tablero.md`, empty, in `caso/PAUTA.md`.

## The weekly reading

The owner brings the numbers from the platform and from the channel. With that:

1. Fill in the dashboard and work out each ad's cost per action. A number the owner
   didn't bring is written as missing, never estimated.
2. Compare the ads with each other, not against a number from the internet. There's no
   standard that works for every business: the case's benchmark is built from its own
   weeks. One week against the one before isn't a trend: compare against the last six to
   eight, when there are that many.
3. Look up the symptom in `tablero.md` and say what gets fixed: the ad, the reply or
   the offer.
4. Say whether there's enough to conclude, with the test in `metodo.md`, section 5: "not
   known yet", "favorite at X %", "winner" or "tie". Never by eye. The qualified action
   wins (the person answered the question and is in the segment), not the bare action.
   Also say which ad gets turned off (section 6).
5. Compare against the cutoff in `caso/EMBUDO.md` and end in a single call: keep going
   as is, change one thing, stop, or find out. Stopping is also a result. Finding out comes
   first when two counts disagree (the platform's and the channel's): nothing changes until
   it's known why. The reading closes with three short lists: facts, hypotheses and what's
   missing.
6. If what's sold doesn't have a price yet, say so: the ads are buying learning, not
   sales, and there's no return to calculate.

## Deliverable

- `caso/PAUTA.md` with the gates (open or closed, and why), the plan and the
  dashboard.
- The panel (`panel.md`): the dashboard in the terminal, with an empty state from day
  one, and a browser window to customize it. Designed, not built.
- The written ads, each with its letter, its tag and the variable that changes.
- The three reply messages.
- What the owner has to do, in order, in `caso/PENDIENTES.md`.

## Limits

- The ad account isn't created, no payment method is entered, no budget is approved and
  "publish" isn't clicked. That's the owner's job.
- No return is promised. The cases with figures told by people who sell paid-ads courses
  are their own claims: they help you know what to look at, not to expect the same.
- The budget isn't raised because "it's going well" unless the dashboard shows it at the
  step that matters (the action, not the views).
- An ad doesn't say anything the organic piece couldn't say.
