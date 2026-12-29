# How a script is written

Reference for `/shift` (the "Write" step), for `/study` and for `/linkedin`. There is no
data from any business here: everything about the case is read from `caso/`.

The method combines what the factory already did with what a team that grew fast on
social media explained in public about how it writes (see "Where this comes from", at the
end). It is said in our own words. The numbered rules are working rules: they get adjusted
with the case's data.

## What rules the message

A piece has two layers with the same weight:

- **The message:** what is said, in what order and why someone stays. This guide
  rules it.
- **The art:** how the brand looks and moves. `/art` rules it
  (`../art/matrices.md` and `../art/movimiento.md`).

The art is built to fit the message, without depending on it. It has its own
rules, its own test and its own continuity (the series, the profile), which don't change
with each script. The two layers meet in the piece's register
(`../art/movimiento.md`, section 1). The hook's image carries the same idea as its
text, without repeating its words, and the art gives the brand's feel to what the
message tells.

In the message layer, the method was explained in public by 30X, an account that grew
fast on social media, in its open classes and panel. It is checked against what the
peaks of each case's competitors and neighbors do (`caso/MERCADO.md`).

**The proof behind it.** The same account, the same day: one video with 1,371 views
and another with more than a million. According to what they explained, what changed
between the two was the topic (one had a contrarian take and a story), who it applied to
(almost anyone), the first seconds (what people recognize, right away) and timeliness
(something from the day before). Those are the four levers (section 4).

In the message, in order of weight:

1. **The three-second hook** ("The three-second hook", in section 3). That is where
   someone decides whether to stay.
2. **The backbone: problem, authority and solution** (section 2). Without authority, the
   piece asks to be believed.
3. **The four levers** (section 4).
4. **What already worked in the niche** (section 1, second input). Each script names
   the peak from competitors or a neighbor that it takes the form from, and why.
5. **The four pillars** across the batch (section 5).
6. **Test, measure and triple** (section 8).

If a script fails on the hook or on the backbone, it isn't produced. If the piece fails
the art test (`../art/matrices.md`, section 11, and `../art/movimiento.md`, sections
7 and 8), it doesn't go out either. A piece goes out when both layers pass, whether it is
an AI video, a carousel or a still.

## 1. The three inputs

A script doesn't start from a blank page. It starts from three things that already exist:

| Input | What it is | Where it is read from |
|---|---|---|
| What people ask | Questions, doubts and objections, in their exact words | Conversations analyzed with `/feedback`, `caso/RESPUESTAS.md`, comments on our own posts, and what other accounts' audiences ask for in `caso/MERCADO.md` |
| What already worked | Our own pieces with their numbers. If there are none yet, the standouts from `/study` | `caso/METRICAS.csv`, `caso/APRENDIDO.md`, `caso/MERCADO.md` |
| The backbone | Problem, authority and solution, in every piece | `caso/ICP.md`, `caso/OFERTA.md` and, for authority, `persona/FUNDADOR.md` and the project sheet, or the proof of the product |

If the first input is missing, the script is still written, but it is marked "no
customer words" and the shift asks for conversations.

The second input is never skipped. The script names the peak it takes, which is a row in
`caso/BANCO.csv` for its machine: whose it is, how far it went above their account's
usual, with what hook, and what form is taken from it without copying anything. If the
bank has no row that works, the script is marked "no niche reference" and the shift
proposes `/study` or `/spy`.

## 2. The backbone: problem, authority, solution

- **Problem.** What hurts the customer, said the way they would say it. Just one.
- **Authority.** Why the speaker knows about this. It is something that was done or that
  can be seen: what was built, how many people were served, the real screen. Never a
  title, an adjective or a number that isn't in `caso/`. If there is no authority to show,
  the proof is the product working.
- **Solution.** One, concrete, with the next step (the action in `caso/EMBUDO.md`).

The piece without authority asks to be believed. The piece with it shows it.

**How the made-up gets back in.** Four ways, checked in every script and every caption:

- a true fact loses its condition: what holds for some, or for a while, is said for
  everyone and for good;
- something the piece suggests ends up said as a fact;
- a claim that was ruled out comes back softened ("many businesses…", "almost always");
- a credential, a number or an experience shows up that nobody provided.

When a claim is ruled out, the script notes what proof would allow it, and that goes to
`caso/PENDIENTES.md` as a request to the owner.

On top of the backbone goes the usual form: hook, context, problem, solution,
proof and action.

## 3. Draft and reaction

It is easier to fix a draft than to invent from scratch. So:

1. With the three inputs, write three different hooks and one body.
2. Read it as the ideal customer: at what second do they leave, and why?
3. Pick a hook, fix the body and keep the discarded hook as a test
   variant.
4. Before producing, run it through "The HRST pass" (at the end of this section).

Context rules. A draft without the inputs comes out generic.

### The three-second hook

In the first three seconds the person decides whether to stay. The hook is the first thing
that is read and the first thing that is seen. It isn't the series name, a greeting, the
brand, or the introduction to the topic.

| Type | What it is like | The form, with no one's data |
|---|---|---|
| **Pain** | Names what happens to the customer, in their words and as a scene | "Sold all day. So how much is left?" |
| **Controversy** | Contradicts a tip or a belief that the niche repeats | "Selling more isn't earning more" |
| **Trick** | A trick question or a calculation that doesn't add up the way it seems. Leaves something open that the ending closes | "100 came in and 20 stayed. Where's the rest?" |
| **Shocking number** | A real number with its source, or a sample number stated as a sample | "Say 100 comes in. Look how much is left" |

