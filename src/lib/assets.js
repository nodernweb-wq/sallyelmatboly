import fs from "node:fs";
import path from "node:path";

// Build-time check: a missing photo shows a clean placeholder instead of a broken image.
const cache = new Map();
export function exists(src) {
  if (!src || !src.startsWith("/") || src.includes("..")) return false;
  if (!cache.has(src)) cache.set(src, fs.existsSync(path.join(process.cwd(), "public", src)));
  return cache.get(src);
}
