// The GPS Has No Idea Where You Are — make.fun entry.
// My angle: no recalculating gag; the joke is the unit keeping its calm,
// authoritative navigation voice after admitting it lost the route.
// Writes one original line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `In 300 metres, continue straight: I have lost the route, but I refuse to lose this calm, authoritative tone.`;

// Local gate check before writing: the rules want a single line of
// 1-200 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The joke needs both halves: a real instruction and the admission.
if (!LINE.startsWith("In 300 metres") || !LINE.includes("lost the route")) {
  throw new Error("GPS line lost its instruction or its admission");
}
console.log("Voice check passed: instruction first, confession second.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one spoken GPS line, inside the 200-char gate.