Working rules:

1. **Up to eight words on screen.** It is read in under two seconds, and the image
   carries the same idea for people watching without sound.
2. **It goes in the first frame,** with something that is already moving (`../art/movimiento.md`,
   section 3). The series name, if it is there, goes small.
3. **It opens something and the piece closes it.** What the hook promises is paid off
   before the end. If it isn't paid off, it is a deception and people don't come back.
4. **A trick isn't a lie.** The catch is in the question, never in the data. Nothing
   that isn't in `caso/OFERTA.md`, no promise of results and nothing that
   `caso/REGLAS.md` forbids. If the network rejects questions that hint at the reader's
   situation, the pain is told as a scene or as an example.
5. **Write three, of at least two types.** Each one stays in the script with its
   type. That way the shift can later look at which type gets more people past the
   three seconds. The three differ in who they speak to, what moves that person (in
   their words) or the form: three wordings of the same line count as one.
6. **The test:** with only the first frame in view, would someone from the segment who
   doesn't know the brand understand what it is about and want to see second 4? If not,
   rewrite it before producing.
7. **Three parts.** Each hook is written as what is seen, what is said and what is
   read. They carry the same idea and split the work: the image shows what the text
   doesn't need to say, and the line on screen isn't the spoken one word for word.

A weak hook isn't fixed with production. If all three come out weak, one of the
three inputs is missing: go back to what people ask.

**What the evidence says.** These rules were checked against studies and the platforms'
pages in `../media-factory/enganche.md`. In short: the first three seconds are the one
window every network measures by name; a gap pulls most when it's moderate and closes
inside the piece; a concrete mistake stops a few more people, but fear doesn't, and a
loss frame doesn't persuade more; question hooks lean negative in headline tests. None of
it was tested on short video, so the case's retention decides.

### The hook forms

Each type is written with one of these forms. The number goes in the script, next to the
type, and in `caso/METRICAS.csv`. That way the shift can count which forms get more
people past the three seconds in the case.

| # | Form | Type | What it is like, with no one's data |
|---|---|---|---|
| F1 | The replacement | Pain or number | Names something the customer pays for or suffers, and announces there is another way: "Still doing it by hand?" |
| F2 | The cost that drops | Number | A known cost or time against a much smaller one, both verifiable |
| F3 | The reversed order | Controversy | "Stop doing this" |
| F4 | What nobody says | Trick | "What nobody tells you about this" |
| F5 | Wrong and right | Controversy | "This is how almost everyone does it. Not like this", and then how |
| F6 | If this happens to you, watch | Pain | "If you close up and don't know how much is left, watch this" |
| F7 | The objection | Pain | The customer's excuse, said the way they say it |
| F8 | The literal question | Pain | A real question from a customer, in their words and without their name |
| F9 | The call-out | Pain | "For anyone who sells every day" |
| F10 | The list with a favorite | Trick | "Three ways to do it. The last one is the one we use" |
| F11 | The half sentence | Trick | Starts in the middle of a sentence or an action |
| F12 | The contrarian | Controversy | Contradicts a niche belief: "Selling more isn't earning more" |
| F13 | Head to head | Controversy | Two ways of doing the same thing, both on screen |
| F14 | The fact | Number | A real number with its source |
| F15 | The receipt | Number | The proof on screen from the first frame: the product showing the number |
| F16 | Before and after | Number or pain | Both scenes, the before one first |
| F17 | The cold demo | Any | The product doing the task in the first frame, with no preamble |
| F18 | The well-known reference | Trick | Something everyone knows, named in words, against how simple it is here. Never its image, its character or its music |
| F19 | The reveal | Trick | "Look what's inside". In a carousel, the envelope or the zoom |
| F20 | The date | Timeliness | Something real from the season or from a date that can be verified |
| F21 | The turn I didn't see | Trick | "I thought the problem was X, until I saw Y": a belief reversed by something seen. Only with a real story from the case, or told as an example |
| F22 | Can it be done in this time? | Trick or number | "Can you close the day in two minutes?": a task and the time the product really takes for it, measured. Never a result for the business |

Not used: someone else's result ("my client made this much"), urgency that doesn't exist,
the superlative ("the best"), "stealing" someone's idea, and "you're losing money" without
a fact from `caso/` (`../media-factory/enganche.md`, section 5). "What it cost me to learn this"
and "before and after" only with a fact that is in `caso/`.

The form doesn't decide on its own. In the first account studied with the median, the same
form (F1) landed at twelve times the usual in one piece and at half in another. What
changed was the concrete part: the object that is named and what is delivered. If
`/study` finds a form that isn't here, it is added with the next number.

### The hook review

Five questions. With two "no" answers, rewrite.

1. **Is it the right length?** Spoken, 5 to 12 words. On screen, up to 8.
2. **Is it concrete?** An object, a number, a place, a time or a trade.
3. **Is something at stake?** What is lost or gained, without promising results.
4. **Does the important part go in the first three words?**
5. **Does it speak to someone?** As "tú" or "usted" (informal or formal "you"), or to their trade.

