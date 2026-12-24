// Makes the responsive AVIF, WebP and JPEG files, and a typed list of them, in app/generated.
// Nothing is redone unless a photo or this script has changed.
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const photos = {
  flexPipe: { file: 'flex-pipe', widths: [500, 800, 1084] },
  welding: { file: 'welding', widths: [480, 800, 1200, 1600] },
  sign: { file: 'shop-sign', widths: [480, 800, 1275] },
};
const formats = ['avif', 'webp', 'jpg'];
const quality = { avif: 68, webp: 86, jpg: 86 };

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const source = (photo) => path(`../app/assets/${photo.file}.jpg`);
const outDir = path('../app/generated');
const list = `${outDir}/photos.ts`;
const changed = async (file) => (await stat(file).catch(() => ({ mtimeMs: 0 }))).mtimeMs;

const inputs = await Promise.all([fileURLToPath(import.meta.url), ...Object.values(photos).map(source)].map(changed));
if ((await changed(list)) > Math.max(...inputs)) process.exit(0);

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const imports = [];
const entries = [];
for (const [name, photo] of Object.entries(photos)) {
  const { width, height } = await sharp(source(photo)).metadata();
  const srcSet = {};
  for (const format of formats) {
    const items = [];
    for (const w of photo.widths) {
      const file = `${photo.file}-${w}.${format}`;
      const id = `${name}_${w}_${format}`;
      const size = { width: w, height: Math.round((w * height) / width) };
      await sharp(source(photo)).resize(size).toFormat(format, { quality: quality[format] }).toFile(`${outDir}/${file}`);
      imports.push(`import ${id} from './${file}';`);
      items.push(`\${${id}} ${w}w`);
    }
    srcSet[format] = `\`${items.join(', ')}\``;
  }
  entries.push(`  ${name}: {
    width: ${width},
    height: ${height},
    src: ${name}_${photo.widths.at(-1)}_jpg,
    avif: ${srcSet.avif},
    webp: ${srcSet.webp},
    jpg: ${srcSet.jpg},
  },`);
}
await writeFile(list, `// Written by scripts/images.mjs. Do not edit.\n${imports.join('\n')}\n\nexport const photos = {\n${entries.join('\n')}\n};\n`);
console.log(`Made ${imports.length} images in app/generated`);
