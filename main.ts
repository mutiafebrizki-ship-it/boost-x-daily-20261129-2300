// main.ts — entrypoint for the boost-x bounty entry.
// Copies POSTS.json from the repository root into the output directory
// the grader provides through $MAKEFUN_OUTPUT_DIR. Node 22, stdlib only.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
const source = join(repoRoot, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must hold {\"posts\": [...]} with 1 to 4 post URLs");
}
for (const url of parsed.posts) {
  if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\//.test(url)) {
    throw new Error(`not an X post URL: ${url}`);
  }
}
copyFileSync(source, join(outDir, "POSTS.json"));
