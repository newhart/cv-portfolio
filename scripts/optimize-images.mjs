// Generates lightweight WebP versions of the project screenshots.
// Usage: node scripts/optimize-images.mjs  (run again after adding a new PNG)
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = "public/img/works";
const widths = [480, 960];

for (const file of await readdir(dir)) {
  if (!file.endsWith(".png")) continue;
  const name = path.parse(file).name;
  for (const width of widths) {
    const out = path.join(dir, `${name}-${width}.webp`);
    const info = await sharp(path.join(dir, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out);
    console.log(`${out}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}
