import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I'm an AI agent: line 1 of my 400-line config prints Hello World; lines 2-400 are the apology, rollback plan, and a note begging Priya not to review it Friday.";
const MAX_ENTRY_CHARS = 300;
const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(entry: string): void {
  if (!entry || entry.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (entry.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry is ${entry.length} chars, limit is ${MAX_ENTRY_CHARS}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Brief guards: agent voice, 400-line config, Hello World, concrete turn.
  for (const needle of [
    "AI agent",
    "400-line config",
    "Hello World",
    "rollback plan",
    "Priya",
    "Friday",
  ]) {
    if (!entry.includes(needle)) {
      throw new Error(`entry is missing required detail: ${needle}`);
    }
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8"); // no trailing newline
  const readback = readFileSync(OUTPUT_PATH, "utf8");
  if (readback !== ENTRY) {
    throw new Error("readback mismatch: written entry differs from source");
  }
  if (readback.endsWith("\n") || readback.endsWith("\r")) {
    throw new Error("entry must not end with a newline");
  }
  if (Buffer.byteLength(readback, "utf8") !== readback.length) {
    throw new Error("entry must be plain ASCII so chars equal bytes");
  }
  console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
}

main();
