import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const input = join(root, 'public', 'assets', 'hero', 'cursor-hand.png');
const output = join(root, 'public', 'assets', 'hero', 'cursor-hand-32.png');

await sharp(input)
  .resize(32, 32)
  .png()
  .toFile(output);
console.log('Created cursor-hand-32.png (32x32)');
