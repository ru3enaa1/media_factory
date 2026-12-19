---
name: caption
description: Writes the caption and picks the hashtags for a piece so people find it, read it and reply, in a person's language and without stepping outside the offer. It also studies which captions go with the videos that stand out. Use it when the owner types /caption, asks for the text or the hashtags of a post, or inside /shift after each script.
---

# Captions and hashtags

Business details are read from `caso/`: the tone in `MARCA.md`, the customer's words in
`ICP.md`, what can be said in `OFERTA.md`, what is forbidden in `REGLAS.md`, the action and
the link in `EMBUDO.md`, and the hashtags in `HASHTAGS.md`.

This skill has two jobs: **studying** and **writing**. If the owner doesn't say which, it
writes.

## What is known and what isn't

- The networks read the caption, what is said in the video and the on-screen text to
  know what a piece is about and whom to show it to. Hashtags help classify it.
  Instagram says they don't raise reach on their own.
- Instagram and TikTok allow five hashtags per post at most.
- Instagram shows about 125 characters before "more". On Instagram, links in the
  caption can't be tapped; on Facebook, they can.
- The published studies on which caption performs best come from tools that sell
  something, with samples from other accounts and other countries. They are useful to
  start. What decides is your own data: the caption type and the hashtag set are
  experiment variables, just like the hook.
- What the evidence says about first lines (questions, negative words, a gap that
  closes) is in `../media-factory/enganche.md`; about offers and plain words, in
  `../media-factory/persuasion.md`.

## Studying

It is done with what `/study` and `/spy` already gathered. No separate pass is opened.

1. From each account, take the standouts and three or four ordinary pieces.
2. From each caption, note: the first line, the length in lines, whether it asks
   something, what it asks for, which words of the problem it uses, and how many
   hashtags it carries and which ones.
3. Compare within the same account: what the standouts' captions have that the ordinary
   ones don't.
4. Write what repeats in `caso/MERCADO.md`, under "Captions", as a hypothesis and with
   the number of pieces looked at. The hashtags go to `caso/HASHTAGS.md` as
   candidates.

No caption is copied. Its form is noted.

What came out of the first study (in `caso/MERCADO.md` of the case where it was done):
each account uses a fixed template, and the caption barely changes between what broke
out and what was ordinary. What decides is the topic and the hook. That is why the study
is done per account and compared within the account, never across accounts.

## Writing

A script from `caso/guiones/` goes in. Out come the caption, the hashtags, and which type
and which set were used.

**Two different jobs.** In a reel, the caption goes along with the video: it carries the
request and the words people search with, and it can be short. In a photo or a carousel,
the caption is also content: it tells what the image can't.

### 1. The parts

| Part | What it does | How |
|---|---|---|
| First line | It's the only thing seen before "more". It has to make sense on its own | Name the customer or their situation in their words. Don't repeat the video's hook: complete it. What matters goes in the first 125 characters. Never start with a greeting, a hashtag or an emoji |
| Body | Says what the video didn't get to say | Two to four short sentences. A real scene or a fact from `OFERTA.md`. Here, inside normal sentences, go two or three words the customer would search for this with |
| Question | Invites a reply | Just one, answerable with a word or a number and from the reader's own experience |
| Action | Leads to the funnel | Sized to the piece's stage (`../shift/guion.md`, section 5, "The stage"). TOFU: the send request leads, saying whom to send it to, and the action goes last, quietly. MOFU: save it, or the comment word if the owner approved it. BOFU: the one in `caso/EMBUDO.md`, just one, with that network's link or instruction. In every stage, a single main ask (`../shift/guion.md`, section 6) |
| Hashtags | Classify the piece | Up to five, at the end. See [hashtags.md](hashtags.md) |

### 2. The tools

Use one or two per caption.

- **Call out the segment.** People stop at what talks about them: their trade, their
  time of day, their problem.
- **The concrete.** A thing you can see ("the notebook of what people owe you") is
  understood and remembered better than an idea ("control of your finances").
- **Open something and close it.** The first line leaves a question open, and the video
  or the body answers it. If it isn't answered, it's a trick: don't use it.
- **Easy question.** The less it costs to answer, the more people answer.
- **A single request.** Two requests compete and neither gets done.
- **Easy sentences.** Common words and short sentences. What reads without effort is
  believed more.
- **Social proof.** Only if it exists and `caso/OFERTA.md` allows it.

What isn't done: asking for comments, likes or friend tags without a reason that helps
the reader. Asking people to comment a word to receive something is only used if the
owner approved it as an experiment, because someone has to answer each one.
When it is used:

- It's one word, easy to type, and the same one the video says and that shows on
  screen.
- It's asked once, at the beginning or at the end.
- What was promised arrives in the first message, with no conditions. The owner sends it
  with the text from `caso/RESPUESTAS.md`, which is ready before posting.

A send request ("Send it to someone who…") doesn't compete with the action: it asks for
nothing in return, and sends are what carry the piece to new people the most.

### 3. The types

Each caption is of one type. The type is noted so the types can be compared.

| Type | Form |
|---|---|
| `pregunta` (question) | Opens by asking about the customer's situation and closes with the action |
| `escena` (scene) | Tells a moment of the business in two or three sentences |
| `pasos` (steps) | Says what to do, in two or three numbered steps |
| `directa` (direct) | What it is, who it's for, who it's not for, and the action |
| `palabra` (word) | Opens with what you get and the word to comment for it; the body says what it includes |

### 4. The human pass

Before delivering, run the text through [humano.md](humano.md).

### 5. The review

- Does it say something that isn't in `caso/OFERTA.md`? Remove it.
- Does it promise a result or break something in `caso/REGLAS.md`? Remove it.
- Did something made up get back in by one of the four ways (`../shift/guion.md`,
  section 2)? Remove it, and if the claim is worth having, note in `caso/PENDIENTES.md`
  what proof would allow it.
- Does the first line make sense without seeing the video, and does it start without a
  greeting, hashtag or emoji?
- Is there a single question and a single action? (The send request doesn't count as
  another one.)
- If it asks for a word, is it the same one as in the video, and is the reply already in
  `caso/RESPUESTAS.md`?
- Is there a link on Instagram? It can't be tapped: it goes in the profile or as an
  instruction.
- Does it fit the network's limit? Instagram: 2,200 characters, and better around 600 or
  fewer. TikTok: whatever the app shows when posting.
- If the piece is mostly generated (its images, scenes or main character) or uses a
  synthetic voice, it carries the label that `caso/REGLAS.md` asks for. A real
  recording that AI only edited doesn't carry it for that alone.

## Deliverable

Per piece and per network:

```
Type: escena
Hashtag set: B
Caption:
<the text, ready to paste>
```

In `caso/COLA.csv`, the type goes in `descripcion` and the set's letter in `hashtags`.
Between two pieces being compared, only one thing changes.

## Limits

- No figures, testimonials or features are made up.
- Other people's captions are not copied.
- The skill writes the text. Posting is another step, and the owner authorizes it.

## Where this comes from

What the networks and the head of Instagram say about hashtags and signals, reviewed in
December 2026 (`hashtags.md`). The 125 characters, the two jobs, the word to comment, the
send request and some signals in `humano.md`: from instagram-agent-skill (MIT license)
and from the captions of the peaks that were studied, put in our own words. The four
ways the made-up gets back in: from marketingskills (Corey Haines, MIT license).
