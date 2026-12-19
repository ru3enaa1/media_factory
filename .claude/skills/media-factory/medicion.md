# Reading the numbers: the evidence

Part of the evidence base (`SKILL.md`, "The evidence base"). It says what each platform
number means, how to read a retention curve and how far small numbers can be trusted.
The order of what wins is in `FABRICA.md`, "What counts as a winner"; this file is how
the numbers under that order are read. It is used by `/shift` (Measure and Learn),
`/study` (the usual and the multiple), `/ads` (the weekly reading) and `/bridge` (the
week's measurement).

Read on 2026-12-19. Strength as in `enganche.md`.

## 1. What each platform counts

| Network | Number | What it is | Strength |
|---|---|---|---|
| Instagram | Views | Every play, repeats included. Reach counts each account once. The main number for every format since August 2024 | OFFICIAL |
| Instagram | Skip rate | The share of views that leave in the first 3 seconds. It replaced the share that stayed past 3 seconds in August 2025, and came with a retention chart per reel | OFFICIAL |
| Instagram | Watch time, likes per reach, sends per reach | The three signals the head of Instagram named in January 2025. Likes weigh a little more with followers; sends, with people who don't follow | OFFICIAL |
| Instagram | Watch completion | What the Reels chaining system predicts: watching more of a reel than 95% of the people who watched reels **of the same length**. Length is already accounted for | OFFICIAL |
| YouTube Shorts | Viewed vs swiped away; stayed to watch | Who didn't swipe away, and who stayed past the first seconds. Since March 2025 a view counts every play; the old count is "engaged views" | OFFICIAL |
| Meta ads | 3-second plays | Plays of 3 seconds, or of 97% of the video if it's shorter. Replays in the same impression don't count | OFFICIAL |
| Meta ads | ThruPlay | Watched to the end for videos of 15 seconds or less (the end being 97% of the length), or at least 15 seconds for longer ones | OFFICIAL |

**Hook rate and hold rate** are not Meta metrics. Advertisers build them as custom
columns. Hook rate is 3-second plays ÷ impressions everywhere. Hold rate is ThruPlays ÷
3-second plays in some tools and ThruPlays ÷ impressions in others: always write the
denominator. PRACTITIONER. One vendor benchmark (88,329 sales-objective Meta video ads,
first half of 2026) gives an average hook rate of about 25%, with industries between
about 21% and 29%; it doesn't describe its method, and it says hook rate alone didn't
predict CTR. A reference, not a target.

**In the factory:** hook and hold rate are for paid tests (`../ads/tablero.md`). For
organic reels, the skip rate. Their denominators differ (impressions against views), so
they are never compared with each other.

## 2. Reading a retention curve

YouTube's help defines the base readings, and Instagram describes its chart the same way.
OFFICIAL:

- **Flat:** people watch that stretch from start to finish.
- **Gradual decline:** they lose interest over time.
- **Bump up:** a replay or a share at that point.
- **Dip:** they leave or skip at that moment.
- Every curve slopes down; a flatter one means more engaged viewers.
- Compare with your own videos of **similar length** (YouTube uses your 10 latest).

The six shapes that circulate among creators, checked against those readings:

| Shape | What creators call it | How far it holds | What the factory checks first |
|---|---|---|---|
| Sharp drop at the start, then flat | Bad hook | Holds as a reading of the opening: it's what the skip rate measures. Every video drops some at the start, so compare with your own of the same length | The hook and its first frame (`../shift/guion.md`, section 3) |
| A step down in the middle | One bad moment | Holds: it's YouTube's "dip" | The exact frame of the step: a beat with no image, a card that sat still, the product arriving without a turn |
| Steep fall in the middle | Bad value | Partly: a decline means lost interest, but the slope doesn't say why, and length changes it | Whether the answer arrives before the halfway point ("The body of the reel") |
| A cliff at the end | Bad call to action | Oversimplified: some drop at the end is expected, Meta counts 97% as complete, and a looping reel can bump up at the end | Ignore the last 1 to 2 seconds. Judge the ask by the action it brought, not by the curve |
| Near zero from the start | Bad video | Plausible, but it's the same shape when the network showed it to the wrong people | Whether the views came from followers or non-followers, before blaming the piece |
| Small drop, then almost flat | Going viral | Oversimplified: short videos look flatter by nature and loops inflate the percentages | Sends per reach, likes per reach and followers per reach, not the curve |

**In the factory:** a curve is read against the case's own pieces of the same length,
each dip is marked to a frame in `caso/METRICAS.csv`, and the last seconds are left out.
The shapes are PRACTITIONER labels: they point to where to look, not to the cause.

## 3. Small numbers

**Strength: STUDY (statistics) and FACTORY (the rules).**

- **The median, not the average.** View counts are heavy-tailed: a few pieces take most
  of the views (Cha et al. 2007, a measurement of YouTube's popularity). One piece at
  ten times the usual moves the average and not the median. The own multiple in
  `FABRICA.md` divides by the median.
- **Rates on few views are noisy.** A share rate of 2% has a 95% interval of about 1.1%
  to 2.9% at 1,000 views, and of about 0.4% to 3.6% at 300 views (binomial interval,
  calculated). Below a few hundred views, a rate is a hint.
- **Don't stop at the first good result.** Checking a test after each batch and stopping
  as soon as it looks significant, at a nominal 5%, gives about 26% false winners. To
  detect a change from p to p + δ, each version needs about 16·p(1−p)/δ² views: about
  1,600 to see the skip rate go from 50% to 45%, and about 3,100 to see a share rate go
  from 2% to 3% (Evan Miller, "How Not To Run an A/B Test"). That is why a paid test sets
  its size and its cutoff before it starts (`../ads/metodo.md`).
- **A surprising number is usually a mistake** (Twyman's law, in Kohavi, Tang & Xu 2020,
  *Trustworthy Online Controlled Experiments*). Check the data before celebrating it.
- **Organic posts aren't randomized.** Each one gets a different mix of people, day and
  competition. A comparison between two posts is a hint, never a test.

## 4. When a format can be judged

No platform gives a number of posts. The factory uses a sign test, which is defensible
with few pieces. FACTORY, on STUDY statistics:

- Before posting, write the metric that decides (the one its stage asks for, `FABRICA.md`)
  and the rule: "it wins if it beats the case's own median in N of M pieces".
- If a format had no effect, each piece would land above or below the median like a coin.
  Beating the median **5 times out of 5** happens by chance about 3% of the time; **4 of
  4**, about 6%; **6 of 8**, about 14%.
- So a format is judged after **5 or more pieces**, by medians, changing one thing at a
  time (`../shift/guion.md`, section 8). With fewer it's a hint, and the next batch repeats
  it in three variations.
- This is the same rule as "a format isn't judged on a single piece", made countable. The
  patterns across the whole account still wait for about 30 pieces (`FABRICA.md`, "When
  there is a pattern").

## Do not repeat as fact

- Fixed thresholds such as "a 30% hook rate is good" or "keep viewed above 70% or
  YouTube stops pushing": vendor or forum numbers; no platform publishes one.
- "A flat curve means it's going viral" and "a cliff at the end means a bad call to
  action".
- "The average views of the account": use the median.

## Where this comes from

The retention shapes come from a public reel by a creator (December 2026) that draws six
curves with a label each. They were checked on 2026-12-19 against YouTube's and
Instagram's help pages, Meta's ads help center and system cards, the statistics sources
named above, and our own binomial and sign-test calculations.