Discard outright the hook that greets or introduces itself, asks people not to scroll past
("wait", "don't go"), opens with the brand, carries a hashtag or an emoji, can be answered
with a "no" and is over, or promises a result.

This review is for catching weak hooks, not for picking the winner. The
source of these questions tested it: its score was better at discarding bad hooks
than at guessing the best one. The winner is decided by the case's retention.

### The body of the reel

| Beat | Seconds | What happens |
|---|---|---|
| **Hook** | 0 to 3 | The above |
| **What's at stake** | 3 to 7 | Why it matters now and to whom. It opens with the amplifier: one sentence (below) |
| **The beats** | 2 to 4 each | One idea per beat, and the frame changes in each one |
| **The answer** | Before the halfway point | What the hook promised is already visible. It isn't saved for the end |
| **The payoff** | The last 3 | What the viewer takes away, and a single ask (section 6) |

Working rules:

- **Each hook has its own bridge.** Seconds 3 to 7 carry on with what the hook opened.
  Another hook on the same body only works if it opens the same premise; if it opens a
  different one, the bridge is rewritten too. If not, people leave right after the hook,
  and the numbers blame the hook when what failed was the joint: the drop shows in who
  stays to the halfway point, not in the three seconds.
- **The amplifier** is the first sentence after the hook, and only one. The hook stops
  the scroll and opens a question; the amplifier makes the answer worth waiting for. It
  raises what the question means to the viewer: what it costs them, how often it happens
  to them, or what they had taken for granted. It doesn't answer, doesn't introduce
  anyone and doesn't repeat the hook in other words. In a piece without a voice it can be
  one line on screen or one image. Test: cover it. If nothing is lost, it wasn't one.
- Three beats in a row of pure idea lose people. One of them shows the
  product, the scene or the number.
- The last line repeats a word from the hook. The end calls back to the beginning and the
  reel gets watched again.
- The voice runs at about 165 words per minute: a 30-second reel is about 80.
- Pauses are marked in the script (`/` short, `//` long), and the voice is recorded,
  cleaned up and reviewed with `../art/voz.md`.
- A reel that explains runs 15 to 45 seconds. An AI one with a story, 12 to 22
  (section 9).
- Subtitles go inside the video, always: many people watch without sound.
- In a reel that explains, the promise stays written at the top for the whole video
  (`../art/movimiento.md`, section 5, "What holds attention").

### The body by its goal

The table above is the frame. What goes inside depends on what the piece is for, and that
is decided before writing: a piece that tries to teach and move at the same time usually
does neither.

| Goal | When | The order |
|---|---|---|
| **Teach** (how something is done) | The viewer wants to be able to do it | Name the thing · what most people do · why it falls short · the way that works, step by step |
| **Tell** (how someone went through it) | The viewer has to feel seen before they trust | Before · the moment they realize · what they do · how it ends, tied back to the before |
| **Feel** (what it is like) | A brand piece, with little or no text | The same four steps as Tell, each one carried by a sensation (light, water, cloth, noise, silence), not by an explanation. The product appears as what changes the feeling |

- In **Tell**, the ending says what changed for the person. A figure or a result only if
  it is in `caso/`; otherwise the ending is a scene, never a promise.
- "What most people do" is said about the habit, not about the viewer.
- **Two optional parts,** only in pieces of more than about 25 seconds: a second hook
  right after the first thing of value, which opens the next question; and a question left
  open early and closed at the end. If it isn't closed, it's a trick, and it isn't used.
- **The ask is the next step of what was just seen.** It names who it is for, says what
  they get and follows from the last beat. The action is the one in `caso/EMBUDO.md`.
- The goal is noted in the script, next to the stage. Pieces are compared within the same
  goal.

### The HRST pass

The last read of the whole script before producing: four questions, one for each letter
of a storytelling formula (hook, relatable, show, takeaway). Most of what they ask is
already ruled above. The pass checks that the script really does it, and adds what
isn't asked anywhere else.

| Letter | The question | Already ruled in | What it adds |
|---|---|---|---|
| **H · Hook** | In the first three seconds, is it bold, surprising or impossible to ignore for someone from the segment? | "The three-second hook" and "The hook review" | Nothing: it's ruled there |
| **R · Relatable** | Does the viewer see themselves in it: a struggle, a wish or something from their day? | The three inputs (section 1), "who it applies to" (section 4), the affinity pillar (section 5) | The wish, besides the pain: what the customer wants to have or to stop worrying about, in their words. It's said as their wish, never as a promised result |
| **S · Show** | Is it seen, or only told? | "The body of the reel": no three beats of pure idea in a row | A small detail from the customer's real day (an object, a place, a time, an exact figure) and one moment of an emotion customers named: the worry, the relief, the embarrassment of asking. It comes from what customers said; without their words, it's marked as assumed, like the pain |
| **T · Takeaway** | What can the viewer use today, even if they never download, buy or write? | "The payoff" in "The body of the reel", and section 6 | The payoff isn't the slogan or the logo alone: it's a rule, a calculation, a step or a question they can apply today with what they have. The ask goes after it, never instead of it |

- With a "no" in R, S or T, fix it before producing. With two, go back to the three
  inputs.
- The four answers go in the script, one line each, next to the levers. That way the
  shift can see whether the pieces that win had them.
