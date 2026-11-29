import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = 'src/assets/images-src';
const OUTPUT_DIR = 'src/assets/images';
const WIDTHS = {
  hero: [640, 1280, 2520],
  banner: [640, 1280, 2520],
  product: [400, 800, 1344],
  category: [400, 800, 1344],
};

const FORMATS = [
  { ext: 'avif', format: 'avif', options: { quality: 50 } },
  { ext: 'webp', format: 'webp', options: { quality: 75 } },
  { ext: 'jpg', format: 'jpeg', options: { quality: 80, mozjpeg: true } },
];

await mkdir(OUTPUT_DIR, { recursive: true });

const files = (await readdir(SOURCE_DIR)).filter((file) =>
  file.endsWith('.jpg'),
);

for (const file of files) {
  const name = path.parse(file).name;
  const widths = WIDTHS[name.split('-')[0]];

  if (!widths) {
    console.warn(`Пропущено ${file}: невідомий префікс назви`);
    continue;
  }

  const source = path.join(SOURCE_DIR, file);
  const { width: sourceWidth } = await sharp(source).metadata();
  const sizes = [
    ...new Set([...widths.filter((w) => w < sourceWidth), sourceWidth]),
  ];

  for (const width of sizes) {
    for (const { ext, format, options } of FORMATS) {
      await sharp(source)
        .resize({ width })
        .toFormat(format, options)
        .toFile(path.join(OUTPUT_DIR, `${name}-${width}.${ext}`));
    }
  }
  console.log(`Готово: ${name} (оригінал ${sourceWidth}px)`);
}
