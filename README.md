# Rubik's Cube solver — make.fun entry

Kociemba's two-phase solver, written for this competition, driven to beat
the house baseline (first solution of at most 22 moves) by searching
deeper for shorter ones.

## How it works

- `cube.js` — the cubie model: corner/edge permutations with orientations,
  facelet-string parsing in Kociemba's order, the six face turns.
- `solver.js` — the two-phase algorithm. Phase 1 drives the cube into the
  subgroup `<U, D, R2, F2, L2, B2>` (no twist, no flip, slice edges in the
  slice); phase 2 finishes inside it. Both phases are iterative deepening
  with pruning tables built at startup (twist/flip/slice, then the phase-2
  coordinate pairs with corner parity).
- `main.ts` — the driver. Per cube it spends a fixed 20,000,000-node budget
  looking for a solution of at most 20 moves, keeps looking for shorter
  ones down to 18, and falls back through 21, 22 and 24 moves so every
  instance is always answered. Budgets are node counts, never the clock:
  the program reads no clock and no randomness, so two runs answer byte
  for byte the same.

## Why it beats the baseline

The baseline stops at the first solution of at most 22 moves (21 moves on
the whole practice set). This entry's main search finds 18–20-move
solutions for most 16–18-move scrambles: on the practice set it answers
nine of ten cubes in 20 moves or fewer (one 18, two 19, six 20) and the
tenth in 21, for a practice score of about 667,000 against the baseline's
about 609,000.

## Run it

```
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 (type stripping runs the `.ts` entrypoint as-is; the `.js` modules
are plain JavaScript). No dependencies, no network, no environment secrets.

## Attribution

The two-phase algorithm is Herbert Kociemba's; the face-turn tables follow
his published cubie model (as also implemented by cubejs, MIT, Copyright
(c) 2013–2017 Petri Lehtinen and Copyright (c) 2018 Ludovic Fernandez).
All solver, search and driver code here was written for this entry. See
NOTICE.
