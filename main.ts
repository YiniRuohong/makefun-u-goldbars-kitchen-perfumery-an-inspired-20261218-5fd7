import { mkdirSync, realpathSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Libre-ish 10 g: lavender 3, mandarin 2, blackcurrant 1, petitgrain 1, orange blossom 1, jasmine 1, musk .5, vanilla .3, cedar .1, ambergris .1. Stir, sit 3 weeks, patch-test. Rich, allegedly.";

export function validateEntry(text: string): string {
  const length = text.length;
  if (length < 1 || length > 199) {
    throw new Error("entry must be 1-199 characters, got " + length);
  }
  return text;
}

function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });

  const entry = validateEntry(ENTRY);
  writeFileSync(outPath, entry, "utf8");

  console.log("wrote " + outPath);
  console.log(entry);
  console.log("length: " + entry.length);
}

const isDirectRun =
  process.argv[1] !== undefined &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  main();
}
