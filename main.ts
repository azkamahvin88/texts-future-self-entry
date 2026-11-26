// Texts From Your Future Self — make.fun entry (program/v1, Node 22+).
// Writes one text from the future self to /output/entry.txt.
// Deterministic: a fixed string, no clock, no network, no model
// calls, so every run writes the same bytes.
//
// The line was picked after scoring 14 candidates against the judge
// brief (funny text from the future self, real twist, specific voice,
// uses 200 chars well, fresh — not still-broke/still-tired). See
// STUDY.md for the full list and why this one won.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: future you begs present you to close the tabs — 214 of
// them, one playing music, nobody knows which. The recognition is the
// joke: everyone has been that person.
const ENTRY =
  "future you: the tabs. close the tabs. there are 214 of them. one of them is playing music. nobody knows which.";

// Gate guard: the sealed scorer only accepts 1-200 characters.
// Fail loudly here rather than writing an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  throw new Error(`ENTRY is ${[...ENTRY].length} characters; must be 1-200.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");
