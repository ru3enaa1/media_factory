# The voice

Reference for `/linkedin`. How a post sounds: which mode it's written in, how the
owner's voice is captured and the three passes that leave it human. The owner's voice
is in `persona/FUNDADOR.md`, section "The voice". Only the method is here.

## The two modes

Each post is written in one. Both end in the customer's business: the owner doesn't
talk about themselves for the sake of it, they talk about what they build for someone.

| | Founder mode | Craft mode |
|---|---|---|
| Layers | Founder and business | Craft |
| Who speaks | The person who decides, sells and gets things wrong | The person who builds and verifies |
| About what | A decision, an opinion with an argument, a market data point and what it means | A technical decision, a test, a limit, a mistake and its fix |
| How it starts | An opinion, a scene or a number | What had to be achieved for the customer |
| Where it ends | In what happens to the customer or the sector | In what the customer gains or loses with that decision |
| The technical word | Almost never | One, explained in half a line |
| The proof | A fact with a date and a source | A number from the code: tests, times, lines, versions |

A craft post that doesn't say who the decision was made for is a programmer's note. A
founder post with no fact is just one more opinion. Both fail the same way.

### The "case and bridge" form

It works best in founder mode:

1. A first line with a stance: what you think, without explaining it yet.
2. A concrete case with a date and a number: a news item, a public data point, something
   that happened in the project.
3. The bridge: what it has to do with the reader's business or with the customer.
4. The writer's own stance, in first person and with its argument.
5. A one-line closing, or a question that's answered from one's own experience.

What's taken from those who use it well is the structure. Not the long sign-off at the
end, nor the course pitch in every post, nor their way of talking.

## The owner's voice

It's built once, with texts the owner wrote without thinking of posting them and with
ones they did post: messages, notes, emails, old posts, their "About" section. Three to
five are enough. It's saved in `persona/FUNDADOR.md`, section "The voice", with what's
looked at in each text:

| What's looked at | Example of what's noted |
|---|---|
| Sentence length | Long, chained with commas; or short and with numbers |
| How it starts | With the context, with a verb, with a question |
| The order | First the why and then the what, or the other way around |
| Their own words | The ones they repeat and the ones they never use |
| How they address the reader | Tú, usted, nosotros (informal you, formal you, we) |
| How much emotion they show | Restrained, enthusiastic, dry |
| How they persuade | With a system, with a story, with a number, with what other people say |
| What they don't do | Swearing, emojis, capitals, words in English |

From those texts we take **how** they write, never **what** they say. A fact that appears
in an old message doesn't go into a post unless it's verified in
`persona/FUNDADOR.md`.

The voice isn't copied whole. It's split in two:

- **What's theirs and stays:** their words, their order, how they address people, their
  way of persuading.
- **What costs the reader and is trimmed without erasing it:** for example, if they
  chain long sentences, one long sentence per post remains and the next one is short. If
  they write with mistakes in chat, the post is written correctly.

Test: if the owner reads the draft and says "I don't talk like that", the voice rules
over any rule in this file.

## The three passes

In this order, after writing the draft in the owner's voice.

### 1. The house human pass

`.claude/skills/caption/humano.md`. It removes staged contrasts, threes in a row,
morals, brochure verbs and filler. The sales signals (hashtags, the brand's name) weigh
less here; the rest weigh the same.

### 2. The LinkedIn signals

What gives away a post written for the algorithm and not for a person:

| Signal | Example | What to do |
|---|---|---|
| The excited announcement | "Me complace anunciar" (I'm pleased to announce), "Emocionado de compartir" (Excited to share), "Feliz de contarles" (Happy to tell you) | Say what happened |
| The cascading sentence | One word per line, five lines in a row | Whole sentences, paragraphs of one to three sentences |
| Manufactured suspense | "Y aquí viene lo interesante" (And here comes the interesting part), "Spoiler:", "Lee eso otra vez" (Read that again) | Keep telling |
| The fake twist | "No se trata de X. Se trata de Y" (It's not about X. It's about Y) | Say Y |
| The grand opening line | "En un mundo donde…" (In a world where…), a famous quote | Start with the case |
| The moral with a title | "Lección:" (Lesson:), "La enseñanza:" (The takeaway:) | Let the story show it, or a sentence in first person |
| The bait | "¿Estás de acuerdo?" (Do you agree?), "Comenta SÍ si…" (Comment YES if…), "Dale like si…" (Like if…) | A question that's answered from experience, or nothing |
| Bullets with emojis | ✅ on every line, 👇 before the text | Numbered steps or running sentences |
| Capitals for emphasis | "Esto es CLAVE" (This is KEY) | Let the sentence carry weight through what it says |
| The long sign-off | "Sígueme, activa la campanita y comparte" (Follow me, ring the bell and share) | Nothing. The profile already says who they are |
| The thread | "Hilo 🧵" (Thread 🧵), "1/" | LinkedIn isn't a thread |
| The life change | "Esto cambió todo" (This changed everything), "Nadie te dice esto" (Nobody tells you this) | The concrete change, with a number if there is one |
| Buzzwords | disruptivo (disruptive), ecosistema (ecosystem), sinergia (synergy), apalancar (leverage), escalar (scale) as a verb for everything | The everyday word |

The signs that survive a first pass (the wise sentence, forced wit, a burst of short
sentences, everything the same size, a voice with no limits, the text talking about itself,
a number too round) are in `../caption/humano.md`, "Signs that survive the first pass",
and they apply here too. So does the competitor test: if another founder could sign the
post as it is, it's missing what only the owner lived.

### 3. The `humanizer` skill, if it's installed

It's a public add-on for Claude (github.com/blader/humanizer, MIT license). If it
appears in the list of skills, the draft goes through it with these conditions, which go
in the same instruction:

- The text stays in the language it was written in.
- It's given the "The voice" block from `persona/FUNDADOR.md` as a sample.
- It doesn't add facts. The skill allows adding true details; here nothing is added that
  isn't in `persona/FUNDADOR.md`, in the project sheet or in the source noted in the
  draft.
- It doesn't change figures, quotes, product names or the conclusion.

If it isn't installed, carry on without it and the draft notes it. Installing it is the
owner's decision (it's done from `/plugin`); the factory doesn't install it.

### After the three

1. **Compare with the draft.** The same figures, the same quotes, the same
   conclusion, no new promise, nothing lost. If a pass slipped something in, it's
   reverted.
2. **The voice.** Read it next to the "The voice" block: does it sound like them? If the
   pass left it correct but foreign, the voice wins.
3. **Out loud.** Would they say it like this in front of a colleague? The sentence where
   they'd change their tone to sound like a keynote speaker gets rewritten.

The draft notes which passes were done: "human, LinkedIn, humanizer" or
"human, LinkedIn, no humanizer".

## Where this comes from

- The list of signals and the procedure (find the spot, rewrite only what's affected,
  compare with the original) follow blader's `humanizer` skill (MIT), rewritten for
  Spanish and for LinkedIn.
- Building a voice profile from real texts and applying its rhythm without its content
  is the idea behind the voice profiler in `humanize-kit` and the variant of `humanizer`
  with a voice corpus (both MIT-licensed). Here it's done by hand and saved in the case;
  neither of the two is installed.
- The "case and bridge" form comes from reading 20 consecutive posts by a
  Spanish-language business creator with a large audience (2026-12-15). It's an
  observation, not a tested rule.
- The signs that survive a first pass and the competitor test: from the list of AI tells
  in marketingskills (Corey Haines, MIT license), put in our own words.
