// Rubik's Cube solver entry: Kociemba's two-phase algorithm, driven to beat
// the house baseline by searching deeper for shorter solutions.
//
// The house baseline takes the first solution of at most 22 moves. This
// entry instead spends a fixed, deterministic node budget per cube looking
// for a solution of at most 20 moves, and keeps looking for shorter ones
// (down to 18, where it stops early) until that budget is spent. Cubes
// where no 20-move solution turns up fall back through 21, 22 and 24 moves,
// so every instance is always answered.
//
// All budgets are node counts, never the clock: the program reads no clock
// and no randomness, so two executions answer byte for byte the same.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.js';
import { solve } from './solver.js';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Search nodes per cube. The main search is the whole point of the entry:
// 20M nodes finds a solution of at most 20 moves for the great majority of
// 16-18-move scrambles (about a second a cube here), and usually a shorter
// one on the way. The fallbacks are cheap: the first solution of at most 22
// moves turns up within about a million nodes.
const MAIN_NODES = 20_000_000;
const FALLBACK_NODES = 10_000_000;

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let moves = solve(cube, { maxLength: 20, nodes: MAIN_NODES, stopAt: 18 }).moves;
  if (moves === null) moves = solve(cube, { maxLength: 21, nodes: FALLBACK_NODES, first: true }).moves;
  if (moves === null) moves = solve(cube, { maxLength: 22, nodes: FALLBACK_NODES, first: true }).moves;
  if (moves === null) moves = solve(cube, { maxLength: 24, nodes: 20_000_000, first: true }).moves;
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
