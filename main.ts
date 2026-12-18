import { mkdirSync, realpathSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { SENTENCE } from "./sentence.ts";

export function validateEntry(text: string): string {
  const length = text.length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

function writeEntry(entry: string): string {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");
  return outPath;
}

function main(): void {
  const entry = validateEntry(SENTENCE);
  if (entry.length < 1 || entry.length > 199 || entry !== entry.trimEnd()) {
    throw new Error("sentence assertion failed");
  }
  const outPath = writeEntry(entry);
  console.log(`wrote ${outPath}`);
  console.log(entry);
  console.log(`length: ${entry.length}`);
}

const isDirectRun =
  process.argv[1] !== undefined &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main();
}