# The factory: the blueprint

A factory with stations. None of them works alone: they start when someone opens the shift
(`/shift`) and stop when the session closes. That way there is no cost beyond the Claude
plan that is already being paid, and there is always a person watching.

## What it's for

To give a project its liftoff and take it all the way to scale: test the market, reach
fit with its customer (product-market fit) and grow with what already works. In the
market test, a product, a service or an app that already has a first usable version is
put in front of its customer with content, and the factory measures whether those people
do something: ask, request, install, use, pay. The result is an answer backed by data to
"does anyone care about this?", as fast and as cheaply as possible.

The signals are not worth the same. From lowest to highest:

1. Views.
2. Engagement: comments, shares and saves.
3. Action: the person takes the first funnel step.
4. Use: they keep using the product.
5. Payment.

An idea is not validated by signals 1 and 2. What number for signals 3 to 5, and by what
date, counts as validating or discarding is decided by the owner before starting and is
written down in `caso/EMBUDO.md`. Without that cutoff, any result can be read as a win.

**Language.** The engine is written in English, but it isn't tied to it. The factory
answers the owner in the language the owner writes in, and every piece (scripts,
on-screen text, captions, replies, posts) comes out in the case's language: the one its
customer speaks, with the tone in `caso/MARCA.md`. The examples in the skills only
illustrate; a piece's words come from the case (`caso/ICP.md`, the conversations), never
from translating an example. What the case and the persona write (`caso/`, `persona/`)
stays in their language too; when they cite a section of the engine, they cite it by its
title in English.

## The way in: the stage and the pain

Before producing, you know what stage the project is in and what hurts the owner. The
stage decides what gets measured and which machines lead; the pain decides where to
start. Both are written down in `caso/EMBUDO.md`.

| Stage | How it arrives | What it looks for | What leads | What counts as progress |
|---|---|---|---|---|
| **Liftoff** (market test) | Usable product, little or no audience | To know whether anyone cares, fast and cheap | Feed (`/study`, `/spy`), the production machines and the funnel | Signals 3 to 5, with the cutoff in `caso/EMBUDO.md` |
| **Fit** (product-market fit) | People already use it | That they stay and pay, and to know which message brings the ones who stay | `/feedback`, `/bridge` and real proof from those who stay, inside the pieces | Use at two weeks, and payment |
| **Scale** | There is fit and an account with history | More of what already works, at a lower cost per action | The account audit (below), tripling winners and `/ads` | Cost per action and its trend |

| The owner's pain | Start with |
|---|---|
| "Nobody sees me": few views, nobody gets past 3 seconds | The hook and what works in the niche: `/study` and `guion.md`, section 3 |
| "They see me but don't follow me" | The profile: `matrices.md`, section 14 |
| "They follow me but don't message me or buy from me" | The offer and the funnel: `caso/OFERTA.md`, `caso/EMBUDO.md` and `/feedback` |
| "It looks cheap" or "it doesn't look like a brand" | `/art` |
| "I want to measure and run ads" | The measures in "What counts as a winner" and the gates of `/ads` |

**If it arrives with an account already running,** audit it first. Its last 30 pieces or
more are measured as in `/study` (its own median, each piece's multiple, the top third
against the bottom third) and put through the diagnosis in "What counts as a winner". Its
peaks enter the bank with `fuente` (source) set to `propio` (own) and weigh more than any
outside reference. With fewer than about 30 pieces, the audit gives hints, not patterns.

## The stations

| # | Station | In | Out | Command |
|---|---|---|---|---|
| 0 | **Foundations** | App code, conversations, public data | `ICP`, `OFERTA`, `MARCA`, `ESTILOS`, `REGLAS` | — |
| 1 | **Study** | List of creators in the niche | Videos and carousels that beat their author's usual, broken down into hook, proof and payoff, in `BANCO.csv` | `/study` |
| 2 | **Spying** | Ads on Meta, YouTube and TikTok; public comments and reviews | What runs longest among competitors, neighbors and format references; what their people ask for; the format template that repeats; their rows in `BANCO.csv` | `/spy` |
| 3 | **Ideas** | Study, spying, customer questions, the owner's ideas, learnings | `IDEAS.md`, each idea with its source | inside `/shift` |
| 4 | **Scripts** | An idea + what people ask + what already worked + ICP and offer | Script: hook, context, problem, authority, solution, proof, CTA, checked against the four levers | inside `/shift` |
| 5 | **Caption** | Script + tone + hashtag bank | The caption for each network and its hashtag set | `/caption` |
| 6 | **Production** | Script + style + voice | Vertical video built in code, with subtitles | inside `/shift` |
| 7 | **Posting** | Video + caption + `COLA.csv` | Posted or scheduled, as a trial when the account allows it | inside `/shift` |
| 8 | **Learning** | Stats for each piece + the funnel steps | `METRICAS.csv`, `EMBUDO.csv`, `APRENDIDO.md` | inside `/shift` |
| 9 | **Funnel** | Conversations from the case's channel, without personal data | Analysis and `RESPUESTAS.md` up to date | `/feedback` |
| 10 | **Bridge** | POURSA and the factory | Conversations, experiments and measurement toward POURSA; CSV, learnings and PMF back here; frictions on both sides | `/bridge` |
| 11 | **Paid ads** | The cutoff, the funnel responding, the pieces and a spending cap | Paid test plan, ads, reply messages and weekly dashboard. It doesn't pay or launch | `/ads` |
| 12 | **Founder** | The person's profile and the project sheet (`persona/`) | LinkedIn posts in three layers, when the owner asks for them | `/linkedin` |
| 13 | **Art** | The product (logo, app, packaging) + the owner's references and ideas | Perception, one style per series, the map of where the brand goes, the profile's rhythm and the color grade | `/art` |

