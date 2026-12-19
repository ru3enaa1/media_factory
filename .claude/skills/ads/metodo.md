# The paid test method

Reference for `/ads`. How a small paid test, of about 60 to 500 USD, that leads to a
WhatsApp conversation is built, measured and decided. Each rule says where it comes
from and how strong it is. The figures for the case's country go in `caso/PAUTA.md`.

Read on 2026-12-15. Platforms change their rules: before launching, check the OFFICIAL
items again.

**Strength.** OFFICIAL: the platform says it. STUDY: it has a method or a sample.
PRACTITIONER: explained by people who run ads every day. OPINION: no method. FACTORY: our
own working rule, drawn from the above, corrected with the case's data.

## 1. Before spending

- **The hypothesis has a number and is written first.** "At least X out of every Y who
  click will write", with the cap in dollars and the cutoff date. PRACTITIONER
  (Savoia, Stanford).
- **Don't stop because you peeked halfway.** Looking at the result over and over and
  stopping when "it looks good" inflates false winners. STUDY (Evan Miller, 2010).
- **Scenarios written before launching.** If the cost per conversation goes up 20 %, what
  to do; if nobody answers the first question, what to do. PRACTITIONER (Navarro).
- **Paid ads speed up what already works.** They don't fix an offer, a price or a
  funnel that doesn't answer. PRACTITIONER (Navarro).
- **The signal that counts is the one that costs something.** From less to more: writes,
  answers the question, installs or signs up, keeps using it in the second week, pays.
  Praise isn't data. PRACTITIONER (Strategyzer, Y Combinator).

## 2. Meta, from the ad to WhatsApp

### Structure

- **One campaign and one ad set.** Meta published a formula: weekly budget ÷ (cost per
  result × 50) = how many ad sets the budget can support. With 60 to 500 USD it comes
  to one. OFFICIAL, cited by a third party (ppc.land, Oct-2026).
  With a small budget, consolidate. PRACTITIONER (Jon Loomer).
- **Objective.** Engagement › Messaging apps › WhatsApp, optimizing for
  conversations in the first round. In the second, the "Leads" goal inside Engagement
  is tested: Meta reports 24 % lower cost per lead across 116,000 campaigns (November
  2024); it isn't available in the European Union, the United Kingdom, Japan or South
  Korea. OFFICIAL (whatsappbusiness.com). The order is FACTORY.
- **Audience and placements.** Advantage+ with the country and ages 18 and up;
  Advantage+ placements. OFFICIAL (WhatsApp's guide for small businesses). Watch out: in
  someone else's test, Advantage+ brought cheaper and less qualified contacts. Weak
  STUDY. That's why quality is measured (section 4).
- **What gets connected.** The Facebook page with the WhatsApp number. The ad can
  also be created from the WhatsApp Business app: Tools › Advertise.
  OFFICIAL.
- **Knowing which ad each chat came from.** A different prefilled text per ad,
  with its letter ("Hi, I saw ad B"), and a label in the app. The feature is
  OFFICIAL; the use, FACTORY.

### Budget

- **The daily minimum** depends on the currency and on what's being optimized. Ads
  Manager calculates it for each account. OFFICIAL.
- **An ad set's daily budget** ≈ expected cost per conversation × 50 ÷ 7. If that
  isn't affordable, accept "Learning limited" and aim for at least half: about 25
  conversations a week. FACTORY, based on Meta's formula and PRACTITIONER (Loomer:
  "a guide, not a rule").
- **Example.** 60 USD: about 8.5 a day for 7 days. 500 USD: about 35 a day for
  14 days. FACTORY.
- **The real cap** is set as the campaign's total budget or as the account's spending
  limit. A single day can overspend: up to 25 % according to the documentation (OFFICIAL)
  and up to 75 % according to Loomer (PRACTITIONER).

### Learning

- It exits with about **50 results in the 7 days** after the last significant
  edit. OFFICIAL, cited by a third party.
- **Significant edits:** audience, placements, optimization event, bid, a new
  ad, a pause of 7 days or more, a big budget change. Going from
  100 to 101 doesn't reset it; from 100 to 1,000 can. OFFICIAL, cited by a third party.
- **Rule:** nothing is touched in the first 7 days. FACTORY.

### The testing tools

- **Meta A/B test:** up to 5 versions, nobody sees two, 1 to 30 days, same
  budget per version. With fewer than 7 days it may not conclude. The lowest cost
  per result wins, and Meta calls a confidence of 65 % or more a "winner"; the person who
  cites it calls it "a low bar". OFFICIAL, cited by a third party. Here, 65 % is a hint.
- **Creative testing inside Ads Manager (2025):** up to 5 ads, with a
  share of the budget, up to 30 days; what's learned stays in the ad set.
  PRACTITIONER.
