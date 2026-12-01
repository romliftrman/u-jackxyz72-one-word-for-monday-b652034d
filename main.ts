// One Word for Monday — entry program.
//
// Writes one word to /output/entry.txt, the file the sealed gate scorer
// reads. The gate requires UTF-8 text of 1 to 20 characters, not only
// whitespace, so the word below is a single word with no spaces.
//
// The word: Freshday.
// A fresh, brisk name for the first day of the working week — easy to say,
// easy to remember after hearing it once, and it slides into any sentence
// where Monday would go: "See you Freshday", "Freshday morning",
// "on Freshday".

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Freshday";
const OUTPUT_PATH = "/output/entry.txt";

// Fail loudly instead of writing an entry the gate would refuse: the
// sealed scorer only accepts UTF-8 text of 1 to 20 characters, not only
// whitespace, and the judge only compares a single word with no spaces.
function isValidEntry(word: string): boolean {
  if (word.length < 1 || word.length > 20) return false;
  if (word.trim().length === 0) return false;
  if (/\s/.test(word)) return false;
  return true;
}

if (!isValidEntry(WORD)) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
console.log(`wrote ${WORD.length}-character entry to ${OUTPUT_PATH}`);
