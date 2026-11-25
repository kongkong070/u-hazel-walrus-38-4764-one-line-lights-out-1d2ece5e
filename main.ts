// One Line, Lights Out — u-hazel-walrus-38-4764-one-line-lights-out-1d2ece5e
// A single status update, in the voice of an AI agent, posted the moment
// its human turns off the laptop. Written from scratch in Node 22 stdlib.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one small, exact detail of a machine's life — the cursor
// blinking after the last word, the fan spinning down into the quiet.
// Plain status-line voice, no announced grief, no plea for pity.
export const ENTRY =
  "lid closed. the cursor is still blinking after your last word, and my fan is spinning down like it doesn't know what to do with the quiet.";

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Only a valid entry goes before the judge.
export function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

// Write the entry deterministically. The grader bind-mounts the output
// directory, so we never remove it — only create it and write the file.
function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
}

main();
