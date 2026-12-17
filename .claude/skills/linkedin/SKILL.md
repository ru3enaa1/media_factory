---
name: linkedin
description: Writes LinkedIn posts for the owner's personal profile, about any of their projects or about a topic, without depending on an active case. Reads the person (persona/) and the project sheet of whichever project is named. It goes standalone (a topic or a project, in a contrarian, formal, educational, demo or professional tone) or as a thread (the story of a project in chapters, only when the owner asks for it). Three layers (founder, business and craft) so that it reaches customers, partners and people who hire, and it decides when a post carries an image. Use it when the owner types /linkedin, asks for a LinkedIn post, wants to talk about one of their projects or about a topic, or asks to review their profile.
---

# The founder's LinkedIn

It is the **person's** machine, separate from the cases. The other stations make
content for a case's brand so the customer takes a step. This one makes content
about the one who builds: what they are doing, how they decide and what they know how
to do, in any of their projects. It doesn't sell a product head-on: it lets people see
someone who understands a business and knows how to build. It doesn't run on its own: no
shift calls it; it's used when the owner asks for it.

It has two readers at once, and each post says which one it speaks to:

- **The business reader:** a customer, a partner, an institution, someone from the trade.
- **The craft reader:** a colleague, a tech lead, someone who hires or who is looking for
  talent.

Everything comes from `persona/`, which belongs to the person and not to a case:

- `persona/FUNDADOR.md`: who they are, their craft, what they want to happen, their two
  readers, how they write and what they don't tell in any project.
