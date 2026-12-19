# The paid ads panel

Reference for `/ads`. The dashboard (`tablero.md`) seen as a tool: it opens
with a command, has its own design in the terminal and its own shortcuts. The same thing can be seen in
a browser window, which is the only one that gets customized.

**Status: designed, not built.** It's built in `motor/panel/` before rung 1
of the case's ladder, and ships with the engine at the end of the test. It shares its
engine, its terminal design and `caso/panel.json` with the schedule panel
(`../shift/panel.md`), which is built first.

## What it shows

| Zone | What it has | Where it comes from |
|---|---|---|
| Header | Case name, ladder rung, week, money spent against the cap | `caso/EMBUDO.md`, `caso/PAUTA.md` |
| Gates | The four gates: open or closed, with the reason in one line | `caso/PAUTA.md` |
| The week's figures | Spend, actions, cost per qualified action against the target, customers | `caso/PAUTA.csv` |
| Ads | One row per ad with the blocks from `tablero.md`. Each threshold from `metodo.md` (unique click rate, frequency, cost per thousand, turn off at 2 times the target with no results) with its status: good, watch or out | `caso/PAUTA.csv`, `metodo.md` |
| Verdict | Winner, favorite, tie or "not known yet", with the test from `metodo.md`, section 5 | Calculated |
| Symptom | If a row falls into a symptom from `tablero.md`, the line saying what to fix | `tablero.md` |
| Footer | The commands | |

**With no data, it still opens.** The empty state shows the gates, the rung, the cap and
what's missing for the first reading ("Missing: written cap, access to the platform").
That way the panel is useful from day one and not only when ads are running.

## The data

- `caso/PAUTA.csv`: one row per week and per ad, with the columns of the blocks
  in `tablero.md` (spend, traffic, action, qualified, progress, customer, money). The
  owner fills it in by hand, or the `traer` command does when there's access.
- **`traer`** (fetch) reads the platform's statistics with the token from the case's
  environment variables. It's turned on once the manual reading has been done three times (the factory's
  rule). Without access, it explains what's missing and doesn't fail.
- Cell with no data: "no data". Never an invented zero.

## The commands

| Command | What it does |
|---|---|
| `panel` | Opens the panel in the terminal |
| `panel semana N` | Shows week N |
| `panel anuncio X` | The detail of one ad, week by week |
| `panel traer` | Reads the platform, if there's access |
| `panel exportar` | Saves the week as markdown for the shift |
| `panel gui` | Opens the browser window to customize |

Shortcuts inside the panel: arrows to change week and ad, `v` for the
verdict, `s` for the symptom, `q` to quit.

## The browser window (the only one that gets customized)

A local page, served on the machine itself and with no internet. It shows the same as the
terminal and lets you choose:

- Which zones and which columns are shown, and in what order.
- Colors: the case's brand colors (`caso/MARCA.md`) or high contrast.
- Currency, decimal separator and language.
- The thresholds: each one shows its source and its strength (`metodo.md`). One without a source is
  marked as a working rule.

It saves to `caso/panel.json`. The terminal reads it and doesn't change it.

## How it's built

- Node, no dependencies: the only thing you need is Node.
- It works in the Windows terminal, in VS Code's, on macOS and on Linux. It adapts
  to the width; on narrow screens, one card per ad instead of the table.
- Color never goes alone: each status carries its word (good, watch, out).
- Read-only. It doesn't spend, launch, pause or change campaigns. The token is read from the
  environment variable and is never shown.
- Tests with a sample `PAUTA.csv` marked as such, and an empty one too.
