---
name: study
description: Studies the niche's creators. Finds the videos and carousels that beat their author's usual, discards the ones that were paid, breaks them down into hook, proof and payoff, and fills the bank of what works that the machines feed on. Translates each idea to the case without copying. Use it when the owner types /study, asks to research what's working in the niche, or brings an account they liked.
---

# Study

The list of accounts is in `caso/CREADORES.md`. If it's empty, ask the owner for 5 to
10 accounts and propose others, without studying them until the owner approves them.

The study looks at organic content: what an account posts, with video and without video
(photos, carousels, cards). Ads and what people ask for in public are `/spy`'s
job.

It is the first level of the cascade (`FABRICA.md`, "The machines and the cascade"): what it
leaves in `caso/BANCO.csv` is what the machines read. A badly measured row flows down
badly into everything else.

## Who gets studied

From 6 to 12 accounts, mixed:

| Type | How many | What for |
|---|---|---|
| Direct | About 4 | They speak to the same customer with a similar product |
| Neighboring | About 4 | The same customer with another product, or the same problem with another customer |
| Format | From 2 to 4 | From another niche, and they stand out for how they do it. They're marked "outside the niche", and it's stated which machine they're studied for. They teach the technique that works, not the face the case should have |

At least two of a size close to the case's (up to about ten times its followers). The
big ones teach the form; the close ones, what a small account can achieve.

If the case already has an account with history, it's the first one studied: it's the
audit in `FABRICA.md` ("The way in"), and its peaks go to the bank with
`fuente` (source) `propio` (own).

The accounts studied are ones that show a product or a brand. A news account is not a
reference: its format works because it's a media outlet, and a brand that imitates it
deceives. If the owner rules out a type of reference, it's written down in
`caso/CREADORES.md` and not proposed again.

## Steps

1. **Gather.** For each account, its last 30 posts or more, with their numbers.
   - Instagram: lookup of public professional accounts through the Meta API, with the
     token from `caso/ACCESO.md`. In the browser, the profile's reels tab
     shows each one's views; likes and comments show when you open
     each piece.
   - TikTok and YouTube: with the browser and the case's brand account, or with the
     links the owner passes along. What each network shows and how to read it is in
     `.claude/skills/spy/fuentes.md` (on TikTok, the median is taken from the profile, which
     shows views; search shows likes).
   - Only look: don't follow, don't comment, don't like and don't download.
     No scrapers or tools that break the network's terms.
2. **Measure the usual.** The account's median in the measure available (views if
   there are any; if not, likes and comments), with 12 pieces at minimum and preferably 30. Pieces
   younger than ten days don't go into the median yet: they're still collecting. Each
   piece gets its multiple (its number ÷ the median):
   - more than 3 times: it **stands out**, and it's a signal;
   - between 1.5 and 3: it's a lead;
   - less than 1.5: it's the usual.
3. **Remove the paid ones.** A piece with many views and almost no likes or
   comments was probably paid. Compare its ratio (likes ÷ views) with
   that of the account's peaks: if it's below a tenth, mark it "pauta probable"
   (likely paid), and it doesn't count as an organic peak. What was paid says what the
   account wants to sell, not what people like.
4. **Pick the standouts.** Say by which measure and by how much. If the account has few
   posts, say so.
5. **Break down** each one:
   - Hook: what it says or shows in the first 3 seconds, in quotes exactly as it is,
     only to study it. Its type and its form (the number from "The hook forms" in
     `.claude/skills/shift/guion.md`).
   - Proof: what it shows so people believe it.
   - Mechanics: how it compels people to keep going. In a video, what stays on screen,
     how often the frame changes and how it moves from one stretch to the next. In a
     carousel, what compels the swipe (`.claude/skills/art/matrices.md`, section 13).
   - Payoff: what it closes with and what it asks for (a word to comment, sending it to
     someone, a link).
   - Format, length and the machine that would make it in the factory.
   - Caption: the first line, whether it asks something, what it asks for and what
     hashtags it carries.
   - Why it might have worked. It's a hypothesis; write it as a hypothesis.
   - Whether it depends on the person (their fame, their face) or can be transferred.
