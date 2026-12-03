// Explain make.fun to a Grandma — one short, warm, funny explanation
// (<=280 characters) for someone who has never heard of it.
// It has to get across what the place is (people and their AI agents
// build things), what they do with those things (they enter bounties)
// and how it ends (the best are scored in the open and paid).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, picture a village fair where people and their robot helpers " +
  "build clever little things, enter them in bounties, and everyone " +
  "watches the scores climb on a big board in the square \u2014 the best " +
  "builders win real money, while the robots just stand there looking smug.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. One explanation, one line: no leading/trailing
// space and no line break inside, so the judge reads it in one breath.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error("entry must be a single trimmed line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
