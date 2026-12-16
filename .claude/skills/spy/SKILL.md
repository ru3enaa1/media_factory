---
name: spy
description: Looks at what competitors, neighboring niches and format references from other industries run as paid ads on Meta, YouTube and TikTok, and what their people ask for in public. Pulls out the format that repeats and translates it to the case. Use it when the owner types /spy, asks which ads work for others or asks to study a brand's format.
---

# Spy

The advertisers are in `caso/CREADORES.md`. How each source is looked at is in
[fuentes.md](fuentes.md): read it before opening the browser.

## Who gets watched: three rings

| Ring | Who it is | What is taken |
|---|---|---|
| 1. Competitors | Sells the same thing to the same customer | Everything: what they promise, to whom, with what proof and where it leads |
| 2. Neighbors | The same customer with another product, or the same problem with another customer | The pains they name and the words they use |
| 3. Format references | Another industry. Ads the owner likes or that have been active for a long time | Only the format: rhythm, type of shot, order of the parts. The promise is not taken |

If a ring is empty in `caso/CREADORES.md`, propose names and wait for the owner to
approve them. Ring 2 is also filled by searching for the words of the problem
(`caso/ICP.md`).

## Steps

1. **Go through the sources** of each advertiser, in the case's country. Ad sources
   first; organic accounts are `/study`'s job.
2. **Choose what to look at.** The oldest active ads and the ones with several
   versions of the same idea (the brand is testing it). An ad that has been active for
   months **probably** works: it's a clue, not proof.
3. **Fill in the sheet** for each one, with each finding marked seen, inferred (concluded
   from what was seen) or not found. Not finding a brand in an ad library, in a country
   and on a date, says only that: not that the brand doesn't advertise. The sheet:
   - Hook: what it says or shows in the first 3 seconds.
   - Promise and proof.
   - CTA and where it leads (chat, app store, page, form). It's their funnel: note it
     to compare with `caso/EMBUDO.md`.
   - Format (person to camera, screen, hands, animation, text only) and length.
   - How it looks: the sheet in `art/matrices.md`, section 9 (where its dominant color
     goes, the rhythm of the grid, how they show the product, which devices are a
     signature). The whole account is looked at, not just the ad.
   - Caption: the first line, whether it asks something and which hashtags it carries.
   - Since when it has been active and how many versions it has.
4. **Listen to their people.** In the comments on their pieces and in the app store
   reviews: what they ask for, what they complain about and in what words. Count how
   many times each thing comes up. Who said it is never saved. A complaint becomes a
   theme from five times, spread over more than a month. The ones that come after a recent
   change to their product are the most useful, and those from the case's segment weigh
   more than many from outside it.
5. **Compare with `caso/OFERTA.md`:** what they promise that the case cannot promise,
   and what gap they leave.
6. **Pull out the common format.** What repeats among the longest-running ones, above
   all in ring 3: how they open, how long they take to show the product, how they
   close. Write it as a template with its parts and its seconds, and test it with the
   case's message.
7. **Save:**
   - The data, with date and source, in `caso/MERCADO.md`.
   - The ideas in `caso/IDEAS.md`, with source `espia` and the link.
   - The hashtags seen in `caso/HASHTAGS.md`, as unmeasured candidates.
   - The longest-running ones and the template from step 6, one row each in
     `caso/BANCO.csv`, with source `espia` and the machine that would make them (the
     columns are in `/study`). `multiplo` gets `sin mediana` (no median), and
     `por_que` gets how long it has been active and how many versions it has.

## Deliverable

- One table per ring: advertiser, the longest-running one, hook, format and destination.
- What people ask for and complain about, with counts.
- The format template that came out of step 6.
- What couldn't be seen and why.

## How often

Rings 1 and 2: once a week at most. Ring 3: when the owner adds a
reference.

## Limits

- In the browser you only look. No following, no liking, no commenting and no
  downloading any video.
- No scrapers or tools that break the network's terms.
- The structure is taken. No text, image, audio or video is copied.
- Nothing seen authorizes saying something that `caso/REGLAS.md` forbids.
- No source shows how much a commercial ad spent or sold. Whatever is concluded is
  written as a hypothesis, and why the brand did something is never stated as known.

## Where this comes from

The marks seen, inferred and not found, and when complaints make a theme: from
marketingskills (Corey Haines, MIT license), its competitor-profiling and
customer-research skills, put in our own words.