Stations 1 to 11 are the brand's machine: content so the customer takes a step. Station 12
is another machine, alongside it: content from the person who builds. Station 13 gives
station 6 its face: it runs when the case is set up and every time the owner brings a
reference or something looks so-so.

## The machines and the cascade

The stations are arranged in five levels. Each level feeds on the one above and leaves
something for the one below. If a level is left empty, the ones below work blind; that is
why they are filled from top to bottom.

| Level | What it does | Who | Leaves |
|---|---|---|---|
| **1. Feed** | Finds what already works outside and what people ask for | `/study`, `/spy` and the owner's references | `caso/BANCO.csv` (one row per piece that broke from the usual), `MERCADO.md` and `IDEAS.md` |
| **2. Give it a face** | Draws out the brand's system | `/art` | "Perception" in `MARCA.md`, and `ESTILOS.md` |
| **3. Decide** | Measures, learns and picks the batch | `/shift`, steps 1 to 5 | `METRICAS.csv`, `APRENDIDO.md` and the batch, with each piece's machine |
| **4. Produce** | Each piece goes through its machine, in its two layers: message and art | The machines (below) | The piece, its cover, its caption and its hashtags |
| **5. Post, talk and come back** | The owner posts and replies; what wins goes back to the bank | The owner, `/feedback` and `/shift` | `COLA.csv`, `RESPUESTAS.md`, and the case's own pieces that win, back in `BANCO.csv` |

**The level 4 machines.** Each format has its own. They all read the bank filtered by
their machine, write the message with `guion.md`, build the art with `/art`, and nothing
goes out without passing both tests.

| Machine | What it does | The message | The art | Cost |
|---|---|---|---|---|
| **Code-built video** | The real product, full canvas | `guion.md`, sections 1 to 6, with "The body of the reel" | `movimiento.md`, sections 1 to 4 and 6 to 8; with voice, `voz.md` | Nothing |
| **AI video** | Character in action, cinematic scene or animated world | The same, plus `guion.md`, section 9 | `movimiento.md`, section 5, with the finish from section 8; with voice, `voz.md` | Credits, with the case's permission |
| **Carousel and still** | Stills you swipe through, or a single one that reads at a glance | `guion.md`, section 7, with "The carousel machine" | `matrices.md`, section 13 | Nothing |
| **Stories** | A short sequence that opens a conversation | `guion.md`, section 7, "The story in sequence" | `matrices.md` | Nothing |
| **Caption** | The text and hashtags of each piece | `/caption` | | Nothing |
| **Founder** | The person's machine, apart from the cases and without a shift | `/linkedin` | | Nothing |

**How much AI goes into the profile: each case decides.** The factory does not come with a
fixed share of pieces with generated images or video. Each owner writes their own in
`caso/ESTILOS.md` ("The profile's rhythm"), and the factory helps them choose the one with
the most in its favor for their case. It is weighed in this order:

1. **The bank for the same customer** (`caso/BANCO.csv`): whether the niche's organic
   peaks come from the real product, from a sum worked out loud or from generated scenes.
   What matters in a peak is almost always the content (the hook with an object, the
   proof, the payoff), not the technique. A peak made with AI whose content can be made in
   code does not call for AI.
2. **The perception the brand calls for** (`/art`, `matrices.md`, section 1). Where people
   have to trust (money, health, data), the real product and real people carry the proof.
   Where entertainment is sold, or the product cannot be shown on screen, generated content
   can carry more.
3. **What the stage looks for** (above): in liftoff, what brings action and not just
   views.
4. **The cost** and the case's generator permission.

What comes out is a hypothesis with its reason, not a rule. From about 30 of the case's
own pieces, it is reviewed against the case's own data: AI pieces and code pieces are
compared with the same winner measure ("What counts as a winner"). If the owner already
has a preference, theirs rules; the factory says what the evidence shows and writes it
down. What does not change from one case to another: the real product is never generated,
every AI piece ends on it, and the accounts studied for how they use AI teach the
technique (the forms and tricks with proof that they give a boost), not the face the case
should have. Without a generator, quality comes from the code-built finish
(`movimiento.md`, section 8).

**The series rules; the machine doesn't mix.** Each piece belongs to one of the case's
series, and the series brings its own things: the register (meme, direct or serious), its
figure if it has one, its set and its style (`caso/ESTILOS.md`). The machine says how it
is made; the series says what it is and how it looks. AI is a technique, not a series:
several series use it, each in its own register. So:

- A series' figure is not carried over to another. The character from the humor series
  does not appear in the serious series, even if both use the same machine.
- Only the owner can decide that a figure lives in two series. It's written in
  `caso/ESTILOS.md` with its date; the figure keeps a single sheet, and in each series it
  takes that series' register (the one who jokes in one series teaches in the other,
  without the joke). The machine never makes that move on its own.
- A serious series does not take on the meme form just because it uses AI.
- If a piece does not fit any series, propose a new series with its own set, instead of
  lending it another series' face.
- Each script states its series first and its machine second.

**How what works flows down.** Each bank row says which machine it serves. When the batch
is put together, each machine takes its rows: reel material goes to the video script,
carousel material to the carousel machine. The script names the row it takes (the second
input in `guion.md`, section 1). When one of the case's own pieces wins ("What counts as a
winner"), it enters the bank with source `propio` and weighs more than any outside piece:
it is the case's own data.

