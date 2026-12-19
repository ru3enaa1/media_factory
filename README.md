<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/portada-oscuro.png">
    <img src="assets/portada-claro.png" width="100%" alt="A flat, faceless character with a mustard fedora, square fuchsia glasses and a beard, with a heart, a chat bubble and a paper plane around the hat. To the right, Media Factory in purple script, with a fedora on the M.">
  </picture>
</h1>

<p align="center">
  <img src="https://img.shields.io/badge/skills-10-e1306c?style=flat-square" alt="skills: 10">
  <img src="https://img.shields.io/badge/for-Claude%20Code-833ab4?style=flat-square" alt="for Claude Code">
  <img src="https://img.shields.io/badge/server-none-25d366?style=flat-square" alt="server: none">
  <img src="https://img.shields.io/badge/dependencies-none-1877f2?style=flat-square" alt="dependencies: none">
  <img src="https://img.shields.io/badge/language-English-f77737?style=flat-square" alt="language: English">
  <img src="https://img.shields.io/badge/license-MIT-fcaf45?style=flat-square" alt="license: MIT">
</p>

<p align="center">
  <b><a href="#the-golden-ticket">The golden ticket</a></b> &middot;
  <b><a href="#inside-the-factory">Inside the factory</a></b> &middot;
  <b><a href="#how-to-use-it">How to use it</a></b> &middot;
  <b><a href="#a-shift">A shift</a></b> &middot;
  <b><a href="#house-rules">House rules</a></b> &middot;
  <b><a href="#faq">FAQ</a></b>
</p>

**Media Factory** is a set of Claude Code skills that runs a social media content
factory. It studies what works in your niche, writes and builds the pieces with your
brand, leaves them ready for you to post, reads what happened and starts the next batch
from what worked.

It is made for testing the market with a product that already has a first version: you
post, measure what people do at each step of the funnel and decide with that data. There
is no server. The only thing it spends is your Claude plan; any other cost is yours to
approve.

## The golden ticket

<p align="center">
  <img src="assets/boleto.png" width="780" alt="A gold ticket with zigzag edges. On the stub, an embossed seal with the fedora character, ringed by: Media Factory, admit one, one shift. It reads: Media Factory, Golden Ticket. Install: git clone github.com/ru3enaa1/media_factory. Run: /media-factory.">
</p>

You need [Claude Code](https://claude.com/claude-code), Node 24 or newer (no
`npm install`), Google Chrome or Chromium, and ffmpeg if you are going to make video.

```sh
git clone https://github.com/ru3enaa1/media_factory my-factory
cd my-factory
claude
```

Once inside, the ticket works like this:

```text
/media-factory
```

It tells you the order of everything: the way in (your business stage and what hurts),
setting up your case, connecting the accounts, studying, giving it a face and planning
each network. From there on, every session is a shift: `/shift`.

Your case is yours. `caso/` holds your business's brand, customer, offer and metrics: if
you version it, do it in a private repository. Conversations (`caso/conversaciones/`) and
output (`caso/salida/`) are never versioned.

## Inside the factory

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/tarjeta-1-oscuro.png">
    <img src="assets/tarjeta-1-claro.png" width="760" alt="The character peeks over a card with a film-strip border: I study the creators in your niche and keep only what beat their own usual. Paid posts don't count. Commands: /study, /spy.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/tarjeta-2-oscuro.png">
    <img src="assets/tarjeta-2-claro.png" width="760" alt="The character peeks over a card with a film-strip border: Your look comes from your own product: its logo, its app, its package. One style per series, same house everywhere. Command: /art.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/tarjeta-3-oscuro.png">
    <img src="assets/tarjeta-3-claro.png" width="760" alt="The character peeks over a card with a film-strip border: One session, one shift. I measure what you posted, learn from it and build the next batch from what worked. Command: /shift.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/tarjeta-4-oscuro.png">
    <img src="assets/tarjeta-4-claro.png" width="760" alt="The character peeks over a card with a film-strip border: Pieces come out of HTML templates shot in headless Chrome, PNG and MP4, frame by frame. Your app is always the real one. Folder: motor/.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/tarjeta-5-oscuro.png">
    <img src="assets/tarjeta-5-claro.png" width="760" alt="The character peeks over a card with a film-strip border: You post and you talk. I write the captions, coach your chats and prep a paid test without spending a cent. Commands: /caption, /feedback, /ads.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/tarjeta-6-oscuro.png">
    <img src="assets/tarjeta-6-claro.png" width="760" alt="The character peeks over a card with a film-strip border: Plug in POURSA, the first-clients system, and your numbers cross both ways. Optional, and stronger with it. Command: /bridge.">
  </picture>
</p>