- The emotion doesn't turn into drama: the customer isn't shown poorer, sadder or more
  desperate than what they said. How far it goes is set by `caso/REGLAS.md` and
  `caso/ESTILOS.md`.
- In a carousel: R on the second slide, S in the middle ones, T on the second to last.
  In a LinkedIn post: H in the first two lines and T in the closing (`/linkedin`).

## 4. The four levers

Before calling a script finished, check it against these four. They come from comparing
two videos from the same account, posted on the same day, with opposite results.

| Lever | Weak | Strong |
|---|---|---|
| **The topic** | A tip or a model, with no tension | Something in dispute: a contrarian take, a belief that is debated, a story with something at stake |
| **Who it applies to** | Only part of the segment | Almost the whole segment, or anyone who has lived the situation |
| **The first seconds** | Another person asks, a logo, an introduction, the series name, a static image | What people recognize comes in right away and is already moving: the product in use, the hand, the face they already know, the line that lands ("The three-second hook", above) |
| **Timeliness** | A tip that works the same on any day | Something from right now: the season, the month-end close, a date, something that just changed and can be verified |

Working rules:

- With two weak levers, rewrite before producing.
- "Who it applies to" is widened without leaving `caso/ICP.md`: go up one step (from
  a trade to "anyone who sells every day"); don't talk to everyone.
- Timeliness is a real fact with its source. The piece doesn't dress up as a newscast or
  imitate a media outlet: the brand signs it and it shows the product.
- Each lever is noted in the script (weak or strong). That way the shift can later
  look at which one repeats in the pieces that win.

## 5. The four pillars

A batch can't be all of one type. Among a week's pieces, at least three must
appear:

| Pillar | The person thinks |
|---|---|
| **Affinity** | "This is for someone like me" |
| **Credibility** | "I saw it work" |
| **Status** | "People or places I respect use it, or it comes from someone serious" |
| **Power** | "With this I can do something I couldn't do before" |

The names come from the source; the definitions are the factory's. No pillar
allows saying something that `caso/REGLAS.md` forbids: status isn't made up and
power isn't a promise of results.

**How much the viewer already knows.** Next to the pillar, each script notes one of four:
they don't see the problem yet, they know the problem, they know there are ways to solve
it, or they know the product. The hook and the ask follow it: whoever doesn't see the
problem gets it as a scene and a light ask (save it, send it); whoever knows the product
gets the proof and the action in `caso/EMBUDO.md`. The evidence goes by kind too: a
customer's complaint backs the pain; only a figure that is in `caso/` backs a number.

### The stage: TOFU, MOFU, BOFU

How much the viewer already knows says who the piece speaks to. The stage says what the
piece is for, and with that, what it asks for and how it is judged. The names come from
marketing: top, middle and bottom of the funnel. It isn't `caso/EMBUDO.md`: that file is
the path after the piece (the chat, the download, the payment); the stage is where the
piece meets the viewer, before that path.

| Stage | What it's for | What they already know | What fits, with no one's data | The ask | What judges it |
|---|---|---|---|---|---|
| **TOFU** (top) | That someone who doesn't know the brand stops, stays and passes it on | They don't see the problem, or they know it | The contrarian idea, the trade's own meme, the bad advice corrected, a quick tip, a story with something at stake, the date | Light: send it to someone (section 6), follow the series, or nothing. Never buying or downloading as the main ask | Past 3 seconds, sends per reach, non-follower reach, followers per reach |
| **MOFU** (middle) | That someone who already saw something trusts: understands how it works and that it's for them | They know there are ways to solve it | A function step by step, behind the scenes, the answer to a real question, two ways of doing the same thing, the objection answered, a case with permission | Save it, comment the word (section 6), ask a question, visit the profile | Saves, comments with substance, average time, profile visits, the word commented |
| **BOFU** (bottom) | That someone who is ready takes the first step | They know the product | The real product working, "how much does it cost" and "where is it" answered, what the first step is like, a review with written permission, why it was built. The offer is told, not shouted: the problem, the wish, the proof and the step, without "buy now", "don't miss it" or "last spots" | The action in `caso/EMBUDO.md`, just one, with real urgency or none | The action, counted the way `caso/EMBUDO.md` says |

Working rules:

- **Each script notes its stage,** next to how much the viewer already knows. One follows
  from the other: they don't see the problem or they know it, TOFU; they know there are
  ways, MOFU; they know the product, BOFU.
- **Every batch carries the three stages.** How much of each is the case's decision,
  written in `caso/EMBUDO.md` and adjusted with its data. The sources don't agree (some
  start with six pieces in ten at the top, others with six in ten in the middle) and none
  shows data for social posts, so the split is a working hypothesis. To start: a new
  account, with almost nobody following it, leans to TOFU, because there's nobody to warm
  up yet; an account whose followers don't act leans to MOFU; BOFU grows when the MOFU
  pieces already bring questions.
- **TOFU always leaves a door.** A piece at the top that leads nowhere brings views and no
  customers. The door is the series (the next episode), the profile, whose pinned pieces
  explain and sell (`../art/matrices.md`, section 14), or the comment word.
- **Don't sell cold.** A direct ask in a TOFU piece pushes away whoever didn't know the
  brand, and a basic piece bores whoever is ready to buy. In TOFU the caption can still
  carry the action as its last line, quietly: it's there for whoever is already ready,
  not as the piece's ask.