**What does not flow down.** An outside piece without its median is a hint, and it is
marked as such. Anything that is not in the bank with its number is an opinion.

**What gets tested first.** No rule guesses the winner before posting. What you can do is
order the bets so the first ones have more in their favor and you learn fast. Between two
candidate pieces, the one that goes first:

1. Has a measured peak in the bank **for the same customer** (competitors or neighbors),
   organic and with its multiple. After that, one from outside the niche. Last, taste.
2. Serves what the stage looks for. In liftoff, what brings action and not just views:
   content that gathers debate without asking for anything gathers an audience, but does
   not convert on its own.
3. Has more strong levers (`guion.md`, section 4).
4. Costs less, if the evidence is even.

References studied for how they look (the art ones) are not performance evidence: many big
brands perform poorly in organic and their peaks are usually paid ads. They say how to
look, not what will work. With about 30 of the case's own pieces, the case's own data
rules.

## The loop of a shift

1. **Measure.** Read the stats of what was posted and each funnel step, by network.
2. **Learn.** Mark winners and losers; write in `APRENDIDO.md` what to repeat, what to
   change and what to drop. What holds stays at the top as a short list, each line
   active, watch or retired, with its evidence (`/shift`, step 2).
3. **Look outside.** If it is time, `/study` and `/spy` (once a week is enough).
4. **Ideate.** The next batch starts from the winners: the same idea with another hook,
   the same hook with another trade.
5. **Write and produce** the batch's pieces, each with its caption and its hashtags. What
   is finished goes to `entregas/`, and how it was made, to `proceso/` ("The folders").
6. **Queue** with date, network and format.
7. **Cross with POURSA** (`/bridge`): bring in what is new and log what the shift did.
8. **Ask.** Close with `PENDIENTES.md`.

## The folders: what's finished and how it was made

What the factory produces goes in `caso/salida/`, in four folders. The owner opens only
one, `entregas/`, and what is finished is there. The rest stays organized for anyone who
wants to review it, redo it or take it further.

| Folder | What it holds | For whom |
|---|---|---|
| `entregas/` | What is finished and ready to post, by network | The owner |
| `proceso/` | How each proposal was made: sources, build, frames and versions | Whoever edits or reviews in depth |
| `revision/` | What gets looked at before approving: the profile mockup, the comparisons and the `/art` sample | The owner and `/art` |
| `referencias/` | What the owner brings to study (screenshots, their own videos) and the frame sheets the factory pulls from the case's own pieces. Nothing is downloaded from other people's accounts: they are linked in `caso/MERCADO.md` and `caso/BANCO.csv` | `/study`, `/spy` and `/art` |

**A proposal's name.** A proposal is an episode of a series, with everything it includes:
video, carousel, story. Its folder has the same name in `entregas/` and in `proceso/`:

`YYYY-MM-DD Series N topic IA`

- The date is that of its first posting, so they sort themselves.
- The series and the number, as the case names them (`caso/ESTILOS.md`). The topic, one to
  three words, if it helps recognize it.
- `IA` (Spanish for AI) at the end only if it includes generated images or video. Without
  that mark, it is made in code or with real footage.
- No accents, ñ or punctuation marks, so it opens the same on any computer and any tool.

Examples: `2027-03-02 Trade myths 1 IA`, `2027-03-05 Clear accounts 2 bakery`.
A standalone piece, outside any series, carries what it is: `2027-03-08 Anniversary special`.

**`entregas/`, by network.** One folder per network, or per group of networks that post
the same piece. How they are grouped is set by the case (`caso/EMBUDO.md`); if a case
wants different content on two networks, they go separately. Inside, one folder per
proposal, with fixed names:

| File | What it is |
|---|---|
| `video.mp4` | The video, in that network's size |
| `portada.png` | The video's cover |
| `carrusel-01.png`, `carrusel-02.png`… | The carousel stills, in order |
| `lamina.png` | The single image, if the piece is a single still |
| `historia-01.png`… | The story frames, in order |
| `post.md` and `imagen.png` | On LinkedIn, which belongs to the person and goes in `persona/salida/`: the ready text and its image, if it has one |
| `texto.md` | The caption and hashtags for each network, the day and time, whether it goes as a trial, the word to comment and where its reply is |

If there are two of the same type, they are numbered: `video-01.mp4`, `video-02.mp4`. When
it is posted, the folder moves to `publicadas/`, inside the same network, with the same
name. Nothing else goes into `entregas/`: no build files, no tests, no discards.

**`proceso/`, like an editing project.** It is organized the way an editing team does it:
everything for a proposal inside its folder, in subfolders numbered in the order of the
work, so it can be handed over whole to someone else with nothing missing.

| Folder | What it holds |
|---|---|
| `LEEME.md` | What was delivered and where each file comes from: which build file makes it, which command rebuilds it, what was generated (tool, prompt and cost) and what was discarded and why |
| `01-fuentes/app/` | The screenshots of the real product and the walkthroughs that capture them |
| `01-fuentes/fotos/` | Photos of the owner or of real places |
| `01-fuentes/generado/` | Generated images and clips, each with its prompt next to it |
| `01-fuentes/audio/` | The voice, the music and the effects, with their license |
| `02-armado/` | The engine's build files (`.json`), one per delivered file and per network |
| `03-cuadros/` | The key frames, the per-clip frames and the frame sheets from the video test |
| `04-versiones/` | Options, tests and discards, with the date in the name |

