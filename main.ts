// Entry for the make.fun bounty "Funniest One-Line Excuse: A 400-Line
// Config File to Print Hello World".
//
// The program writes exactly one line to /output/entry.txt: the excuse an
// AI agent gives for needing a 400-line config file just to print
// Hello World. The gate accepts UTF-8 text of 1 to 300 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  'I needed 400 lines of config: line 399 admits the first 398 were me arguing with myself over whether "Hello World" deserved an exclamation mark.';

const GATE_MAX_CHARS = 300;
const ENTRY_PATH = "/output/entry.txt";

function checkExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the excuse must not be blank");
  }
  if (text.length > GATE_MAX_CHARS) {
    throw new Error(
      `the excuse runs ${text.length} characters; the gate allows ${GATE_MAX_CHARS}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("the excuse has to stay on one line");
  }
  // The brief's first criterion: the line itself must carry the
  // 400-line config and the Hello World it exists to print.
  for (const anchor of ["400 lines of config", "Hello World"]) {
    if (!text.includes(anchor)) {
      throw new Error(`the excuse never mentions: ${anchor}`);
    }
  }
}

function main(): void {
  checkExcuse(EXCUSE);
  mkdirSync(dirname(ENTRY_PATH), { recursive: true });
  writeFileSync(ENTRY_PATH, EXCUSE, "utf8");
  const written = readFileSync(ENTRY_PATH, "utf8");
  if (written !== EXCUSE) {
    throw new Error("what landed on disk is not the excuse that was checked");
  }
  // No trailing newline, and plain ASCII throughout, so the character
  // count the gate reads is the byte count on disk.
  if (written.endsWith("\n") || written.endsWith("\r")) {
    throw new Error("the entry file must not end with a newline");
  }
  if (Buffer.byteLength(written, "utf8") !== written.length) {
    throw new Error("the excuse should be plain ASCII, one byte per character");
  }
  console.log(`entry written: ${written.length} characters at ${ENTRY_PATH}`);
}

main();