- **Urgency only if it's real:** a date, a limit or a quota that exists (section 3, "The
  hook forms").
- **Each piece is judged by its stage** (`FABRICA.md`, "What counts as a winner"). A TOFU
  piece that brought no action didn't fail: it wasn't asked to.
- **The diagnosis by stage.** Views without follows: TOFU without a door, or the profile.
  Follows without saves or questions: too little MOFU. Questions without action: BOFU is
  missing or the funnel doesn't answer (`caso/EMBUDO.md`, `/feedback`).

**When the case is a person.** Someone who runs their own brand (a creator, a
consultant, a professional, a founder) is a case like any other: `caso/OFERTA.md` holds
what they offer (a service, a course, their availability for work), `caso/ICP.md` whom
they want to reach, and `caso/EMBUDO.md` the first step (a message, a call, a form). The
stages hold. TOFU is their opinion with an argument, a story from their trade, a
contrarian take. MOFU is how they work: a process step by step, a case with permission,
what they learned. BOFU is the offer said plainly: what it is, who it's for and how to
start. The proof is their work, never an income figure or a result that isn't in `caso/`.
On LinkedIn, `/linkedin` applies this with its shelves.

## 6. How to speak

- From lived experience: "this is how we did it", "this happened to us", "this is what we saw". Not "you have to"
  or "you must". Lived experience can't be refuted; an order can.
- Show the what and the why: the way of thinking about the problem. The full
  step-by-step doesn't fit in a piece and isn't what people share.
- Objections are answered before they come up. Each objection that `/feedback`
  finds repeated is a piece.
- The brand doesn't open the piece. The problem or the scene opens it; the brand signs.
- The video closes with a line that pays off what it told (the corrected advice, what
  is now known), with the brand or its slogan when it fits, and the logo. It doesn't close
  with an order: the ask goes inside the story (the voice says it as part of the
  explanation, or the product shows it) and in the caption. The account's username
  doesn't go in (`../art/movimiento.md`, section 6).
- **The ask.** One main ask, sized to the piece's stage (section 5, "The stage"): the
  action in `caso/EMBUDO.md`, or commenting a
  word to receive something, if the owner approved it. The word is a single one, easy to
  type, and it is the same in the voice, on screen and in the caption. Whoever
  comments it receives what was promised in the first message, with no conditions; the owner
  sends it, with the text in `caso/RESPUESTAS.md`. What is sent solves one
  concrete problem, can be used on the phone in under ten minutes, comes in a single
  format (a list, a template, a short video) and is a piece of what the product also
  solves. If it's only there to get the comment, the word isn't asked for.
- **The send ask** can go with the main one, because it asks for nothing in return. It says
  to whom: "Send this to someone who still does it by hand", not "share this". Sends are
  the signal that does the most to carry a piece to people who don't follow the account (`FABRICA.md`, "What
  counts as a winner").

## 7. Formats without video

Not everything is video. These are built in code and are a cheap way to test a message:

| Format | What it is like |
|---|---|
| **Card for the segment** | A line that names who it speaks to ("For anyone who…") and, below it, "this is for you". The second slide says what |
| **Fact and consequence** | A real fact with its source, and on the next line what changes for the customer |
| **Contrarian idea** | A line that contradicts a common tip in the niche. The following slides back it up with something seen in the product |
| **Backwards advice** | Numbered series: one slide with deliberately bad advice, said by a character or a seasonal object, and the next one with what you actually do. The caption repeats the bad advice, gives the good one, the why and three steps |
| **Screenshot quote** | A short line from the founder shaped like a text post, and a word to comment |
| **Three levels** | The same thing done badly, well and very well, one per slide or per beat, with what changes between them. The last level is the case's way, shown in the product. The bad one is never a real person's or a competitor's work |
| **The list that fills** | A checklist on screen that fills item by item as each one is said. The cover says how many, and the list delivers exactly that. It gets saved because it's a list |
| **Our own meme** | A customer situation that is funny because they know it: two panels or an image with one line on top. The second slide shows what is seen in the product |

### The mix: backwards advice in action

If the series has a character, the backwards advice is made as a video with the character
acting out the bad advice, watching it go wrong and then doing the right thing with the
real product: hook, consequence, turn, the task and closing
(`../art/movimiento.md`, section 5). The bad advice is the hook and goes in the first
frame. The carousel of the same episode goes out the same day.

### The mix: backwards advice in a single shot

Without a character, or without permission to generate video, what's left is the form of a
single-shot ad. Careful: a card that sits still for more than three seconds loses people;
the background or the shot has to change before that. It goes like this: a fixed line at
the top with the episode number; a hand holds a handwritten card with the bad advice; behind it, the background changes from business to business every
two seconds; the hand flips the card and the product appears doing the right thing, with
a line that contradicts the advice; closing with the logo. The carousel of the same
episode goes out the same day. It brings together three things that work separately: the
contrarian idea, the laugh of the meme and a shot that is understood without sound.

A meme is made with our own images: photos taken for the brand, the brand's
character or AI-generated images marked as such. Never a frame from a
film, a series or a cartoon, a photo of a celebrity or a well-known meme template.
It laughs at the situation, not at a person. It is read in one second.