The final build writes straight into the deliverable: the `salida` (output) field of its
build file points to `entregas/`. Tests go to `04-versiones/`. The script stays in
`caso/guiones/` and the brand in `caso/marca/`: the `LEEME.md` names them, it does not
copy them.

**For whoever edits in their own program.** If someone is going to polish or redo a piece
in a video editor, add `05-para-edicion/`: the clean video, without text or subtitles, if
the template allows it; the audio in tracks (voice, music and effects); the subtitles in
`.srt`; and a note with the size, the frames per second, the fonts and the colors. It is
built when asked for, not every shift.

## The study: learning from those who already do it well

1. The list of creators lives in `caso/CREADORES.md` (the owner builds it; the factory proposes).
2. For each one, their latest posts are read and their usual number (the median) is
   calculated. A piece **stands out** when it goes past three times that number. If it has
   many views and almost no likes, it was probably paid and does not count.
3. Each standout is broken down:
   - **Hook:** what it says or shows in the first 3 seconds.
   - **Proof:** what it shows so people believe it.
   - **Payoff:** how it closes and what it asks for.
   - Format, length, and whether the idea depends on the person or can be carried over.
4. The idea is **translated** to the case: in the owner's voice, in the brand's style and
   written for the ideal customer. The structure is taken; nothing is copied.

Where the data comes from:
- **Instagram:** Meta's API lets you look up public professional accounts by username
  (followers, and posts with their likes and comments). It is the permitted route and
  costs nothing.
- **TikTok, YouTube and the rest:** there is no API. They are viewed in the browser, with
  the case's brand account, or the owner passes the links. Only look: do not follow, do
  not comment and do not like.
- No scrapers: they break the networks' terms and put the account at risk.

## Spying: three rings

`/spy` looks at ads, not accounts. What each source shows is in
`.claude/skills/spy/fuentes.md`.

1. **Competitors:** sell the same thing to the same customer. Everything is looked at.
2. **Neighbors:** the same customer with another product, or the same problem with another
   customer. The pains and the words are taken.
3. **Format references:** another industry, with ads the owner likes or that have been
   running for a long time. Only the format is taken (rhythm, type of shot, order of the
   parts) and it is tested with the case's message.

Besides the ads, read what the people of those brands ask for and complain about in
comments and in app stores. Everything goes into `caso/MERCADO.md`, with date and source
and without anyone's name.

## How a script is written

