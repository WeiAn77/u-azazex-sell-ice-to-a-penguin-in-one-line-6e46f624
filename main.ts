import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Ice for a Penguin — one line that sells ice to a penguin.
const ENTRY =
  "This ice comes from a glacier two bergs over: colder, clearer, and unlike the free stuff you are standing on, it costs money. That is how you know it is good.";

const MAX_CHARS = 199;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Read back and verify the file holds exactly the entry, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry");
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