- **Several ads in the same ad set aren't an experiment:** the algorithm splits
  spend and audience as it likes. Only the A/B test evens things out. FACTORY.

## 3. TikTok, from the ad to WhatsApp

- **First, Promote from the app.** Path: Get leads › Other messaging
  apps › WhatsApp. It requires a business account, takes up to 5 videos or photos,
  reaches only people 18 and up with WhatsApp installed and is "available to select
  customers and regions". If the option doesn't show up, the region doesn't have it: note it down.
  The video has to be published in the account's region. The order isn't
  refunded. OFFICIAL (Jun-2025 and Jul-2026).
- **Promote's minimum** isn't in the official help. A practitioner gives 3 USD a
  day, for 1 to 7 days, with original sound or sound from the commercial library. PRACTITIONER
  (Sprout Social, Sep-2025).
- **Ads Manager doesn't fit comfortably in 500 USD.** Campaign over 50
  USD; ad group over 20 USD a day. One ad group for 7 days is 140 USD. With 500,
  two ad groups at most. OFFICIAL (Jul-2026).
- **Path to WhatsApp there:** Lead generation › Instant messaging
  apps, with the "Clicks" goal. The "Conversations" goal requires a messaging
  partner and a WhatsApp Business API number. Dayparting is set to
  only the hours when someone can reply. OFFICIAL (Oct-2025).
- **Budget:** wait at least 2 days before changing anything, change at most
  50 % each time, and if it's Smart+, don't edit for 7 days. Learning is measured by 50
  conversions, with no time limit. OFFICIAL.
- **Creatives:** 3 to 5 per ad group, very different. Hook in the first 6
  seconds and the proposition in the first 3. Vertical, with sound and subtitles,
  homemade, with people on camera. Between 21 and 34 seconds. "Quick demos
  with subtitles tend to beat a person talking to camera." Shot on a phone.
  OFFICIAL (Jun-2025 and video guide).
- **Refresh** every 2 to 4 weeks or when performance drops. OFFICIAL; another source
  says every 7 days.
- **Promoting an organic post (Spark Ads):** works for lead
  generation; instant messaging isn't on its list. A private video
  becomes public when it's promoted. OFFICIAL (Jun-2026).
- **Split test:** 7 to 60 days, with a budget that gives 80 % power.
  With 500 USD it's almost never enough. OFFICIAL (Nov-2026).

## 4. What's measured and in what order

A chain: if one link fails, it muddies the ones after it. Fix the first one that
fails. PRACTITIONER (Navarro, adapted to WhatsApp).

| # | Link | Reference threshold | Strength |
|---|---|---|---|
| 1 | Cost per thousand views | No more than 20 % above the country average (`caso/PAUTA.md`) | PRACTITIONER |
| 2 | Unique click rate of each ad | Above 0.90 %. Below that, record another one | PRACTITIONER, in info products |
| 3 | From click to conversation | No public benchmark: it comes from the case's first week | FACTORY |
| 4 | Cost per conversation | No independent benchmark: what circulates are vendor figures. It comes from the first week | OPINION for what circulates |
| 5 | Qualified conversation: answers the question and says what business they have | Decide with this one, not the previous one | PRACTITIONER (Loomer: an ad with fewer contacts can bring better ones) |
| 6 | Frequency | Below 1.5 in the test. Vendors set the alarm at 2.5 to 3 | PRACTITIONER and OPINION |

In video, also:

- **Hook:** percentage that gets past 3 seconds.
- **Call to action:** link clicks ÷ plays to 75 %.
- **Body:** retention from start to finish.

PRACTITIONER (Navarro).

When Meta shows "Creative limited" (cost per result higher than before, without
reaching double) or "Creative fatigue" (double or more), it's time to refresh. OFFICIAL,
cited by a third party.

## 5. When there's a winner

- **Counts aren't compared by eye.** "5 events can't be told apart from 7." Use the
  Poisson test with the money spent as exposure (Evan Miller's public calculator:
  where it asks for days, enter dollars). STUDY; using dollars is FACTORY.
- **Example.** A brings 12 conversations with 40 USD and B brings 7 with 40 USD. Cost per
  conversation: 3.33 versus 5.71. Poisson test: p = 0.36. Probability that A
  is better: 87 %. The ratio's interval goes from 0.6 to 5.1 and includes 1. You say:
  "A is the favorite at 87 %", not "A won". With the same proportion and triple the spend
  (36 versus 21), p = 0.063 and 97.7 %. For p < 0.05 with the same spend you need roughly
  a 2 to 1 ratio and about 45 results between the two. Our own calculation
  on Miller's formula.
