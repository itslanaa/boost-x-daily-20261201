import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry program for Boost-X Daily 1 Dec.
// It reads POSTS.json next to this file, checks that it names between
// one and four valid X status addresses, copies those exact bytes to
// /output/posts.json, and prints the same bytes to stdout.
// Nothing else is written, and the program needs no network access.
const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "POSTS.json");
const raw = readFileSync(source, "utf8");
const data = JSON.parse(raw);
if (!data || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json must hold an object with a posts array");
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}
const address = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\S+\/status\/\d+$/;
for (const url of data.posts) {
  if (typeof url !== "string" || !address.test(url)) {
    throw new Error("each post must be an x.com status address");
  }
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", raw);
process.stdout.write(raw);