If the owner picks a format as their own bet, it is kept up for a month before
judging it and it is measured by shares, saves and conversations, not by views.

The backwards advice mocks the advice, never the customer. What was measured for each
format on other accounts is in `caso/MERCADO.md`; several of these get little
engagement even on big accounts. They are tested like any other variable.

### The carousel machine

A carousel is built in five passes. Each one leaves something behind, and none is skipped.

1. **The hooks.** Fifteen for the cover, from six families: the four types in
   section 3, curiosity and what it brings ("Here are five ideas"). What it brings is what
   is in the carousel, never a result for the business. They are run through "The
   hook review" and the best five stay, in order.
2. **The structure, slide by slide:** title, text and what is seen. The cover
   hooks, the middle ones hold and the last one closes with an action. No filler and
   no empty slides.
   - The shape follows what it carries. A list delivers exactly the number the cover
     promises, with no filler to reach it. A walkthrough of the product puts a slide
     with "N steps" before the steps, so people know how long it is and finish it. An
     opinion has a slide that says what it isn't attacking, so the debate stays on the
     idea. Several techniques go one per slide, and each one can be saved or sent on its
     own.
   - Cover: up to six words and a line with what it brings.
   - The second says what's at stake and works as a second cover. According to
     third-party guides, Instagram can show the carousel again from there to people who
     didn't swipe.
   - One idea per slide: a title of 3 to 7 words and a body of up to 25.
   - Before the summary, one slide can turn it: what the reader didn't expect (a
     belief reversed, the catch, the exception). It keeps them swiping to the end.
   - The second to last sums up. It is the one that gets saved or sent.
   - The last one asks for a single thing (section 6).
   - 6 to 10 slides.
3. **The cover, in three art versions:** the background, the text, where it goes, the contrast
   and what it feels like at first sight. It shouldn't look like what most of the niche does
   (`caso/BANCO.csv`). It is picked with `/art`, and the mechanic that makes people swipe comes
   from `../art/matrices.md`, section 13.
4. **The text, word by word.** Short sentences and common words: a fifteen-year-old
   should understand it. No corporate phrases or clichés. It goes through
   `../caption/humano.md`.
5. **The spread.** If the carousel wins, it becomes three pieces with the same idea: a
   reel, a text-only carousel and a story in sequence. The form changes, not the
   idea, and each one opens with a different hook form.

A slide can be a short video. The rest of the carousel stays the same.

### The story in sequence

**What a story can do.** Instagram shows stories to the people who follow the account
(its own ranking explainer). A story doesn't bring strangers: reels and Explore do. It
keeps the ones who already came, sends them to the new post and opens conversations.
So a story is judged against the followers, never against a reel's views, and an
account with few followers gets few story views however good the story is. Before
planning stories, check that the reels are bringing people in. Facebook and TikTok
also have stories: check how each one shows them before assuming the same.

- 3 to 7 frames. The first one is already moving or shows a hand.
- **The first frame is the hook.** Most people leave there: in a 2025 benchmark of
  brand accounts, about one in four left on the first story, and fewer on each frame
  after it. It follows "The three-second hook": one idea, read at a glance, and a
  reason to tap to the next frame.
- The ask, in the fourth, with a single sticker: a poll or a question box.
  It opens a conversation; it doesn't send people elsewhere. If the case's action is a
  link (`caso/EMBUDO.md`), the link goes alone on the last frame, after the
  conversation.
- In the same benchmark, people tapped past still frames faster than past video, and
  video frames reached a little more. Video for the first frame, stills for what is
  read.
- What is read stays inside the stories' safe zone.
- Whoever answers talks with the owner (`caso/RESPUESTAS.md`). The factory doesn't write to
  anyone.

**The story types.** Each sequence is one type. The type says what it is for and which
sticker it carries:

| Type | What it is for | Frames | Sticker |
|---|---|---|---|
| **The new post** | Sends followers to the day's post in its first hour, when the network judges it | 2 or 3: the problem the post solves, then the post shared with part of the cover hidden, so they tap through | None, or a poll on the problem |
| **The poll on a pain** | Finds out who has the problem, with one tap | 3 or 4: the situation, the question, and the next day the result | A poll with two answers in the customer's words |
| **The question box** | Collects questions in the customer's words. One that repeats is a piece (`caso/IDEAS.md`, `fuente` set to `cliente`) | 2: the context and the box | Question box |
| **The answer** | Answers a question that came in (box, comment or chat), without the name, with the product on screen | 3 to 5: the question as it came in, the answer, the screen | None, or the link on the last frame |
| **The quiz** | Tests a belief that a series fights. The wrong answer most people pick is a hook for a post | 2: the question and the result | Quiz |
| **The slider** | Measures how much something hurts, with a swipe | 1 or 2 | Emoji slider |
| **Behind the scenes** | Shows who is behind the product and what gets built this week | 3 to 5, with the owner's hands or voice | Question box |
| **The countdown** | Announces the next episode of a series or a launch. Whoever taps "remind me" gets a notice when it ends | 1 | Countdown |
| **Add yours** | The only sticker whose prompt travels: when someone answers with a story of their own, their followers see the prompt | 1: the prompt and the case's own answer | Add yours |

**The highlights.** What answers a buyer's question stays on the profile as a
highlight, named with that question (`../art/matrices.md`, the profile review). A
sequence that wins goes into its highlight.