The detail is in `.claude/skills/shift/guion.md`. It rules the message layer. The art
layer has the same weight and its own rules (`/art`): it is built in coherence with the
message, without depending on it. In the message, in order of weight: the three-second
hook, the backbone, the four levers and what already worked in the niche ("What rules the
message"). In short:

- **Three inputs.** No script starts from a blank page: what people ask, in their own
  words; what already worked, with its numbers; and the backbone of problem, authority and
  solution.
- **Draft and reaction.** Three hooks are written and corrected by reading as the
  customer. Correcting is easier than inventing.
- **Four levers** before producing: the topic (is something in dispute?), who it touches
  (how many people in the segment?), the first seconds (does something recognizable come
  in right away?) and timeliness (is it current and can it be checked?). With two weak
  ones, rewrite.
- **The HRST pass** before producing: hook, relatable, show, and a takeaway the viewer
  can use today.
- **Four pillars** spread across the batch: affinity, credibility, status and power.
- **The stage** of each piece: TOFU (top), MOFU (middle) or BOFU (bottom). It sets what
  the piece asks for and what judges it. Every batch carries the three, in the split the
  case writes in `caso/EMBUDO.md`.
- **From lived experience.** "Así lo hicimos" (this is how we did it), not "debes" (you
  must).
- **Pieces without video** to test a message cheaply: a card for the segment, a fact and
  its consequence, a contrary idea, the advice in reverse.
- **Test, measure, triple.** Each winner yields three variations.
- **Modeling a reference.** When the owner brings a piece or a profile they liked, the
  form is taken and everything else is filled in with the case, and a distance test
  checks that nobody would think it's a copy (`guion.md`, section 10).

References are brands and products that show themselves. A news outlet is not a
reference: a brand dressed up as a newscast deceives.

## Video styles

Each piece picks a style from `caso/ESTILOS.md`. Styles come from the brand (the logo, the
app, their variants) and are not invented per piece: that way the account looks like a
single shop. Style is an experiment variable, just like the hook.

The brand's perception comes from the product, not from the audience
(`.claude/skills/art/matrices.md`): the customer may be small, but the piece does not look
cheaper than the product. The predominant color is spread according to the setting and
the niche (as a field, as a tone, on an object, on clothing, in a frame or in the
lettering); every image gets a touch of color grade; a box or a pill only works as a
series' signature; AI disclosures go in each network's setting, not inside the image.

## Captions and hashtags

Each piece goes out with its caption and up to five hashtags (`/caption`).

- The caption has a first line, a body, a question and an action. It is written with the
  customer's words and goes through a review so it sounds like a person and not like an
  ad.
- Hashtags are chosen by slot (topic, niche, place, own) and by size, from the bank in
  `caso/HASHTAGS.md`, and are put together into lettered sets.
- The networks say hashtags classify and do not give reach on their own. That is why the
  caption type and the hashtag set are experiment variables: they are noted in `COLA.csv`
  and compared with the case's own data.

## Original or nothing

Instagram and Facebook show less of what is not original.

- **Instagram:** what is copied, or posted without significant changes, does not count as
  original. A frame, a watermark or a speed change does not make it original. An account
  that mostly posts that stops being recommended to people who do not follow it, and gets
  that back after a while of posting its own content. It is checked in "Account Status".
- **Facebook** (since July 2025): accounts that reuse other people's content again and
  again without significant changes lose distribution and monetization, and duplicate
  videos are shown less. The professional dashboard says whether a page is at risk.
- **Realistic AI is disclosed.** Meta asks for its AI label when you post a video that
  looks real, or audio that sounds real, made or altered with AI. Animated or cartoon
  content does not need it. The cinematic scene carries it; for the rest,
  `caso/REGLAS.md` rules. A sensible line for the case to draw: label the piece whose
  images, scenes or main character are mostly generated, or whose voice is synthetic;
  not a real recording that AI only edited, retouched or touched with a minor generated
  detail, such as a transition.

Work rules:

1. Each network gets the original file that comes out of the engine. Never the one
   downloaded from another network with its watermark.
2. The same file of the case's own can go on Instagram and on Facebook, each with its own text.
3. From other people's work, take the structure, never the piece.

## Trial reels

Instagram can show a reel first to people who do not follow the account. It is useful for
testing without wearing out the followers.

- **Requirement:** a minimum number of followers. Sources say 200 for professional
  accounts, and others 1,000; confirm it in the app (Account Status).
- **With a new account it is not needed:** with no followers, every reel is already shown
  to strangers. Each piece counts as a trial from day one.
- **When the account reaches the minimum:** the publishing API accepts `trial_params` with
  `graduation_strategy` (`MANUAL` or `SS_PERFORMANCE`). With `MANUAL`, moving it to the
  profile is done in the app.
- **The exact second people leave** can only be seen in the app (the retention graph).
  The API gives average watch time. The owner sends a screenshot of the graph for the
  pieces the shift asks for.

## YouTube Shorts

A case can add YouTube as one more network for the same vertical videos. The pieces don't
change; a few rules do. Read on YouTube's help pages in December 2026:

- **What counts as a Short:** a vertical or square video of up to three minutes.
- **Music:** a Short over one minute with any claim on its music is blocked worldwide;
  under one minute nothing changes. Music from YouTube's own Audio Library is never
  claimed. A library that is free for commercial use elsewhere can still be registered by
  someone in YouTube's Content ID: free to use doesn't mean free of claims.
- **Links:** the links in a Short's description and comments can't be tapped. The action
  goes in the voice and in the channel's profile links. A Short can carry one "related
  video" link, only to a video of the same channel. A funnel that starts with a link
  (`caso/EMBUDO.md`) decides which profile link takes people there.
- **AI disclosure:** the "AI use" attribute in YouTube Studio, set when uploading. YouTube
  asks for it on realistic content that was made or altered, and its announcement names a
  synthetic voice narrating a video. Cloning your own voice for a voice-over doesn't need
  it. YouTube can also add its label on its own, for example when a generation tool wrote
  content credentials (C2PA) into the file, and that label can't be removed. The line is
  still the one in `caso/REGLAS.md`.
- **The file:** the same original that goes to the other networks ("Original or
  nothing"). YouTube recommends AAC at 48 kHz in stereo, at 384 kbps, and about 8 Mbps of
  video at 30 frames per second.
- **The safe zone:** YouTube publishes none for organic Shorts. Third-party measurements
  put its interface at about 15% of the height at the top, 22% at the bottom, 5% on the
  left and 15% on the right: at 1080 × 1920, 288, 422, 54 and 162 px. It is wider at the
  top and on the right than the engine's zone. What is read in a piece that also goes to
  Shorts stays inside the ad zone (`movimiento.md`, section 8, "The safe zone, measured"),
  which covers both.
- **No end screens:** Shorts don't carry them. The piece's own closing does the work.
- **The loop:** the Short starts over at once, so the last frame has picture, never
  black, and the closing's sound leads into frame 0 without a jolt.
- **Scheduling:** YouTube Studio on a computer schedules uploads; its help page doesn't
  name Shorts, so the first scheduled Short is checked once it goes out.
- **The numbers:** in YouTube Studio. There is no API in the factory ("The study"); the
  owner brings them, and they are read like the other networks' ("What counts as a
  winner").

**From a long recording to Shorts.** If the case has a long recording of its own (a
talk, a class, a live session), it can give Shorts:

- Candidates of 25 to 40 seconds that stand on their own. A candidate that leans on what
  came before ("as I said", a "he" with nobody named) or ends mid-sentence is dropped.
- Each one scored from 0 to 100 on hook (30%), coherence (25%), emotion (20%), how much it
  says for its length (15%) and payoff (10%). A hook that contradicts something, opens a
  question, or carries a figure, a name or a lived experience scores high; "so today I
  want to talk about…" scores low. More than 30% filler lowers the score.
- Each cut starts on a word, preferably at the start of a sentence, and ends at the next
  full stop, in the middle of the silence that follows.
- The text on screen at the start doesn't repeat the first words spoken.

## What counts as a winner

In this order:
1. **It brought action** (the one in `caso/EMBUDO.md`: the first step the customer takes).
2. **It held attention:** average watch time and people who got past 3 seconds.
3. **It spread:** shares and saves.
4. Views. With new accounts they are noise; they do not decide on their own.

**By stage.** That order holds for BOFU pieces and for pieces with no stage marked. A TOFU
or MOFU piece is compared with the pieces of its own stage, by the signal its stage asks
for (`guion.md`, section 5, "The stage"): TOFU by past 3 seconds, sends per reach and
followers per reach; MOFU by saves, comments with substance and profile visits. A TOFU
piece that brought no action didn't fail: it wasn't asked to.

**How each number is read.** The head of Instagram said in early 2025 that the three
signals that weigh most are watch time, likes and sends, and that they should be looked
at relative to reach. Likes weigh a little more with followers; sends, with people who do
not follow the account. That is why they are recorded like this in `caso/METRICAS.csv`:

| Measure | How it is calculated | What it says |
|---|---|---|
| Sends per reach | shares ÷ reach | Whether it reaches new people |
| Likes per reach | likes ÷ reach | Whether it pleased those who already follow |
| Followers per reach | followers gained ÷ reach | Whether the profile convinces |
| Non-follower reach | the percentage the network gives | Whether the network is recommending it |
| Past 3 seconds | the percentage the network gives; Instagram now shows its opposite, the skip rate | Whether the hook worked |
| Average time | in seconds | Whether the story holds up |
| Own multiple | views ÷ median of the case's own pieces | Whether it broke from the account's usual |

**The diagnosis:**

- Almost nobody gets past 3 seconds: the hook (`guion.md`, section 3).
- They get past 3 seconds and leave before the halfway point: the body; the promise pays
  off too late ("The body of the reel").
- They stay but do not send it: the piece does not say who it is for.
- Views without followers: the profile (`matrices.md`, section 14), or TOFU pieces that
  leave no door.
- Followers without action: too few MOFU and BOFU pieces in the batches, or the funnel
  (`caso/EMBUDO.md`).

**The retention curve.** Read against the case's own pieces of the same length, with
each dip marked to its frame and the last seconds left out. The shapes creators name
("bad hook", "bad call to action", "going viral") say where to look, not the cause:
`.claude/skills/media-factory/medicion.md`, section 2.

**When there is a pattern.** With fewer than about 30 of the case's own pieces, what you
see are hints. From there, patterns are looked for in this order: those that get past 3
seconds, the hook form, the machine, the length, the topic, whether it was answered in the
first hour and, last, the day and time. A single format is judged sooner, by the sign
test against the case's own median: five or more pieces, with the rule written before
posting (`.claude/skills/media-factory/medicion.md`, section 4).

## The funnel is a plug

The factory does not come with a fixed funnel. Each case declares its own in
`caso/EMBUDO.md`, and the skills read from there:

- **The channel** where the customer takes the first step: a chat, a form, a waitlist, the
  app store, a payment page, a call.
- **The action** that counts to decide a winner.
- **The steps**, from first to last, and for each one: what data measures it, where it
  comes from and who brings it.
- **How you know which network** each person came from (a tag in the link, a code, a
  question).
- **Who talks** and the channel's rules.
- **What counts as validating**, with a number and a date, and **when to stop** (below).
- **The input rules:** two or three things that depend only on the case and are counted
  every week (how many pieces go out, how fast replies are given, how many people get the
  follow-up question). The shift looks at them before the results: if the input was not
  met, the result says nothing.
- **The single contact:** the first reply says that only that number writes on behalf of
  the case and what it will never ask for (passwords, codes that arrive by message,
  payments outside the official channel). When more messages arrive than can be answered,
  say how long the reply takes.
- **The follow-ups:** how many and how far apart. Writing once isn't permission for later
  offers: the case asks in the chat first. A "not now" is a pause with a date, and the
  person always has an easy way to ask for no more messages.
- **The inbox,** if the case uses one (a shared inbox for the chat): labels by network and
  by step, which are added and never replaced, because the report counts the ones the
  conversation has today; the step's data as conversation fields; and first response
  time, measured within the allowed hours. Automatic replies, surveys that go out on their
  own when a conversation closes and assistants that answer are left turned off: the one
  who talks is still the owner. What goes to `/feedback` is the text with its labels,
  never the contact export.

Each week's counts go to `caso/EMBUDO.csv`, one row per step and per network. Changing
channels means changing that file: the scripts, the captions, `/feedback` and the
measurement follow it.

## When to stop

A case and its factory can fail separately. The offer can be wanted while the content
reaches no one, or the content can reach many while nobody wants the offer. Each case
writes both kill criteria in `caso/EMBUDO.md` before the results come in, and the shift
reads them on their date.

- **A state and a date.** "If by this date this state hasn't been reached, we stop or
  change." Setting them in advance keeps the decision from being made in the heat of the
  moment (Annie Duke, *Quit*, 2022).
- **Read every month, decide at the quarter.** The meetings to pivot or persevere go on
  the calendar in advance: not every few weeks, not every several months (Eric Ries,
  *The Lean Startup*). In practice, a reading at the end of each four-week round and a
  verdict after three.
- **A zero counts only if the offer reached people.** Before a count of zero actions is
  read as a verdict, count how many people outside the account got past the first 3
  seconds during the round, organic and paid together. With zero actions out of N
  people, all that can be said with 95 % confidence is that the true rate is below 3 in N
  (the rule of three; Hanley and Lippman-Hand, JAMA, 1983). The case sets N from the rate
  that would matter to it. Below N, the round says nothing about the offer, and what gets
  fixed is the reach.
- **Talking to people runs alongside.** Content tests the channel. Whether the offer
  serves someone is learned faster face to face: a capped number of conversations a
  week, within the owner's time, counted in the funnel with their own origin (Paul
  Graham, "Do things that don't scale").
- **The offer's verdict.** On the date, the case stops or is rethought when the reach was
  there in most rounds and both the action and the use stayed red. Rethinking is not
  closing: another group, another offer, or stopping. If use is green and the content
  brings no actions, the offer works and the channel doesn't: the channel changes.
- **The factory's verdict.** On the same date, it looks only at what the factory
  controls, and only at organic:
  - the input rule: pieces out on their date, 90 % or more of each round;
  - reach: at least one round in which organic alone got N people past 3 seconds;
  - attention improving against itself: the last five reels on the network that shows
    them to strangers all beat the median of the first five. Five out of five happens by
    chance once in 32 (the sign test, `medicion.md`);
  - every network of the case shows the pieces to someone outside, or was dropped by
    decision.

  If it fails, the factory changes (hooks, formats, networks), not the case.
- **Organic as a channel is judged later.** Agencies speak of 3 to 6 months to see
  results and 6 to 12 to build a community. These are estimates, not controlled studies.
  The accounts that say "I grew in three months" are the ones that grew; the others don't
  post about it (survivorship bias). The case sets a second date, around six months out,
  to judge organic as a source of actions.
- **The owner's time is a limit too.** If the case stops for lack of time before the
  date, it is said that way: it wasn't tested, which is not the same as not working.

## Answering where people already ask

Someone who asks in public for a product like the case's, in the comments of a similar
product or of the niche, is looking right then. Answering by hand, as the brand, brings in
the first users one at a time. The networks treat repeated or templated comments, and
comments with links or codes, as spam, and they publish no limit. So:

- **Only where someone asks or describes the problem.** Never on just any post, and
  never against the other product.
- **One reply written for that person.** It answers what they asked, without promises,
  links or numbers; the profile says how to take the first step.
- **No private message** to someone who didn't write first (the case's channel rules).
- **Human pace:** a few a day, never the same text.
- **The factory finds the threads (only looking) and drafts the replies.** The owner
  reviews and posts them.
