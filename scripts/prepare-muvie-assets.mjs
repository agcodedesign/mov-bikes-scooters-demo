import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'assets', 'source', 'muvie');
const output = path.join(root, 'public', 'images');
const heroSpecs = [
  { file: 'hero-scooter-palhoca.png', name: 'muvie-scooter-palhoca' },
  { file: 'hero-ebike-palhoca.png', name: 'muvie-ebike-palhoca' },
  { file: 'hero-scooter-evening.png', name: 'muvie-scooter-noite' },
];
const aboutSpecs = [
  { file: 'about-showroom.png', name: 'muvie-showroom' },
  { file: 'about-consultation.png', name: 'muvie-conversa' },
];

await mkdir(path.join(output, 'hero'), { recursive: true });
await mkdir(path.join(output, 'about'), { recursive: true });

for (const asset of heroSpecs) {
  const input = path.join(source, asset.file);
  const image = sharp(input, { failOn: 'error' });
  const meta = await image.metadata();
  for (const width of [1280, 1920]) {
    await image.clone().resize({ width, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(path.join(output, 'hero', `${asset.name}-${width}.webp`));
  }
  await image.clone().resize({ width: 768, height: 1024, fit: 'cover', position: sharp.strategy.attention }).webp({ quality: 79, effort: 5 }).toFile(path.join(output, 'hero', `${asset.name}-mobile-768.webp`));
  console.log(`${asset.name}: ${meta.width}x${meta.height} -> desktop + mobile WebP`);
}

for (const asset of aboutSpecs) {
  const input = path.join(source, asset.file);
  const image = sharp(input, { failOn: 'error' });
  const meta = await image.metadata();
  for (const width of [960, 1280, 1600]) {
    await image.clone().resize({ width, withoutEnlargement: true }).webp({ quality: 81, effort: 5 }).toFile(path.join(output, 'about', `${asset.name}-${width}.webp`));
  }
  console.log(`${asset.name}: ${meta.width}x${meta.height} -> responsive WebP`);
}