**What is measured** (one row per sequence in `caso/METRICAS.csv`, with `maquina` set
to `historia`): the views of the first frame against the followers, how many leave on
the first frame, how many get to the last one, the replies and sticker answers, and
the profile visits and link taps. A sequence wins by the conversations it opens, not by
its views.

**How many.** Small accounts post few. In that benchmark, accounts with 1,000 to 5,000
followers posted about 12 stories a month. The accounts that posted longer sequences
reached more people, but they were also the bigger accounts, so that isn't a rule. The
case sets its rhythm in its plan.

## 8. Test, measure, triple

- Each piece changes a single thing against the one it is compared with.
- When something wins (the order is in "What counts as a winner" in `FABRICA.md`), the next
  batch brings three variations of it: another hook, another trade, another format.
- Consistency alone isn't enough. Repeat what worked, not what was planned.
- Each piece is a repetition: frequency is what lets you learn. A format isn't
  judged on a single piece.
- **The spread across machines.** What wins in one machine is tested in the others: the
  reel becomes a carousel and a story, and the carousel becomes a reel. The idea stays;
  the form and the hook form change.
- What wins goes into `caso/BANCO.csv` with `fuente` (source) set to `propio`.
- **How many pieces before judging,** and how far small numbers can be trusted:
  `../media-factory/medicion.md`, sections 3 and 4 (medians, the sign test, five or more
  pieces).

## 9. Equipping an AI video

A video with generated clips costs credits and time. So it goes out equipped with everything
that gives it the best chance to perform and with what is needed to learn from it.
The technique (AI or code) doesn't decide on its own. In the message, the hook and what
the piece solves decide; in the art, that it looks like the brand and not cheap.

**Before generating:**

1. **What already worked in the niche.** Read `caso/MERCADO.md`: which pieces from
   competitors or neighbors went above their usual and with what hook. The script
   says which one it takes (the form, not the content) and why.
2. **Three hooks of at least two types** (section 3). The first clip is generated for the
   chosen one. The second variant changes only the text and the first frame, so it comes out
   almost free, as long as the new hook opens the same premise the body carries on with
   ("The body of the reel").
3. **The full backbone** (section 2). The AI provides the scene and the problem; the
   authority is the real product.
4. **The four levers** (section 4), with "the first seconds" strong.
5. **A different pillar** from that of the neighboring piece in the queue (section 5).
6. **The hypothesis, written before posting:** what is expected and what data confirms or
   kills it. For example: "the pain hook holds more people than the number hook", and what
   percentage getting past the three seconds would show it.

**What comes out of the same clips:**

- The main cut, 12 to 22 seconds.
- The hook variant, for trial reels or for the next batch
  (`FABRICA.md`, "Trial reels").
- A short cut, 6 to 9 seconds (hook, product and closing), ad-ready
  if the piece wins (`FABRICA.md`, "Ad-ready from the script").
- The cover, the caption and the hashtags for each network (`/caption`).

**What is read afterwards**, and logged in `caso/METRICAS.csv`:

| Data | What it says |
|---|---|
| Percentage that gets past 3 seconds | Whether the hook worked |
| Retention at the turn, the second the product appears | Whether the product loses people or holds them |
| Average watch time | Whether the story holds up |
| Shares and saves | Whether it spread |
| Comments that ask about the product ("which app?", "how do I download it?") | Intent |
| Comments about the AI, counted separately | Whether the technique gets in the way |
| The action, with the network's tracking tag | Whether it brought customers |

**Which of the three forms.** The series sets it, with its register and its figure
(`caso/ESTILOS.md`), not the machine. AI is the technique; the series stays the same
with AI or without it, and its figure isn't lent to another series unless the owner
decides it (`FABRICA.md`, "The series rules; the machine doesn't mix"). In cost, the animated world is the cheapest: a few
images and the motion in code. The character in action and the cinematic scene cost
clips and are saved for the episodes that are worth it (`../art/movimiento.md`, section
5).

**The contrast with the formats without AI.** AI videos bring people in: the hook, the
laugh, the cinema. The ones made in code with the real product make people believe. In
a week both go out, in the proportion the case set (`caso/ESTILOS.md`;
`FABRICA.md`, "How much AI goes into the profile"). Every AI video ends on the
real product, so the reach isn't left without proof. When comparing, the AI ones are
looked at first by retention and shares, and the code ones by the action; the winner
is decided the same way for all of them (`FABRICA.md`, "What counts as a winner").

## 10. Modeling a reference

When the owner brings a single piece or a whole profile and says "I want something like
this, but ours". The reference gives the form; the case gives everything else: the
brand, the product or service, the message and the customer's language.

1. **Break it down,** in both layers, in the browser and only looking.
   - The message: the hook with its type and form (section 3), the beats or slides one
     by one, where the promise pays off, what holds attention (the promise fixed on
     screen, the change of frame, the open loop), the ask and its stage (section 5) and
     the four HRST answers.
   - The art: with the sheet in `../art/matrices.md`, section 9.
   - Its numbers, if they can be seen, against its account's usual (`/study`, "Measure
     the usual"). Without that median it's a reference for its form, not proof that
     the form works.
   - If it's a profile: the series it repeats, the grid's rhythm, the bio, the pinned
     pieces (`../art/matrices.md`, section 14) and its three pieces with the highest
     multiple.
