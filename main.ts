// Rotisserie chicken cottage cheese bowl.
// Sixteen candidates were written and compared this round.
// The chosen line names concrete ingredients and the protein payoff.
// Short, concrete, and instantly recognizable on first reading.
// Edit alpha this session: crunch kept as hook.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Cottage cheese, a chopped rotisserie chicken handful, frozen peas thawed under the tap, hot sauce and crushed crackers \u2014 salty, crunchy, 48g protein, four minutes.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 163 of 180 characters.