- **Counted with its own origin:** replies posted, replies that got an answer, and the
  actions of people who say they came from a comment.

## Promotion rule

- When a video goes past **100,000 views**, the shift suggests promoting it.
- Cap: **USD 20 a day**. Objective: audience.
- The factory also proposes how many days and the total, within the budget the case has
  for ads (`caso/OFERTA.md`).
- Separate from that rule, the direct-response test (`/ads`) keeps running: what each
  action brought in by an ad costs decides whether to keep paying.
- **Buying the test's reach.** When organic doesn't get the N people a round needs
  ("When to stop"), a small budget buys that reach. Each week it goes to the reel with
  the best 3-second rate, with the objective set to video views (ThruPlay), not
  followers or messages.
  - Followers are not what makes the next piece go out. Instagram says reels are
    distributed by how people receive them, not by follower count. Meta has made no
    statement that paying raises organic reach.
  - The budget comes from the cost per thousand and the case's own 3-second rate:
    N ÷ (1,000 ÷ CPM × rate).
  - It stops for the round once that round has its N. What it brings is counted apart,
    and it is left out of the factory's verdict.
- The factory suggests. The owner pays and approves.

## The paid test

Paid ads buy speed. They do not fix a message that does not work or a funnel that does
not answer. `/ads` prepares it and reads it; it does not spend.

