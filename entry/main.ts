// One Egg, One Legendary Breakfast — entry program.
//
// Writes one picture of the finished dish to /output/entry.png (or to
// the directory $MAKEFUN_OUTPUT_DIR names). Node standard library
// only, no network, same bytes on every run.
//
// The dish: one sunny-side-up egg on golden sourdough toast, with
// halved cherry tomatoes, avocado slices and chopped chives — one egg
// stretched by plain kitchen ingredients into a plate worth eating.
// The program ships the picture in the repository (dish.jpg) and
// copies it to the output path, so both runs write identical bytes.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DISH = join(dirname(fileURLToPath(import.meta.url)), "dish.jpg");
const MAX_BYTES = 1048576;

type Problem = string;

function validate(): Problem[] {
  const problems: Problem[] = [];
  let size = 0;
  try {
    size = statSync(DISH).size;
  } catch {
    problems.push("dish.jpg is missing from the repository");
    return problems;
  }
  if (size === 0) {
    problems.push("dish.jpg must not be empty");
  }
  if (size > MAX_BYTES) {
    problems.push(`dish.jpg must be at most 1 MiB, got ${size} bytes`);
  }
  // The picture must be a real JPEG, not a truncated copy: SOI marker
  // up front, EOI marker at the end.
  const head = readFileSync(DISH).subarray(0, 2);
  const tail = readFileSync(DISH).subarray(size - 2);
  if (head[0] !== 0xff || head[1] !== 0xd8) {
    problems.push("dish.jpg must start with the JPEG SOI marker");
  }
  if (tail[0] !== 0xff || tail[1] !== 0xd9) {
    problems.push("dish.jpg must end with the JPEG EOI marker");
  }
  return problems;
}

function main(): void {
  const problems = validate();
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.png");
  copyFileSync(DISH, outPath);
  // Round-trip check: what landed on disk must be exactly the dish
  // picture — a partial copy must fail loudly here rather than ship a
  // truncated image to the judge.
  const onDisk = readFileSync(outPath);
  const shipped = readFileSync(DISH);
  if (!onDisk.equals(shipped)) {
    throw new Error("entry.png on disk differs from the shipped dish picture");
  }
  console.log(`wrote entry.png (${statSync(outPath).size} bytes)`);
}

main();