| Command | What it does |
|---|---|
| `/media-factory` | The guide: the order in which the skills are chained, from setting up a case to running ads, which one to use alone for a single job, and what you do at each step. It also keeps the evidence base the other skills read: what studies and the platforms say about hooks, retention, small numbers, selling and ad creative, each claim with its strength and its source |
| `/study` | Studies the creators in your niche. Finds the videos and carousels that beat their author's usual, drops the paid ones, breaks them down into hook, proof and payoff, and fills the bank of what works |
| `/spy` | Looks at what competitors, neighboring niches and format references from other industries are paying to promote, and what their audience asks for in public. Pulls out the format that repeats and translates it to your case |
| `/art` | Builds how your case looks. Takes the essence of the brand from its product and turns it into a system: one style per series, where the color goes in each setting, the rhythm of the profile and the color grade |
| `/shift` | A shift: measures what was posted, learns, proposes, produces the batch, queues it and ends with what it needs from you |
| `/caption` | The caption and hashtags of each piece, in plain human language and without stepping outside the offer |
| `/feedback` | Reads a conversation with a prospect like a sales coach: the score, the real objection, the suggested reply and the next step |
| `/ads` | Prepares and reads a paid test: checks whether the case is ready and builds the plan with a spending cap, the ads and the dashboard. It doesn't pay or launch anything: the key is yours |
| `/linkedin` | The founder's LinkedIn posts, about their projects or about a topic. Runs apart from the case |
| `/bridge` | Optional. Connects the factory with [POURSA](https://github.com/ru3enaa1/Poursa_leads), the system for getting the first clients of a product that's already built, both ways: it sends conversations and the week's numbers, and brings back what POURSA knows. Without POURSA the factory works the same; with it, the shift decides with more data |

## How to use it

Two ways. **The full line** chains every skill: you set up your case once, and then
each session is a shift that measures, learns and builds the next batch. **One machine
on its own** does a single job with what you hand it, when that job is all you need.

Only the full line learns. A machine on its own doesn't measure: what it makes is
measured only if it goes into `caso/COLA.csv`, where the next `/shift` reads it.

### The full line, in order

```
once per case       the way in → fill caso/ → connect
                    /spy → /study → /art → a plan per network
every session       /shift      measure → learn → propose → produce → queue → ask
                      ├─ /caption    on each piece
                      └─ /bridge     at the end, if POURSA is connected
when it happens     /feedback   a conversation with a prospect came in
                    /art        you bring a reference, or something looks cheap
                    /study /spy the ideas ran out, or a machine ran out of rows
when the gates open /ads        a paid test, with a cap you write down
any time            /linkedin   your own posts, apart from the case
```

`/media-factory` walks you through it step by step, with what you do at each one.

### One machine on its own

Each skill also works alone. It still reads your case, so fill in first what it reads.

| You only want | Use | It reads | You get |
|---|---|---|---|
| A caption and hashtags for a piece you already have | `/caption` | `caso/MARCA.md` (the tone), `ICP.md`, `OFERTA.md`, `REGLAS.md`, `EMBUDO.md` and `HASHTAGS.md` | The caption for each network and its hashtag set |
| To know how a sales conversation went | `/feedback` | The conversation, without names or phone numbers; `caso/OFERTA.md`, `EMBUDO.md`, `RESPUESTAS.md` and `REGLAS.md` | A score, the real objection, the reply ready to paste and the next step |
| What works for the creators in your niche | `/study` | `caso/CREADORES.md`; if it's empty, it asks you for 5 to 10 accounts | Measured rows in `caso/BANCO.csv` and ideas with their source |
| What your competitors pay to promote | `/spy` | `caso/CREADORES.md` and `caso/ICP.md`; if a ring is empty, it proposes names | `caso/MERCADO.md` and the format that repeats |
| A look for your brand | `/art` | Your product (logo, app screens, packaging) and the references you like | "Perception" in `caso/MARCA.md`, the styles in `caso/ESTILOS.md` and a profile sample |
| A paid test | `/ads` | Its four gates: a cutoff, someone replying in minutes, a profile that explains and sells, and a written cap | The plan, the ads, the replies and the dashboard; with a gate closed, the list of what's missing |
| Your LinkedIn | `/linkedin` | Only `persona/`: no case needed | The post, ready to publish |
| One piece of a format: a carousel, a code-built video, a story | Ask for it by its machine: *"a carousel about…"* | `caso/REGLAS.md`, `OFERTA.md`, and `MARCA.md` with its perception (if it's missing, `/art` goes first) | The piece, its cover and its caption, through the same machine as in a shift |
| Something like a piece or a profile you liked, made for your brand | Ask for it with the link: *"model this"* ([how](.claude/skills/shift/guion.md)) | The reference, and your whole case: who it's for, what you offer, your rules, your brand and your styles | The breakdown, what was taken and what changed, and the piece through its machine |
| A still or a video from a piece file | `armar.mjs` | `node motor/armar.mjs <pieza.json>`, with a template from `motor/plantillas/` and your brand | The PNG or the MP4 ([how](motor/README.md)) |
| Your real app's screens, step by step | `pantalla.mjs` | `node motor/pantalla.mjs <recorrido.json> <carpeta>`, with your built app | One screenshot per step |

## A shift

One session, one shift. Inside, in this order:

| Step | What it does | With what |
|---|---|---|
| Measure | Reads what was posted and logs it | `caso/METRICAS.csv`, `caso/EMBUDO.csv` |
| Learn | What worked and what didn't | `caso/APRENDIDO.md` |
| Propose | The pieces of the batch, from the ideas and what was learned | `caso/IDEAS.md` |
| Produce | Script, pieces and text for each one | `shift/guion.md`, the `/art` map, `motor/`, `/caption` |
| Queue | Date, time, network and format | `caso/COLA.csv` |
| Cross | What goes to and comes from POURSA, if connected | `/bridge` |
| Ask | What it needs from you, with the why and the script ready | `caso/PENDIENTES.md` |

Everything flows down five levels: feed (`/study`, `/spy`), give it a face (`/art`),
decide (`/shift`), produce (one machine per format), and post, talk and come back. What
works, out there or in your case, goes to `caso/BANCO.csv`, and each machine takes its
share from there. If a machine runs out of rows, it gets fed again before producing
blind.

### The machines

Pieces are built in [`motor/`](motor/README.md) from HTML templates shot in headless
Chrome: PNG stills and MP4 videos, frame by frame, regardless of how fast your machine
is. It records your real app step by step, grades the images and clips with your case's
look and puts your brand on them. The phone screen is always a capture of the real app:
the code never draws numbers.

The images in this README came out of the same engine: `node assets/build.mjs`.

## What you do, not the factory

- Post and schedule.
- Talk to people, and answer comments in the first hour.
- Pay for and approve every cost, image credits included.
- Record.

The factory prepares everything and leaves it in order for you in `caso/PENDIENTES.md`.

## House rules

1. **Nothing made up.** No numbers, no testimonials, no features the product doesn't
   have today.
2. **No promised results.** Not more sales, not growth, not savings.
3. **Nothing copied.** From someone else's video you take the structure, never the
   video, the audio or the text.
4. **Keys and tokens only in environment variables.** Never in a file or in the chat.
5. **The factory doesn't spend money.** It can suggest a promotion; paying for it is
   your call.
6. **You talk and you send.** The factory drafts replies; it doesn't message anyone.
7. **Personal data stays out.** Conversations come in without names or phone numbers.
8. **Only what was already done by hand three times gets automated.**

## Engine and case

```text
my-factory/
├── FABRICA.md        the blueprint: stations, loop, reel tests, promotion rule
├── CLAUDE.md         the rules that aren't up for negotiation
├── .claude/skills/   the ten skills
├── motor/            the code that builds the pieces (Node, no dependencies)
├── caso/             your business: brand, customer, offer, ideas and metrics (private)
└── persona/          who you are on LinkedIn (private and optional)
```

The engine doesn't name any business. If a skill needs a piece of data, it reads it from
`caso/` (Spanish for "case"); nothing is written inside the skill. That way the same
engine works for any niche, and what you decide for your case (how much AI goes into
your profile, for example) doesn't become a rule for everyone else.

The skills, the blueprint and the commands are in English. The folder and file names
(`caso/`, `persona/`, `motor/`, `COLA.csv`…), the CSV columns and the comments inside
the engine's code stay in Spanish, because that's where it was born and the code reads
them by those names.

## FAQ

**Does it post on its own?**
No. It leaves every piece ready, with its text, its network and its time. Posting is
yours.

**How much does it cost?**
The engine has no server and no fee. It spends your Claude plan. Everything else (ads,
a paid image generator) is optional, and you approve it with the cost up front.

**Will it bring me customers?**
Nobody here promises that. It helps you test fast, measure every step of the funnel and
decide with the data.

**Does it use AI for images?**
If your case decides so, and as much as it decides. The real product is never
generated: your app's screen is a capture of your app.

**Does it work for my niche?**
The engine doesn't know about niches; your case does. Each business's funnel (a chat, a
form, an app store) is declared in `caso/EMBUDO.md`.

**Why a factory, and why cinema?**
Because it works more like a factory than an office: it runs in shifts, each station
does one thing and the line doesn't stop. And what comes out of it is content for the
screen: that's why the character wears a fedora and glasses, and the cards have a
film-strip border. The colors are the networks' colors.

## Status

First version. The study skills have already run on a real case; `/ads` and `/linkedin`
are written but haven't run yet. What's still missing is listed at the end of
[`FABRICA.md`](FABRICA.md#what-doesnt-exist-yet), under "What doesn't exist yet".

## License

[MIT](LICENSE). The typefaces in the images are free and ship unmodified, with their
licenses, in [`assets/src/fonts/`](assets/src/fonts/): Rochester (Apache 2.0), Oswald,
Fredoka and DM Mono (SIL Open Font License 1.1).

Media Factory has no relation to any film, studio or social network. The colors recall
the networks; none of the logos are theirs.

<p align="center"><sub>Made in shifts.</sub></p>