- **Four gates before spending:** the cutoff written in `caso/EMBUDO.md`, someone who
  answers the channel within minutes, a profile that says what it is and how to take the
  first step, and a total cap the owner accepts losing.
- **The plan:** one question per test, written as a hypothesis with a number; a single ad
  set with three to five ads that change a single variable, each with its own tag and its
  prefilled text; and three reply messages ready.
- **The method** (`.claude/skills/ads/metodo.md`): structure, daily budget, learning,
  thresholds and Meta and TikTok policies, each rule with its source and its strength.
- **Each week's dashboard:** spend, traffic, action, progress, customer and, if there is a
  price, money. Views do not go in.
- **The reading:** ad against ad and week against week for the same case. Depending on
  the symptom, fix the ad, the reply or the offer.
- A winner only with a statistical test per money spent: with fewer than ten actions per
  ad, "not known yet"; with more, "X% favorite", "winner" or "tie". The qualified action
  wins, not just any action.
- While what is being sold has no price, paid ads buy learning and there is no return to
  calculate.

The case's plan and readings live in `caso/PAUTA.md`.

## The founder on LinkedIn

Another machine, apart from the cases. It does not aim to get the customer to request a
product: it lets people see the person who builds, in any of their projects, so that
customers, partners and also people who hire come along.

- **It belongs to the person, not the case.** Their profile and a sheet per project live
  in `persona/`, outside `caso/`. No shift calls it: it is used when the owner asks for
  it, standalone (a topic or a project, in a polemic, formal, educational, demonstrative
  or professional tone) or as a thread (`/linkedin thread <project>`).
- **Three layers:** founder (decisions and mistakes), business (the customer's problem and
  the market) and craft (how it is made and why). In a thread, one of each per week.
- **Two readers:** the business one and the craft one. Each post says which one it speaks
  to.
- **The raw material is what already happened** in the project, in its studies and in its
  product. Nothing is invented: each fact is checked against its source.
- **Short by default**, one idea per post, and the first two lines do the work.
- **Two modes and the owner's voice** (`.claude/skills/linkedin/voz.md`): founder mode and
  craft mode, both ending in the customer's business; the voice is drawn from the owner's
  real texts, and goes through three reviews (the house's human review, LinkedIn's signals
  and the `humanizer` skill if it is installed).
- **The thread, when asked for:** the posts tell the story of a project in chapters, in
  the order it happens and never ahead of what has happened. The first two weeks formalize
  the project; from the third, each two-week block carries one to three randomly drawn
  detours (opinion, technique, a separate project, something personal).
