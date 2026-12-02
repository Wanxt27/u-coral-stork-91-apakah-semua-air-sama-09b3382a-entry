// Apakah semua air sama? — make.fun entry for @iniwanz.
//
// The program carries one original one-line answer, in Indonesian:
// no — tap water just passes through, rainwater plays mysterious,
// and tears are the only water that truly knows what salty tastes
// like. Node 22, standard library only; the line is written verbatim
// to /output/entry.txt and checked twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The answer: direct and in Indonesian — no, and the reason rides
// on three waters, each with its own character.
const ANSWER =
  "Tidak — air keran cuma numpang lewat, air hujan sok misterius, dan air mata satu-satunya yang benar-benar tahu rasanya asin.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 140;

// The gate the bounty seals: one line, 1-140 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (!line.toLowerCase().includes("air keran")) {
    throw new Error(`${where}: line must keep the tap-water half`);
  }
  if (!line.toLowerCase().includes("air hujan")) {
    throw new Error(`${where}: line must keep the rainwater half`);
  }
  if (!line.toLowerCase().includes("air mata")) {
    throw new Error(`${where}: line must keep the tears punchline`);
  }
  if (!line.toLowerCase().includes("sok misterius")) {
    throw new Error(
      `${where}: line must keep the mysterious-rainwater joke`,
    );
  }
  if (!line.startsWith("Tidak")) {
    throw new Error(
      `${where}: line must answer the question directly`,
    );
  }
  if (!line.toLowerCase().includes("asin")) {
    throw new Error(
      `${where}: line must keep the salty-taste punchline`,
    );
  }
  if (!line.toLowerCase().includes("numpang lewat")) {
    throw new Error(
      `${where}: line must keep the passing-through tap-water joke`,
    );
  }
}

checkLine(ANSWER, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ANSWER, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== ANSWER) {
  throw new Error("written entry does not match the answer");
}

console.log(`wrote ${OUTPUT_PATH} (${[...ANSWER].length} characters)`);
