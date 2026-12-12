// boost-x-daily-20261211-2000 entry
// Reads POSTS.json beside this file and writes it to the output entry file.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

let data: { posts: string[] };
try {
  data = JSON.parse(readFileSync(postsPath, "utf8"));
} catch (err) {
  console.error(`failed to read/parse ${postsPath}: ${(err as Error).message}`);
  process.exit(1);
}

if (!Array.isArray(data.posts) || data.posts.some((p) => typeof p !== "string")) {
  console.error("POSTS.json must be {\"posts\": [url, ...]}");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JSON.stringify({ posts: data.posts }, null, 2) + "\n", "utf8");

console.log(`wrote ${outPath} with ${data.posts.length} post(s)`);
