/**
 * Converts PNG/JPG assets under src/assets/images to WebP (keeps originals).
 * Run: npm run optimize:images
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..", "src", "assets", "images");

const EXT = new Set([".png", ".jpg", ".jpeg"]);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function convert(file) {
  const ext = path.extname(file).toLowerCase();
  if (!EXT.has(ext)) return null;

  const out = file.replace(/\.(png|jpe?g)$/i, ".webp");
  if (out === file) return null;

  try {
    const stat = await fs.stat(out).catch(() => null);
    const srcStat = await fs.stat(file);
    if (stat && stat.mtimeMs >= srcStat.mtimeMs) return out;

    await sharp(file).webp({ quality: 82, effort: 4 }).toFile(out);
    return out;
  } catch {
    return null;
  }
}

const files = await walk(root);
let converted = 0;
for (const file of files) {
  const result = await convert(file);
  if (result) converted += 1;
}
console.log(`WebP optimization complete. ${converted} file(s) written under src/assets/images.`);
