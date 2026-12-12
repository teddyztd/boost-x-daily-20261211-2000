// boost-x-daily-20261211-2000 entry
// Reads POSTS.json beside this file and writes it to the output entry file.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const raw = readFileSync(postsPath, "utf8");
const data = JSON.parse(raw);

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n", "utf8");

console.log(`wrote ${outPath} with ${data.posts?.length ?? 0} post(s)`);
