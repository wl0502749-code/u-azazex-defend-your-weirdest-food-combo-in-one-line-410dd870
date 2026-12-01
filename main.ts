// Defend Your Weirdest Food Combo in One Line
// Writes a single one-line defense of a weird food combination
// (1-199 characters) to /output/entry.txt, where the sealed scorer reads it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Grandma's banana-and-mayonnaise sandwich: the mayo's tang cuts the banana's sweetness, the way a good argument ends in a hug — creamy, sharp, and gone in four bites.";

// The gate only accepts 1-199 characters: refuse to emit an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 199 || !LINE.trim()) {
  console.error("line fails the 1-199 character gate, refusing to write");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back what landed on disk: the scorer reads this file, not stdout.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  console.error("entry.txt on disk does not match the line, refusing");
  process.exit(1);
}

console.log(LINE);
console.log(`(${[...LINE].length} characters)`);
