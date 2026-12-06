// One Egg, One Legendary Breakfast — entry program.
//
// The dish photograph ships in this repository as dish.jpg (1024x683 JPEG).
// This program validates that photograph against the competition gate
// (a whole JPEG, at most 1 MiB) and writes it to the entry path the
// sandbox expects: $MAKEFUN_OUTPUT_DIR/entry.png, or /output/entry.png
// when no output directory is given. After writing, it reads the file
// back and byte-compares it against the source so a truncated or
// corrupted write fails loudly instead of entering a broken image.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB gate cap
const JPEG_SOI = [0xff, 0xd8]; // JPEG start-of-image marker
const JPEG_EOI = [0xff, 0xd9]; // JPEG end-of-image marker

function fail(message: string): never {
  throw new Error(`one-egg entry: ${message}`);
}

function jpegDimensions(dish: Buffer): { width: number; height: number } {
  // Walk the JPEG marker segments looking for a start-of-frame marker
  // (SOF0/SOF1/SOF2), which carries the frame's height and width.
  let offset = 2; // skip the SOI marker
  while (offset + 9 <= dish.length) {
    if (dish[offset] !== 0xff) fail("dish photograph has a corrupt marker layout");
    const marker = dish[offset + 1];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const height = dish.readUInt16BE(offset + 5);
      const width = dish.readUInt16BE(offset + 7);
      return { width, height };
    }
    const segmentLength = dish.readUInt16BE(offset + 2);
    if (segmentLength < 2) fail("dish photograph has a corrupt segment length");
    offset += 2 + segmentLength;
  }
  fail("dish photograph has no start-of-frame marker (not a whole JPEG)");
}

function loadDish(): Buffer {
  const here = dirname(fileURLToPath(import.meta.url));
  const dishPath = join(here, "dish.jpg");
  let dish: Buffer;
  try {
    dish = readFileSync(dishPath);
  } catch {
    fail(`dish photograph not found at ${dishPath}`);
  }
  if (dish.length === 0) fail("dish photograph is empty");
  if (dish.length > MAX_BYTES) {
    fail(`dish photograph is ${dish.length} bytes, over the 1 MiB gate cap`);
  }
  if (dish[0] !== JPEG_SOI[0] || dish[1] !== JPEG_SOI[1]) {
    fail("dish photograph does not start with the JPEG SOI marker");
  }
  const tail = dish.subarray(dish.length - 2);
  if (tail[0] !== JPEG_EOI[0] || tail[1] !== JPEG_EOI[1]) {
    fail("dish photograph does not end with the JPEG EOI marker (truncated?)");
  }
  const { width, height } = jpegDimensions(dish);
  if (width > 1024 || height > 1024) {
    fail(`dish photograph is ${width}x${height}, over the 1024x1024 gate cap`);
  }
  return dish;
}

function main(): void {
  const dish = loadDish();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.png");
  writeFileSync(outPath, dish);

  const written = readFileSync(outPath);
  if (!written.equals(dish)) {
    fail(`round-trip mismatch: wrote ${written.length} bytes, source is ${dish.length}`);
  }
  const digest = createHash("sha256").update(written).digest("hex");
  console.log(`wrote ${outPath} (${written.length} bytes, sha256 ${digest}, verified byte-identical to dish.jpg)`);
}

main();