- **The image:** only if it shows something real that the text does not say. At first,
  one in every two posts, and chapter 1 always.
- **Few files:** the thread of each project that has one and the log, in
  `persona/linkedin/`; what is ready, one folder per post in
  `persona/salida/entregas/linkedin/`. What is posted moves to `publicadas/`.
- **The network before the post:** with few connections, nobody sees it.
- It is measured by conversations, not by reactions.
- The factory writes. The owner posts, comments and talks.

The person's profile is in `persona/FUNDADOR.md`, and the facts of each project, in
`persona/proyectos/`.

## Ad-ready from the script

Every piece is made vertical, without commercial music, with the CTA at the end and text
inside the safe zone. A winner becomes an ad without being redone. The ad link carries its
own tag ("· Anuncio", meaning "Ad") so counts do not get mixed.

## The bridge to POURSA

POURSA is the case's system of record, and the factory is one of its sources. Both are
used in every shift (`/bridge`): the factory puts data into POURSA and takes data out of
it. That way each one shows what the other is missing.

Two POURSA rules do not change: it does not read other systems' databases (it receives
data through its screens or by CSV), and Claude never runs SQL against it.

### How the factory gets in

- With a **partner code for the case's company**, in the browser. That access only sees
  that company: Tablero (dashboard), Bitácora (log) and Cola (queue). POURSA's screens are
  in Spanish, so they keep their names here. Never with the operator session, which sees
  the other companies.
- What only the operator can do (Experimentos, PMF, Configuración, Fábrica: experiments,
  PMF, settings, factory), the factory leaves drafted in `PENDIENTES.md`, ready to copy.

### From the factory to POURSA

| What | Where | Who | When |
|---|---|---|---|
| Each conversation from the case's channel: type of business and city, how they arrived, whether they have the pain, how they keep their books today, their literal phrase and the next step | Bitácora | The factory (partner), with what the owner passes along; or the owner from their phone | The same day |
| Each content hypothesis (hook, style, trade or network), with a cutoff date | Experimentos (at most 3 active) | The owner, with the contract the factory drafts | When opening a batch |
| The week's measurement | Tablero › Actualizar | The owner | Monday |
| Entities that show up (association, cooperative, accountant) | Fábrica and Cola | The owner | When they show up |
| The PMF survey for those who have been using the product for two weeks or more | PMF | The owner sends the link | When there are 10 |

### From POURSA to the factory

| What | From where | What for |
|---|---|---|
| Conversations with their literal phrase, the pain and how they solve it today | Bitácora CSV | The ICP with real words, the replies and the idea bank |
| Which experiment brought each conversation | Bitácora + Experimentos | Which content brings conversations, beyond views |
| Closed experiments with their learning | Experimentos | `APRENDIDO.md`: do not repeat what was already tested |
| Why the "very disappointed" use it and how the rest would improve it | PMF | Language for scripts; adjustments to the offer |
| The figure and its blunt sentence | Tablero | If the measurement has been flat for weeks, the shift says so without softening it |

### What each one learns

- **The factory** learns which content brings conversations and customers, and not just
  views.
- **POURSA** gets tested with a case different from that of its first tester: a low-ticket
  product that arrives through social networks and speaks to microbusinesses. Each
  friction goes to `caso/POURSA_OBSERVACIONES.md`, with how many times it was done by hand.
- **The factory has frictions too.** Each shift notes in `APRENDIDO.md` what it lacked or
  what was hard for it.

### When an observation becomes a change

- **In POURSA:** when it has been done by hand three times and POURSA's 5-to-1 rule allows
  it. The case's conversations count toward that rule if the owner decides so; the
  decision is noted in `caso/POURSA_OBSERVACIONES.md`. It is
  built in the POURSA repository, with its rules. Its code is not touched from here.
- **In the factory:** when it has been done by hand three times, it moves to `motor/` or to
  a skill.

## Build order

1. Read-only Meta access (`caso/ACCESO.md`) and foundations.
2. ICP and offer complete, with the real conversations.
3. First `/study` and first `/spy`; idea bank; six scripts.
4. Code-built video template (`motor/`) and a complete test reel.
5. Three posts by hand. From the fourth, a publishing script.
6. Weekly `/shift`, and `/feedback`.
7. The case as a company in POURSA.
8. Ads cutoff (`/ads`), when the four gates are open.

`/linkedin` does not wait for anything on this list: it can be used from day one,
because its raw material is what has already been done.

## What doesn't exist yet

The skills are a first written version. `/spy` and `/study` were run once
(2026-12-14); `/caption` and the funnel as a plug have not yet been tested with posted
pieces. `/ads` (with its method), `/linkedin` (with its voice) and the script method
(2026-12-15) are written and have not been run: their rules with numbers are working rules
until there is data. Since 2026-12-15, `motor/` has the stills and video code for step 4
(`motor/README.md`): headless Chrome to record the real app in demo mode and build stills,
and ffmpeg for the video. Since the art adjustment of the same day it also has the
editorial template that accounts use (the ribbon and the subtitles over a voice), the
floating panel, the cut-out figure, the brand fields and the step that turns off the
network while recording the app. Since the video adjustment, also the full canvas (the
real app edge to edge with a traveling camera), the character in action (generated clips
that end in the real app) and color grading as a program (`motor/gradar.mjs`). Missing:
the dashboard's reveal tiles, the profile mockup as a program (it was done by hand twice)
and the publishing code for step 5. The paid-ads panel
is designed (`.claude/skills/ads/panel.md`) and not built. The usage guide, in order, is
the `/media-factory` skill.
