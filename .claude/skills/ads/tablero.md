# The paid ads dashboard

Reference for `/ads`. One row per week and per ad in `caso/PAUTA.md`.

## What gets recorded

| Block | Columns | Who brings it |
|---|---|---|
| **Spend** | Money spent, per ad | The owner, from the platform |
| **Traffic** | People reached, cost per thousand views, unique percentage who clicked, times the same person saw it (frequency). In video: percentage that gets past 3 seconds and clicks ÷ plays to 75 % | The owner, from the platform |
| **Action** | How many took the first funnel step, cost per action | The case's channel (`caso/EMBUDO.md`), through each ad's tag |
| **Qualified** | How many answered the question and are in the segment, cost per each one | The owner, from their conversations |
| **Progress** | How many moved to the next step, percentage | The owner |
| **Customer** | New customers, cost per customer | The owner |
| **Money** | Only if there's a price: revenue from those customers and how much comes back for each peso spent | The owner |

An ad's views, followers and likes don't go on the dashboard. They
don't decide anything.

## What to fix based on the symptom

| What you see | Where the problem is | What gets changed |
|---|---|---|
| Few people reached for the money spent | The audience is too narrow or the platform doesn't like the ad | Open up the segment or change the ad |
| Many see it and few click (unique click rate below 0.90 %, `metodo.md`) | The hook or the promise | Another hook, same offer |
| They click and don't take the first step | The storefront or the jump to the channel | The profile, the link, the first message |
| They take the first step and don't continue | The reply: it's slow, doesn't answer what was promised or asks too much | The three messages and the reply time |
| They talk and don't buy or don't install | The offer: it doesn't attract or isn't believed | The offer and the proof, not the ad |
| It was going well and drops without anything changing | The same people have seen it many times: frequency above 1.5 in the test, or cost per action double the first week's (Meta calls it fatigue) | New ads or a new audience |
| Cost per thousand views is more than 20 % above the country's | The platform doesn't like the ad, or the audience is too small | Open up the audience or change the ad |
| The action is cheap but it's people who aren't in the segment | The targeting or a hook that's too broad | Name the segment in the hook |

## How it's decided

- Compare ad against ad, and week against week of the same case.
- A small difference with few actions is noise. Say so.
- Cost per action only means something next to progress: a cheap action that doesn't
  progress is more expensive than an expensive action that does.
- When there's a price, the final math is simple: what it costs to bring in a customer against
  what that customer leaves. While there's no price, that math doesn't exist and the test
  is judged against the cutoff in `caso/EMBUDO.md`.

## Where this comes from

The blocks and the symptom table organize what teams that
sell with ads explain in public (among them, 30X's public class on Meta ads and
AI, December 2026). The thresholds with a number come from `metodo.md`, where each one
has its source and its strength. What has no source is a working rule of the factory
and gets corrected with the case's data.
