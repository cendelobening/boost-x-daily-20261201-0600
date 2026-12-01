// Entry program for the make.fun bounty "Boost make.fun's newest posts on X".
// It hands in POSTS.json: the list of our own X posts, each quoting (or
// replying to) a different @makefunai post from the bounty's pool.
// The program does nothing else: it copies POSTS.json from this repository
// into the output directory so the grader can read it.

import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, "POSTS.json");
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const target = join(outputDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
// The grader reads the copy, so it must be world-readable.
chmodSync(target, 0o644);

// Confirm the copy is byte-identical before reporting success.
const before = readFileSync(source);
const after = readFileSync(target);
if (!before.equals(after)) {
  throw new Error(`Copy mismatch: ${target} differs from ${source}`);
}
console.log(`Wrote ${target} (${after.length} bytes)`);
