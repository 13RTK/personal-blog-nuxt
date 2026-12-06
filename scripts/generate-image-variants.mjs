// Generates responsive WebP variants for cover images and the manifest the
// components read. Run `pnpm images` after adding or replacing a cover.
import { readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOTS = ['public/imgs/courses', 'public/imgs/blogs'];
const WIDTHS = [480, 960];
const MANIFEST = 'app/data/image-variants.json';
const SOURCE = /\.(jpe?g|png|webp)$/i;
const VARIANT = /-\d+\.webp$/i;

async function isFresh(source, output) {
  try {
    const [src, out] = await Promise.all([stat(source), stat(output)]);
    return out.mtimeMs >= src.mtimeMs;
  } catch {
    return false;
  }
}

function toUrl(file) {
  return `/${file.replace(/^public\//, '')}`;
}

const manifest = {};
let generated = 0;

for (const dir of ROOTS) {
  for (const file of (await readdir(dir)).toSorted()) {
    if (!SOURCE.test(file) || VARIANT.test(file)) continue;

    const source = path.join(dir, file);
    const { width } = await sharp(source).metadata();
    const entries = [];

    for (const target of WIDTHS) {
      if (width <= target) continue;

      const output = source.replace(SOURCE, `-${target}.webp`);
      if (!(await isFresh(source, output))) {
        await sharp(source)
          .resize({ width: target })
          .webp({ quality: 72 })
          .toFile(output);
        generated += 1;
      }
      entries.push({ url: toUrl(output), width: target });
    }

    entries.push({ url: toUrl(source), width });
    manifest[toUrl(source)] = entries;
  }
}

const sorted = Object.fromEntries(
  Object.entries(manifest).toSorted(([a], [b]) => a.localeCompare(b)),
);

await writeFile(MANIFEST, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(
  `image variants: ${generated} generated, ${Object.keys(sorted).length} covers in ${MANIFEST}`,
);