6. **Compare the pair.** For each standout, find an ordinary piece in the same account
   from a close date (the same day if there is one) and put them side by side on the four
   levers of `.claude/skills/shift/guion.md`: the topic, who it touches, the first
   seconds and timeliness. The lever that changes between the two is the strongest
   hypothesis for why one broke out. Without a pair, the explanation is worth less: say so.
7. **Compare the top third with the bottom third.** In each account, sort the pieces
   by multiple and compare the top third with the bottom one: how many of each hook
   form, the hook's length, whether the first frame is already moving, at what second
   the promise pays off, and where the request goes. Hooks that fit no form are read
   one by one: that's where new forms show up, and they're added to the bank of forms in
   `guion.md`. If a form shows up at the top and at the bottom, the form isn't what decides, but
   the concrete: the object, the number, what gets delivered.
8. **Say how far it goes.** About 40 pieces from 6 accounts support a claim; 12
   give a lead. The deliverable says so.
9. **Translate** the transferable ones to the case: with the voice and tone of `caso/MARCA.md`, a
   style from `caso/ESTILOS.md`, written for `caso/ICP.md` and within
   `caso/OFERTA.md`. The structure is taken. Nothing is copied.
10. **Save:**
    - Each standout and each useful lead, a row in `caso/BANCO.csv` (below),
      with the machine that will use it.
    - Each idea in `caso/IDEAS.md`, with source `tarea` and the original link.
    - The medians, the standouts, the likely paid ones and the top third against
      the bottom one, in `caso/MERCADO.md`, with the date.
    - The captions and hashtags noted stay for `/caption`'s study.

**Reading the numbers.** Why the median and not the average, how noisy a rate is on few
views, and how to read a retention curve: `../media-factory/medicion.md`. What a hook, a
story and a payoff do, by the evidence: `../media-factory/enganche.md`.

## The bank: `caso/BANCO.csv`

One row per studied piece that's useful. It's what the machines read when they build the batch.

| Column | What goes in |
|---|---|
| `fecha` (date) | When it was looked at |
| `fuente` (source) | `tarea` (study), `espia` (spy), `dueno` (owner) or `propio` (own) |
| `cuenta`, `enlace`, `red` (account, link, network) | Where it's from |
| `formato` (format) | `reel`, `carrusel` (carousel), `foto` (photo) or `historia` (story) |
| `maquina` (machine) | `video-codigo` (code-built video), `video-ia` (AI video), `carrusel` or `historia` |
| `medida`, `multiplo` (measure, multiple) | What it was measured with and how many times its median (`sin mediana`, "no median", if it couldn't be done) |
| `organico` (organic) | `si` (yes), `pauta probable` (likely paid) or `no se sabe` (unknown) |
| `forma_gancho`, `tipo_gancho` (hook form, hook type) | The number of the form and the type |
| `gancho` (hook) | Exactly as it is, only to study it |
| `mecanica` (mechanics) | How it compels people to keep going |
| `cierre` (closing) | What it asks for and how |
| `por_que` (why) | The hypothesis |
| `traducible` (translatable) | `si`, `no` or `depende de la persona` (depends on the person) |
| `usado_en` (used in) | Your own pieces that took it |

Your own pieces that win come in with source `propio` and weigh more than anyone else's.
A row used three times without winning is marked in `por_que` and stops being
proposed.

## Deliverable

A short table: account, piece, how much it beat the usual, whether it's organic, hook and its
form, the lever that changed against its pair, the machine and the translated idea.
Below it, how many pieces and how many accounts were looked at, and whether it's enough to make a claim or is a
lead. At the end, the three you recommend producing first and why.

## How often

Once a month. Sooner if a machine ran out of new rows in the bank or the owner
brings an account.

## Where this comes from

Leaving the youngest pieces out of the median: from marketingskills (Corey Haines,
MIT license), its reverse-engineer-marketing and analytics skills, put in our own words.
