// Shrinks any image in public/images/source wider than MAX_W down to MAX_W,
// re-encoding JPEGs at quality 82. Run after dropping new client photos in.
// Usage: node scripts/optimise-images.mjs
import sharp from "sharp";
import { readdir, stat, rename, unlink } from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve("public/images/source");
const MAX_W = 2400;

for (const name of await readdir(DIR)) {
  if (!/\.(jpe?g|png)$/i.test(name)) continue;
  const file = path.join(DIR, name);
  const meta = await sharp(file).metadata();
  const w = meta.width ?? 0;
  const tooWide = w > MAX_W;
  const big = (await stat(file)).size > 1_500_000;
  if (!tooWide && !big) continue;
  const tmp = file + ".tmp";
  let img = sharp(file).rotate();
  if (tooWide) img = img.resize({ width: MAX_W, withoutEnlargement: true });
  if (/\.png$/i.test(name)) await img.png({ compressionLevel: 9 }).toFile(tmp);
  else await img.jpeg({ quality: 82, mozjpeg: true }).toFile(tmp);
  await unlink(file);
  await rename(tmp, file);
  const after = await stat(file);
  console.log(`${name}: ${w}px -> ${Math.min(w, MAX_W)}px, ${(after.size / 1024).toFixed(0)} KB`);
}
