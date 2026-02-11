import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const input = join(root, 'public', 'assets', 'hero', 'cursor-hand-new.svg');
// Output same filename as CSS uses so the app gets a transparent cursor (SVG has no background)
const output = join(root, 'public', 'assets', 'hero', 'cursor-hand-32.png');

await sharp(input)
  .resize(32, 32)
  .ensureAlpha()
  .png()
  .toFile(output);
console.log('Created cursor-hand-32.png (32x32, transparent)');
