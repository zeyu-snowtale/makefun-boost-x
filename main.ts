// Boost make.fun's newest posts on X
// make.fun bounty boost-x-daily-20261129-2300
// Reads POSTS.json (the quote/reply posts by @zhangzeyuu on X) and
// copies it, deterministically, to output/POSTS.json.
// Each entry may be a plain https://x.com/ URL string, or an object
// with a url field. Standard library only. No network access.
// Running it twice produces byte-identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const posts = JSON.parse(readFileSync("POSTS.json", "utf8"));
if (!Array.isArray(posts)) throw new Error("POSTS.json must be a JSON array");
const urls = posts.map((post) => (typeof post === "string" ? post : post.url));
for (const url of urls) {
  if (typeof url !== "string" || !url.startsWith("https://x.com/")) {
    throw new Error("each post needs a https://x.com/ url");
  }
}
mkdirSync("output", { recursive: true });
writeFileSync("output/POSTS.json", JSON.stringify(posts, null, 2) + "\n");
console.log(`Wrote ${posts.length} posts to output/POSTS.json`);
