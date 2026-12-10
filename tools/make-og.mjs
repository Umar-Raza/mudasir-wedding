// WhatsApp link preview ki tasveer (public/walima-card.jpg, 1200x630) aur icons banata hai.
// tools/og.html ko Chrome mein khol kar tasveer leta hai. Chalane ke liye: npm run og
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
const shot = join(tmp, 'og.png');
execFileSync(chrome, [
  '--headless=new',
  '--allow-file-access-from-files',
  `--user-data-dir=${join(tmp, 'profile')}`,
  '--hide-scrollbars',
  '--window-size=1200,900',
  '--virtual-time-budget=4000',
  `--screenshot=${shot}`,
  pathToFileURL(resolve('tools/og.html')).href,
]);
await sharp(shot)
  .extract({ left: 0, top: 0, width: 1200, height: 630 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile('public/walima-card.jpg');
rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });

const icon = (size, file) =>
  sharp('public/favicon.svg', { density: 600 }).resize(size, size).flatten({ background: '#420b12' }).png().toFile(`public/${file}`);
await icon(192, 'icon-192.png');
await icon(180, 'apple-touch-icon.png');
console.log('Ban gaya: public/walima-card.jpg aur icons');