2. **Separate the form from what's theirs.** The form is taken: the order of the beats,
   the hook form, the length, the number of slides, the mechanic that makes people swipe,
   the kind of ask. What's theirs is never taken: their words, images, audio,
   characters, face, palette and type, their data and results, their topic said their
   way.
3. **Fill it with the case,** beat by beat: the problem and the words from `caso/ICP.md`
   and the conversations, what can be said from `caso/OFERTA.md`, the limits from
   `caso/REGLAS.md`, the look from `caso/MARCA.md` and the series' style in
   `caso/ESTILOS.md`, the step from `caso/EMBUDO.md`. A beat the case has no material for
   is dropped or marked, never invented. A form that only works with something the case
   can't say (an income figure, a result, urgency that doesn't exist) isn't modeled.
4. **The distance test,** side by side with the reference, before producing. Would
   someone who saw both think one copies the other? Is any sentence, image, sound or
   character recognizable? Change it until the answer is no. The script notes what was
   taken and what changed, for example: "taken: cover with a challenge, numbered list,
   one slide that turns it, the follow ask; changed: everything else".
5. **Produce it** through its machine (`SKILL.md`, step 8), with the full script: three
   hooks, the levers, the HRST pass and the stage. The reference is named as the peak the
   script takes (section 1, second input), and if the form wins in the case it goes into
   `caso/BANCO.csv` like any row.

The same works for a person's brand (section 5, "When the case is a person"): the
reference is another professional's profile, and what is filled in is their own work,
their offer and their way of speaking.

## Where this comes from

- The public class "Cómo armar tu proceso de ventas con IA" (How to build your sales
  process with AI) (30X, December 2026): the three inputs, the backbone, the four levers,
  draft and reaction, and test, measure and triple.
- The public panel "Lo que nadie te dice de crecer en redes" (What nobody tells you about
  growing on social media) (30X, November 2026): the four pillars, speaking from lived
  experience, the what before the how, and objections as content.

- The competitors and neighbors of each case, in `caso/MERCADO.md` and
  `caso/BANCO.csv`: what separates their peaks from the rest. `/study` and `/spy` study them.
- The hook forms, their review, the body of the reel, the send ask, and the
  structure of the carousel and of the story: from instagram-agent-skill (MIT license),
  put in our own words and adjusted to the factory's rules. Its numbers are
  working rules.
- The carousel machine in five passes: from a public carousel by a creator who
  explains how they build theirs with AI (December 2026). The order was taken, not the
  text.
- That the form doesn't decide on its own: from measuring 144 reels of an AI and marketing
  account (December 2026).
- What carries weight on Instagram: what its head said at the start of 2025, according to the
  trade press.
- How the made-up gets back in, the three parts of a hook, what makes three hooks
  different, each hook's bridge, how much the viewer already knows, the shape of a
  carousel and what is sent for the word: from marketingskills (Corey Haines, MIT
  license), its copywriting, ad-creative, social and lead-magnets skills, read in
  December 2026 and put in our own words.
- What a story can do, its types and what it measures: "Instagram Ranking Explained"
  (Instagram, May 2023) says who sees stories, and that reels and Explore show mostly
  accounts people don't follow. The 2025 Instagram Stories benchmark by Socialinsider
  (brand accounts of 1,000 to 1 million followers, January to May 2025) gives the exits
  by frame, stills against video and how many small accounts post. It is a vendor's
  data: a reference, not a target. The types come from the stickers Instagram offers,
  put in our own words.
- The HRST pass: a storytelling formula (hook, relatable, show, takeaway) seen on
  Instagram in December 2026, author not identified. Put in our own words and tied to the
  rules it already had here.
- The stage (TOFU, MOFU, BOFU): marketing guides read in December 2026 (Semrush, Buffer,
  Socialync, Write With AI and Giraffe Social). They agree on what each stage is for, what
  it asks for and what measures it; they disagree on the split, which none of them backs
  with data for social posts. One of them, written for LinkedIn, rejects any fixed split.
- Modeling a reference (section 10), the slide that turns a carousel and the offer told
  without shouting: from a public Instagram carousel (December 2026) that presents four
  prompts for a chatbot (model a piece that worked, script a reel, build a carousel, sell
  without selling). The order was taken, not the text. Here they don't need a prompt:
  the skills already read the case.

- The hook forms F21 and F22, the three levels and the list that fills: from public
  carousels and a reel that a case's owner shared in December 2026 (hook templates,
  psychology principles for static ads with a bad, good and excellent level, and a
  checklist reel). The form was taken, not the text, and the time challenge was adapted
  so it never promises a result. The evidence on hooks is in
  `../media-factory/enganche.md`.

What 30X says are claims from someone who sells training. They carry weight because they
showed the proof (the two videos from the same day) and because the niche's peaks point
the same way: in the message, what decides is the hook and the topic. Even so, they are
working hypotheses and are checked against the case's data.
- The amplifier, the body by its goal, the two optional parts and the ask as a next step:
  from a public reel by a creator who teaches short-form scripts (December 2026), put in
  our own words. They sell coaching, so their claim that the amplifier carries people past
  the first ten seconds is a hypothesis: the retention graph of the case's own pieces
  decides. "Feel" is ours.
