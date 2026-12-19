# The schedule panel

Reference for `/shift` (steps 1 and 9). The queue (`caso/COLA.csv`) seen as a tool: what
is scheduled, on which network and for which day, what isn't, and what needs a look. It
opens with a command in the terminal, with its own design and shortcuts, and the same
thing can be seen in a browser window, which is the only place that gets customized.

**Status: designed, not built.** It's built in `motor/panel/` together with the paid ads
panel (`../ads/panel.md`): one engine, two views. The schedule view goes first, because
it's useful from the first scheduled piece; the ads view is added before the first paid
test.

## What it answers

1. **This week, day by day and network by network:** what goes out, at what time, and in
   what state.
2. **What isn't scheduled yet,** and how close its date is.
3. **What needs a look:** a piece whose date passed and nobody confirmed it went out, the
   same piece scheduled twice on the same network, a day with no piece on a network the
   case's rhythm asks for, a time outside the case's rule.
4. **One piece across networks:** where it's scheduled, where it went out, where it's
   missing.

## The data, and the one change it needs

The panel reads `caso/COLA.csv` and nothing else. Today the queue says where a piece
stands in free text (the `estado` column), mixed with notes on files and sound. A panel
that guesses from prose breaks: the same word appears in a note about another network,
or in a "rescheduled" that undoes an earlier "scheduled".

So the queue gains three columns, written by `/shift` (step 9) and by whoever schedules:

| Column | Values | What it says |
|---|---|---|
| `situacion` | `idea`, `lista` (ready), `programada` (scheduled), `publicada` (posted), `retirada` (withdrawn) | Where the row stands. One value, no prose |
| `donde` | The tool it was scheduled in (the network's own planner, a scheduler, by hand) | Where to go to change it |
| `enlace` | The post's link, once it's out | The proof that it went out, and the key for measuring it |

`estado` stays, for notes. When the columns arrive, a one-time script proposes a
`situacion` for each existing row by reading its `estado`, and the owner confirms the
proposal row by row before it's written. Nothing is changed without that confirmation.

**Derived states,** calculated and never written:

- **Out, unconfirmed:** `programada` and its date and time have passed, with no `enlace`.
  It probably went out; until the link is there, it isn't counted as posted, and Measure
  (`SKILL.md`, step 1) asks for it.
- **Late:** `idea` or `lista` with its date within the next 48 hours (adjustable).
- **Duplicate:** the same piece with `programada` or `publicada` twice on the same
  network. Only one publication per piece and network; the panel points it out and never
  deletes anything. Deleting a scheduled post is the owner's call, on the network itself.

## What it shows

```
 SCHEDULE · week 52 · 21–27 Dec                         [case name]
 ─────────────────────────────────────────────────────────────────────
           instagram            facebook             tiktok
 Mon 21    ● Series A #3 12:00  ● Series A #3 12:00  ○ Series A #3  ready
 Tue 22    ● Poster 4    12:00  ● Poster 4    12:00  ·  (no piece)
 Wed 23    ✓ Series B #2 posted ✓ Series B #2 posted ! Series B #2  out, unconfirmed
 Thu 24    ○ Series C #1 ready  ○ Series C #1 ready  ○ Series C #1  ready
 ...
 ─────────────────────────────────────────────────────────────────────
 ✓ posted 2   ● scheduled 5   ○ ready 4   · idea 1   ! needs a look 2
 Needs a look: Wed tiktok out, unconfirmed · Thu all late (date in 30 h)
 [←→] week  [p] piece  [r] needs a look  [g] window  [q] quit
```

- Every state carries its word and its symbol. Color never goes alone.
- The networks are the case's (`caso/EMBUDO.md`), in its order.
- Narrow terminal: one card per day instead of the table.
- **With an empty queue, it still opens:** the networks, the week, and "no pieces in the
  queue yet".

## The commands

| Command | What it does |
|---|---|
| `panel cola` | This week's schedule |
| `panel cola semana N` | Week N |
| `panel cola pieza X` | One piece across its networks, with its dates, states and links |
| `panel cola revisar` | Only what needs a look, by priority |
| `panel cola exportar` | The week as markdown, for `caso/PENDIENTES.md` and the shift |
| `panel gui` | Opens the browser window to customize |
| `panel pauta` | The paid view (`../ads/panel.md`), when it exists |

## The browser window

A local page, served on the machine itself with no internet, showing the same as the
terminal. It's the only place that gets customized:

- Which networks and columns are shown, and in what order; the week as a grid or as a
  list.
- Colors: the case's brand (`caso/MARCA.md`) or high contrast.
- The week's first day, the time zone, the date format and the language.
- The thresholds: how many hours ahead counts as late, and whether a day with no piece
  is flagged (the rhythm comes from the case's plan, not from the panel).

It saves to `caso/panel.json`, under its own key, next to the ads view's. The terminal
reads it and never changes it.

## Later, and only after three times by hand

**`panel cola traer`** (fetch) would confirm what went out by reading each network's
posted media with the case's token from its environment variables, and fill `enlace`
after showing the change. Which networks expose scheduled or posted content through their
API changes with time, and some planners show nothing to outside tools: it's checked when
it's built. It's switched on only once the link has been filled in by hand three times
(the factory's rule), and without access it says what's missing and doesn't fail.

## How it's built

- Node, no dependencies, like the rest of `motor/`. It works in the Windows terminal, in
  VS Code's, on macOS and on Linux.
- **Read-only** on the networks. It doesn't schedule, post, reschedule or delete. On the
  queue it only writes the migration, after the owner confirms it.
- The token is read from the environment variable and never shown.
- Tested with a sample queue marked as such (with a duplicate, an unconfirmed row and a
  late one) and with an empty one.

## The order to build it

1. The three columns in the queue format (`SKILL.md`, step 9) and the migration script
   with its confirmation.
2. The engine in `motor/panel/` and the schedule view in the terminal.
3. The browser window and `caso/panel.json`.
4. The ads view (`../ads/panel.md`) on the same engine, before the first paid test.
5. `traer`, when the three manual times have happened.