- `persona/proyectos/<proyecto>.md`: one project sheet per project ("The project
  sheet"), with its verified facts and what isn't told about it.

The post forms are in `formas.md` and the voice (the two modes, the owner's voice and
the three passes) in `voz.md`, in this folder. If `persona/FUNDADOR.md` doesn't
exist, the first job is to write it with the owner. If the project has no sheet,
it's built before writing about it.

## How it's called

| Mode | What the owner tells it | What it reads | What it leaves |
|---|---|---|---|
| **Standalone** (default) | A topic or a project and, if they want, the tone: `/linkedin <proyecto>, educational` or `/linkedin tests that can fail, contrarian` | `persona/FUNDADOR.md`, the project sheet if they name one, and whatever that sheet says to read | A ready post, with two spare first lines. It doesn't touch any thread |
| **Thread** | `/linkedin thread <project>` | The same, plus the project's thread (`persona/linkedin/hilos/<project>.md`) | The chapter or the detour that's due, and the thread up to date |
| **Profile** | `/linkedin profile` | `persona/FUNDADOR.md`, the project sheets and the profile, if the owner opens it for that step | The review in "The profile" |

- If the owner doesn't give the tone, one is proposed with its reason and the post is
  written in it.
- A topic without a project also works: their craft, how they work, something they
  learned. The facts come from `persona/FUNDADOR.md` or from what they tell.
- No shift of a case calls this skill. If something happens in a shift that would make
  a post, the shift notes it in one line; whether to write it is the owner's call.

## The tones

The tone says how the post sounds; the form (`formas.md`), how it's built.

| Tone | What it does | Forms that suit it | The rule |
|---|---|---|---|
| **Contrarian** | Goes against a common idea in the sector or the craft | Case and bridge, Short and direct, Story with a twist | Against an idea, never against a person, a customer or a named competitor. It carries proof of its own; without it, it isn't posted |
| **Formal** | Tells what was done, for whom and where it stands | The number, Short and direct | No sales adjectives. Every figure with its source |
| **Educational** | Teaches something the owner knows how to do: a concept, a process, a common mistake | List, Document or carousel, Mistake and fix | From lived experience, without "debes" (you must). One concept per post |
| **Demo** | Shows the product or the code working | Document or carousel, Technical decision, with a real screenshot | Only what exists today, in demo mode |
| **Professional** | A decision with its cost, for whoever hires or decides | Technical decision, Mistake and fix, What it doesn't do | Says who the decision was made for and what was lost |

## The project sheet

One per project, in `persona/proyectos/<proyecto>.md`. It's built by reading the project
without touching it and with the owner, and each fact is checked again before it's
posted.

| Part | What it holds |
|---|---|
| What it is | In one line, in the project's own words, and for whom |
| Where it stands | Version, whether it's released and for whom, with the date of the check |
| Where to read it | Its repository (read-only), its `caso/` if it's a factory case, and its public links. A source that only exists on the owner's computer is noted as such: no one outside can verify it |
| Facts | The fact, its source and the date of the check. A figure the document claims but no one measured again is marked as such |
| Decisions | What was decided, why and what it cost, with its source. It's the raw material of the craft layer |
| What isn't told | What isn't finished, what's waiting for a review, what weakens its security, other people's data |
| Topics | By layer, the ones with the most to tell |
| Thread | If it has one, `persona/linkedin/hilos/<project>.md` |

## The three layers

| Layer | What it talks about | Raw material |
|---|---|---|
| **Founder** | Decisions, doubts, mistakes and what was learned selling. Why it was done this way | What the owner tells and, if the project is a factory case, its `caso/APRENDIDO.md` |
| **Business** | The customer's problem, the market's numbers, how the sector works | The project sheet and, if it's a case, its `caso/ICP.md`, `caso/MERCADO.md` and `caso/OFERTA.md` |
| **Craft** | How it's built: a technical decision and what it cost, a test, a limit stated head-on | The sheet's decisions, and the project's code and documents, read without touching them |

In a thread, a normal week carries one post from each layer. The craft one is the one that
opens the door to people who hire: it shows a decision with its reason, not a list of
technologies.

Besides the layer, each post goes on a shelf:

- **Broad:** a topic that touches a lot of people. It brings readers.
- **Narrow:** the exact problem of the customer or of the craft, in its vocabulary. It
  brings conversations. It usually gets fewer reactions, and that's no reason to drop it.
- **Lab:** what's being tested or learned this week.

The shelves are the stages of `../shift/guion.md` (section 5, "The stage"), for a person:
broad works the top (TOFU), narrow and lab the middle (MOFU), and the profile with its
next step does the bottom (BOFU). A post that offers something head-on (a service, the
owner's availability) is BOFU: it's rare, and it goes out only when the owner asks for it.
The story posts go through "The HRST pass" (`../shift/guion.md`, section 3) before the
three passes of `voz.md`.

## The thread

Only when the owner asks for it (`/linkedin thread <project>`): the posts tell, in
chapters, the story of a project that's being built. Each chapter leaves the door open to
the next one, with a last line that says what's coming or with a question the next one
answers. Whoever follows the owner reads a series, not loose announcements.

### How it starts (weeks 1 and 2, always the same)

1. **Chapter 1 · The formal introduction.** What's being built, for whom, where it
   stands today and what the series will tell. Founder mode with the most technical
   voice: at least one fact about how it's built.
2. **Chapter 2 · How it's built.** The product's central technical decision, with
   its reason and its cost. Craft mode.
3. If week 2 carries a third post, it's chapter 3: how it will be tested in the
   market.

During these two weeks there are no detours.

### The thread goes hand in hand with the project

A chapter only tells what already happened. Before writing, check where the project
stands: if it's a factory case, in its `caso/`; if not, in its sheet and its
repository.

| What the case says | Where to read it | Chapters that can already be told |
|---|---|---|
| No pieces published | `caso/COLA.csv`, `caso/METRICAS.csv` | The formal introduction, how it's built, the problem with its data point, how it will be tested |
| The first batch is in the queue or published | `caso/COLA.csv` | Behind the scenes: how a piece was made, the format bet and why |
| There are numbers from the first weeks | `caso/METRICAS.csv`, `caso/EMBUDO.csv` | What the numbers said, with real figures; what went wrong |
| There was a cutoff or a change of rung | `caso/EMBUDO.md` | The decision: continue, change or run ads, and why |
| The product changed | The product's repository, read | The technical decision behind the change |
| The owner told something new | What they say in the session | The story, with their permission |

If the stage hasn't changed since the last chapter, the week is filled with detours or
with context chapters (the problem, how it's built). Never with something that didn't
happen.

### The detours

From week 3 on, the thread is interrupted on purpose: posts that don't follow the
story. They give the series air, show other sides of the owner and reach people who
don't follow the series.

- **How many and where, at random.** Each two-week block is planned in one go. A
  number from 1 to 3 is drawn (`python -c "import random; print(random.randint(1, 3))"`):
  that's the block's number of detours. Their slots within the block are also drawn. The
  result is noted in the project's thread.
- **Limits on chance:** never more than two detours in a row, and the block ends on a
  chapter, so the story isn't lost.
- **Types.** Pick the one that has raw material that week, without repeating the type of
  the previous detour:

| Type | What it is |
|---|---|
| Contrarian opinion | About the craft, the sector or the way of working, with an argument of its own |
| Technical aside | A tool, a test, a mistake or a learning that isn't about the product |
| Another project | Another of the owner's projects, with verified facts |
| Something personal that helps | How they study, how they organize their work, where they changed their mind. Personal, not intimate |
| Case and bridge | A public fact with a date and a source, brought to the reader's business (`voz.md`) |

- The detours meet everything else: verified facts, the project's rules and the
  voice.
- The chapter that comes after a detour doesn't summarize; if needed, half a line
  ("Back to…").

## How to speak

**The audience is professional.** On LinkedIn the readers are business owners, directors,
executives, tech leads and people who hire. The tone mixes the founder who tells what
they're living through with the judgment of someone who decides: what was decided, with
what data, what it cost, what risk was taken and how it will be measured. What on the
brand's networks is a meme or a contrarian idea, here is a case with data or an opinion
with an argument. No salesperson jargon and no decorative emojis. The forms that work
best for the creators that were studied are in `formas.md`, and those are the ones used.

- In first person and from lived experience: "I did", "I chose", "I got it wrong on".
  No "debes" (you must) and no lessons for everyone. Nobody wants to read a guru.
- One idea per post. If there are two, they're two posts.
- The first two lines do almost all the work: they're read before the "see more".
  They say what it's about and who it's for.
- Short by default. The long form is used when there's a story to fill it.
- One technical word per post, explained in half a line. The business reader can't get
  lost and the craft reader can't get bored.
- Opinion with an argument. It's fine to go against a common piece of advice if there's
  something of your own to back it.
- Say what you don't know and what went wrong. It's what builds the most trust.
- It's written in one mode, founder or craft, and in the owner's voice. Both modes
  end in the customer's business (`voz.md`).
- It goes through the three passes of `voz.md`: the house human pass, the LinkedIn
  signals and the `humanizer` skill if it's installed.

## What doesn't get posted

- A fact that isn't in `persona/FUNDADOR.md` or in the project sheet, or that wasn't
  checked that day at its source. Every figure has its origin noted in the draft.
- A feature the product doesn't have today, or a plan told as done.
- Customer data, conversations or names without written permission.
- Details that weaken the product's security.
- Attacks on a competitor. You can talk about what was learned looking at the market,
  without naming anyone.
- What the sheet says isn't told, and what the project's rules forbid (its
  `caso/REGLAS.md`, if it's a factory case).

## The image

A post carries an image only if the image shows something real that the text doesn't
say. If not, it goes without an image: the short and direct form works on its own.

| Type | Layer | What it shows |
|---|---|---|
| Real screenshot | Craft and business | The product's screen in demo mode (the text says the figures are samples; the image carries no label), a passing test, code without sensitive data |
| Own diagram | Craft | How the pieces connect, in five boxes or fewer |
| Chart with data | Business | A number with its source written on the image |
| Real photo | Founder | The owner working, the place, the pilot (with permission from whoever appears) |
| Brand piece | Founder, in chapters about the content | A still or a frame, presented as what it is: "this came out this week" |
| Document | Any | 5 to 9 stills, for lists and processes (`formas.md`) |

- **Not allowed:** stock photos, AI-generated people, cards with famous quotes,
  screenshots with personal data or secrets, other people's logos. An image made with
  AI is disclosed in the text, not with a label on the image.
- **Sizes:** vertical, 1080 × 1350, by default, because it takes up more of the phone
  screen; square, 1080 × 1080, for diagrams. If it carries text, twelve words or
  fewer, readable on a phone. Colors and fonts of the brand of the project being
  discussed (its `caso/MARCA.md`, if it's a case), restrained: it's a person's
  profile, not an ad. A factory working rule; it's adjusted with the log.
- **How many:** at first, one in every two posts carries an image, and chapter 1
  always does. After a month, the log compares with and without an image, and what it
  says rules.
- **Who makes it:** the factory (screenshot, diagram, chart) or the owner (photo).

## The files

Everything in `persona/`, following the order in `FABRICA.md`, "The folders". Nothing
else.

| File | What it holds |
|---|---|
| `persona/linkedin/hilos/<project>.md` | A project's thread, if it has one: the chapters in order with their status (idea, ready or published, with the date), the bank of detours and the draw for each block |
| `persona/salida/entregas/linkedin/<fecha> <proyecto o tema> <pieza>/` | One folder per ready post: `2027-03-04 Project C2 how it is built` in a thread, `2027-03-06 Tests that can fail` standalone, or `sin fecha …` (no date) while the owner hasn't set the day. It holds `post.md` (number, chapter or detour, suggested day, language, image, the text, two spare first lines, the facts with their source and what's measured) and `imagen.png` if it has one. What builds the image goes in `persona/salida/proceso/`. Not versioned |
| `persona/linkedin/REGISTRO.csv` | One row per post made, from any project or topic |

When the owner posts: its folder moves to `entregas/linkedin/publicadas/`, the thread
(if it belongs to one) marks the chapter as published with the date and the link, and
the log gets a row. That way, only what's waiting to be posted stays in
`entregas/linkedin/`.

## Steps

1. **Read.** `persona/FUNDADOR.md`, the project sheet if one is named (and whatever
   the sheet says to read, without touching it), whatever is left in
   `persona/salida/entregas/linkedin/` and the log. In a thread, also the project's
   thread and where the project stands (the table in "The thread goes hand in hand with
   the project").
2. **Pick the raw material.** A decision, a real number, a mistake, a question from a
   customer, something that was learned, a limit of the product.
3. **Pick what's due.** Standalone: the tone the owner asked for, or the one proposed
   with its reason ("The tones"). In a thread: the next chapter or a detour, according
   to the block's draw, and the week doesn't repeat a layer. Then, in both: layer,
   mode, shelf, reader, form, language and image (`formas.md`, `voz.md`, "The
   image").
4. **Write.** Three different first lines and a body. Pick one; the others stay as
   variants.
5. **Check the facts.** Every figure and every claim against its source. What can't
   be checked is removed or asked of the owner.
6. **The three passes** of `voz.md`, the comparison with the draft, the voice test and
   the read-aloud: would they say it like this in front of a colleague?
7. **Deliver** each post in its folder in `persona/salida/entregas/linkedin/`, with
   `post.md` and the image beside it if it has one (`imagen.png`) and, if it belongs to
   a thread, update the thread. Each post with: project or topic, tone, number, chapter
   or detour, layer, mode, suggested
   day, language, image, the facts with their source, the text, the first-line
   variants, the passes done and what's measured.
8. **After posting.** What "The files" says: its folder moves to `publicadas/`, it's
   marked in the thread if it belongs to one and it goes to the log with its numbers.
   What worked is repeated in three variations; what didn't is noted and one thing is
   changed.

## The profile

It's reviewed once and whenever the goal changes. The factory proposes the texts; the
owner changes them in their account.

| Part | What it must achieve |
|---|---|
| Headline | In one sentence: who they help and what they solve, and their craft. Not the job title and the company |
| Photo | Clear and recognizable |
| Banner | One line on what they do and for whom, and how to reach them |
| About | What they'd tell a customer or a boss in the first meeting, in the words people would search for them with. Not a biography by dates |
| Featured | The proof: the product, a demo, the code if it's public, a post that explains well |
| Next step | That whoever lands there knows how to write to them and what for |

Test: someone who comes in for three seconds, do they understand what this person does
and for whom?

And another: that the profile doesn't say more than the facts. If the headline or the
"About" say something `persona/` doesn't back (a product "released" that isn't, an old
figure), the change is proposed before the first post. People who hire check.

## The language

Each post goes in a single language. The profile can have two.

- By default, the language of the customer's market: the business reader is there.
- If the owner is looking for work in another language, the craft posts can also be
  tested in that language, as a separate post, not translated within the same one.
- The log notes the language, to compare later.

## The network before the post

What's posted is seen first by connections and followers. With very few, almost no one
sees it, however good it is. If the owner has fewer than about a hundred connections
across the two readers (a factory working rule, with no source), the network comes first
and in parallel with the first posts:

- **Connect** every week with people from both readers, with a one-line note that says
  why. Without selling and without attaching anything.
- **Comment with substance** on those people's posts: an experience, a data point, a
  real question. Not "Great post!".
- The factory can propose what kind of people to look for and what point to add in a
  comment. The owner searches, connects and writes.
- Note in the log how many new connections there were each week.

## Rhythm and measurement

- Two or three posts per week. Not stopping matters more than the number.
- A post type isn't judged before a month or on a single piece.
- What counts, in this order: conversations started (messages from customers,
  partners or recruiters), profile visits, saves and comments with substance,
  and last, reactions.
- `persona/linkedin/REGISTRO.csv`: date, project, piece (chapter N, detour or
  standalone), layer, mode, tone, shelf, form, language, image (no, or its type), first
  line, link, impressions, reactions, comments, saves, profile visits, conversations,
  from whom (business or craft) and new connections that week.
- The owner brings the numbers from their account.

## Limits

- The factory writes; the owner posts. No one goes into their personal account unless
  they ask for it for that step, and never with automated tools or scrapers.
- No commenting, no reacting and no writing to anyone in their name. It can leave
  message drafts; the owner sends them. A first message opens a conversation: it
  doesn't sell or attach anything.
- From the creators that are studied, the structure is taken, never the text.
- What's said about the network's algorithm comes almost entirely from people who sell
  courses or tools. It's treated as a hypothesis: it's tested and noted.