- **Zero results.** With 0 conversations in n clicks, the true rate is below 3/n
  with 95 % confidence ("rule of three"). STUDY.
- **Proportions with little data** (conversations over clicks): Wilson interval,
  not the percentage alone. STUDY.

**How it's said, factory rule:**

| What there is | What's said |
|---|---|
| Fewer than 10 conversations in any ad | "Not known yet" |
| Each ad with 15 or more and p < 0.1 | "Winner", with its cost and its interval |
| Probability of 80 % or more, without the above | "Favorite at X %" |
| Everything else | "Tie" |

And the qualified conversation always wins, not the bare conversation.

## 6. When an ad gets turned off

- It spent **2 times the target cost per conversation without a single conversation**. With
  500 USD you can wait until 3 times. OPINION and PRACTITIONER (Segwise; Motion).
- **The target cost** comes from the case's cutoff and cap: if the cutoff asks for 30
  conversations and the cap is 120 USD, the target is 4 USD. FACTORY.
- Its unique click rate stayed below 0.90 % with more than about a thousand people reached.
  PRACTITIONER (Navarro), with the FACTORY's reach floor.

## 7. How the ad is written

- **For people who don't know the brand:** the situation told in detail, so that
  whoever lives it recognizes themselves; what they get by tapping; and the action step by step ("tap,
  write, and I'll send you the code"). PRACTITIONER (Navarro). The situation is told as a
  scene, never by asking about the reader's condition (section 9).
- **Very different from each other.** They count as different if the person, the angle or
  the format changes; changing the background doesn't count. PRACTITIONER (Loomer, citing Meta, 2025).
  For the test to answer a question, change **one** of those three and keep the others
  still.
- **What sinks an ad:** generic AI-made text, bad audio, everything
  looking like an ad because of how produced it is, and copying competitors. PRACTITIONER
  (Navarro). It matches what TikTok asks for: homemade.
- **The second round is built from building blocks:** the best hook, the best
  body and the best closing, even if they come from different ads. PRACTITIONER
  (Navarro). A hook only goes on a body whose first seconds carry on with what that hook
  opened (`../shift/guion.md`, "The body of the reel").
- **A log of hooks is kept** with their click and their retention. PRACTITIONER.
- **The evidence on the creative itself** (standing out without hiding the brand, one
  message, when the brand shows up, naming who it's for, seasons) and the five questions
  each ad answers before it's launched: `creativo.md`.

## 8. After the click

- **Reply fast.** Greeting and away message turned on. TikTok says that
  replying in under 3 minutes gives up to 2.2 times more engagement. OFFICIAL,
  self-reported.
- **What WhatsApp charges.** With the WhatsApp Business app, messages aren't
  charged. With the API, since July 1, 2025 every message the business delivers
  is charged, and the customer's aren't. Since October 1, 2026 service messages
  are also charged, with 1,000 free a month per number. After a click-to-WhatsApp
  ad, if the business replies within 24 hours, a free period opens
  that can last up to seven days; it only counts if the person wrote from the phone
  app, not from the web or the computer. OFFICIAL (Meta's pricing page,
  read on 2026-12-16). In Colombia, the marketing template costs about COP 46 per
  message and the service one about COP 3 (October 2026 rate). OFFICIAL, cited by
  a third party; Meta announced they go up on January 1, 2027.
- **The app and an inbox at the same time.** With coexistence, the owner keeps replying
  from the phone app and a shared inbox receives a copy of each message.
  What goes out from the app isn't charged and doesn't depend on the window; from the inbox,
  outside the window, it needs a paid template. When connecting, WhatsApp
  Web and the other devices get unlinked and broadcast lists are turned off. There are open bugs
  when connecting: connect on a day with no pieces published. OFFICIAL (Meta and
  Chatwoot's help, Dec-2026).
- **How Meta counts:** "conversation started" is someone who writes for the first time, or
  after 7 days without writing. Results take up to 48 hours to show up.
  OFFICIAL.
- **Qualify before asking for data:** one to three easy questions; whoever doesn't fit
  is told kindly and quickly. An audio in the second message got more
  replies in his cases. PRACTITIONER (Navarro). It's tested; not taken for granted.

## 9. The policies that change the text

- **Personal attributes.** The ad doesn't assert or imply anything about the reader,
  including their financial situation. Meta's example is "Are you bankrupt?".
  Nothing like "Do you have debts?" or "Were you denied a loan?". OFFICIAL.
- **Results.** No getting rich, no making money with little work, no result
  figures without a disclaimer. OFFICIAL.
- **Financial services.** The special category is mandatory in the United States (and
  the credit one in Canada and parts of Europe). A loan ad goes to people 18
  and up, may require a license from the country and doesn't ask for financial data in the ad; there's an
  exception for mentioning a product without letting people get it. If an ad says
  "loan", it's tested separately: the automatic reviewer can stop it. OFFICIAL.
- **TikTok:** original sound or sound from the commercial library.

## 10. Scaling, when there's something to scale with

- You don't scale inside the test. The next round starts with the winners in a
  new ad set. FACTORY.
- Meta doesn't publish how much you can raise without resetting learning; the common practice is
  20 %. TikTok says 50 % max per change; its video guide, 20 to 30 % each time.
  OFFICIAL and PRACTITIONER.
- More budget calls for more audiences and more ads, not the same ad to the same
  people: if frequency goes from 2 to 3 or 4, the cost goes up. PRACTITIONER (Navarro).
- With big accounts, Navarro puts 20 % into making the brand known, 70 % into getting
  contacts and 10 % into selling to those who already signed up. It doesn't apply to a test.

## 11. The ladder

Paid ads come in late. The order that comes out of everything above:

| Rung | What's done | To move up |
|---|---|---|
| 0 · Organic | The factory's pieces, four weeks | The funnel action in green and some real use (people still using it after two weeks) |
| 1 · Minimum paid ads | One ad set, three ads with the angles that did best organically, one week untouched | Cost per qualified action within the target, and a favorite at 80 % or more |
| 2 · Paid ads for learning | The favorite and two new angles, two weeks | About 45 results to declare a winner, and real use that holds |
| 3 · Fit and price | The Sean Ellis survey to those still using it, and the price | 40 % or more would say "very disappointed", with 40 answers or more |
| 4 · Scale | Raise little by little and open new audiences | That the cost per customer holds |

The numbers for each case (how many actions count as green, how much the target costs, the
cap for each rung) go in `caso/EMBUDO.md` and the owner approves them. A rung in
red isn't fixed with more money: change the message, the group or the product, in that
order.

## What the courses leave for the paid version

The free videos from people who sell paid-ads training give the metric chain and
some thresholds, but not how many ad sets or how many ads, the daily
budget, the pace of increases or the campaign objectives. Those answers are above,
drawn from the platforms' documentation and from practitioners who publish them.

## Where this comes from

- **Meta:** developers.facebook.com (click-to-WhatsApp ads, budgets,
  Advantage+ campaigns, split tests, creative fatigue, WhatsApp pricing);
  whatsappbusiness.com (guide for small businesses, leads, metrics);
  transparency.meta.com (advertising standards). The help at facebook.com/business couldn't
  be read directly: what comes from there is marked "cited by a third party"
  (ppc.land, rocketshiphq.com).
- **TikTok:** ads.tiktok.com (Promote, budget, messaging ads,
  learning, Spark Ads, creative best practices, video guide, split
  test).
- **Practitioners:** Jon Loomer (pubcast.jonloomer.com, 2025 and 2026); Motion
  (runneth.com); Sprout Social; Common Thread Collective.
- **Alberto Navarro**, free videos on YouTube: "Cómo bajar el costo por lead en Meta
  Ads: 7 métricas" (How to lower your cost per lead in Meta Ads: 7 metrics;
  youtube.com/watch?v=6Gtd7OJeUQ8), "Guía definitiva para escalar tu inversión de
  lanzamiento" (The ultimate guide to scaling your launch spend; e3_zQKDx6CE), "Qué
  necesitas hacer para subir tu ROAS de lanzamiento" (What you need to do to raise your
  launch ROAS; mdOUO62Wn8g), "Errores en tus anuncios" (Mistakes in your ads;
  GVDOubHopmU), "Invertí $300 en publicidad…" (I spent $300 on advertising…;
  6ENhe-SN-cc), and his interview on the 30X channel (bBwxGOSHb50).
  He works with info-product launches: his thresholds are from that niche. The figures
  from his cases are his own claims.
- **WhatsApp and the inbox:** the WhatsApp Business Platform pricing page
  (Meta, read on 2026-12-16) and Chatwoot's public help (WhatsApp
  channel, coexistence, templates, reports and surveys), with its open bugs
  on GitHub.
- **marketingskills** (Corey Haines, MIT license; read in December 2026): each hook's
  bridge into the body, and the weekly reading that ends in a single call against the
  case's own weeks (`SKILL.md`, "The weekly reading").
- **Fit:** the Sean Ellis survey (40 % "very disappointed"), as POURSA uses it.
- **Statistics and validation:** Evan Miller (evanmiller.org: Poisson, Bayesian
  test, how not to run an A/B test); Brown, Cai and DasGupta (2001) for
  intervals; the rule of three; Savoia (Stanford); Strategyzer; Y Combinator.
