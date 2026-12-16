---
name: bridge
description: Connects the factory with POURSA in both directions. Prepares and logs what goes from the factory to POURSA (conversations, experiments, the week's measurement) and brings in what POURSA knows (the Bitácora CSV, closed experiments, PMF). Notes the frictions on both sides. Use it when the owner types /bridge, at the end of each /shift, or when they pass on new conversations.
---

# Bridge to POURSA

The full map is in "The bridge to POURSA" in `FABRICA.md`.

## Rules

- POURSA is used through its screens or its CSV. No SQL and no reading its database.
- The factory logs in with the **partner code of the case's company**, never with the
  operator session. If the only open session is the operator's, stop and ask the owner
  for the partner one.
- Before writing in POURSA, check in the header that the company in use is the case's.
- No personal data: a conversation is logged with the type of business and the city
  ("Store · Bello").
- POURSA's code is not touched from here.

## 1. Bring in from POURSA

1. Ask the owner for the CSV of the Bitácora, POURSA's log (Bitácora › Exportar, the
   export button), or download it with the partner session. Save it in
   `caso/conversaciones/`, which isn't versioned.
2. From each new conversation:
   - The literal phrase and the pain go to `caso/ICP.md`, marked as seen in
     conversation.
   - The questions go to `caso/RESPUESTAS.md`.
   - The ideas go to `caso/IDEAS.md`, with source `cliente`.
3. Count the conversations per experiment and per network, and take that to
   `caso/METRICAS.csv` (a conversations column if one exists, or in the note).
4. If the owner closed an experiment or there are PMF answers, ask them for the learning
   or the list of answers and take it to `caso/APRENDIDO.md`.

## 2. Take to POURSA

1. **Conversations** the owner passed on that aren't in the Bitácora: log them with the
   partner session, or leave them ready field by field in `PENDIENTES.md`:
   - Company: business type · city · network (for example, "Store · Bello · IG").
   - Channel: the one in `caso/EMBUDO.md`. How they arrived: according to that channel
     (for example, "They wrote to us").
   - Do they have the pain?: Yes, Partial or No.
   - How they solve it today, the literal phrase and the next step.
   - Experiment: the one from the piece that brought them, if there's an active one.
2. **Experiments:** when opening a batch, draft the contract for each hypothesis (what
   is tested, on which channel, the measure and the cutoff date) so the owner creates
   it. Never more than three active.
3. **The week's measurement:** leave in `PENDIENTES.md` the number the owner must
   enter on Monday in the Tablero (POURSA's dashboard).

## 3. Note frictions

- What POURSA didn't allow or made hard goes to `caso/POURSA_OBSERVACIONES.md`. If it
  was already there, add one to its count.
- When an observation reaches three times, tell the owner: it's a candidate for a change
  in POURSA, and it's decided there with the 5-to-1 rule.
- What the factory was missing goes to `caso/APRENDIDO.md`.

## Deliverable

One line per direction: how many conversations were brought in, how many were logged,
what was left pending for the owner and which frictions were added.
