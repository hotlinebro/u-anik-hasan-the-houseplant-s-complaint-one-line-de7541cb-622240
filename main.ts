// The Houseplant's Complaint, One Line
// Writes the single text message a thirsty houseplant sends its owner
// after a week without water, to /output/entry.txt.
//
// Gate (per RULES.txt): UTF-8 text, 1-140 characters, not only whitespace,
// at most 20 words, a single line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day seven without water. My leaves have gone crispy, my soil's cracked, and I'm rethinking this relationship.";

function gate(text: string): void {
  // Must be a single line.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Must be valid UTF-8 (round-trip through a Buffer catches bad surrogates).
  const bytes = Buffer.from(text, "utf8");
  if (bytes.toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8");
  }
  // 1-140 characters, not only whitespace.
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} outside 1-140 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // At most 20 words.
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length > 20) {
    throw new Error(`entry has ${words.length} words, over the 20-word limit`);
  }
}

gate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify the written file byte-for-byte: what the grader
// reads must be exactly the gated entry, nothing more.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the gated entry");
}
gate(written);
