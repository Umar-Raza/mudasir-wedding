// WhatsApp link preview ki tasveer banata hai: public/og-preview.jpg (1200x630)
// Chalane ke liye: npm run og
import sharp from 'sharp';

const W = 1200;
const H = 630;
const s = 60;
const star = (R) =>
  Array.from({ length: 16 }, (_, i) => {
    const a = (i * 22.5 * Math.PI) / 180;
    const r = i % 2 ? R * 0.7654 : R;
    return `${(s / 2 + r * Math.cos(a)).toFixed(1)},${(s / 2 + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

// Upar neeche ki jhalar
const scallops = Array.from({ length: W / 40 }, (_, i) => {
  const x = i * 40;
  return `M${x} 0H${x + 40}C${x + 37} 15 ${x + 25} 12 ${x + 20} 24C${x + 15} 12 ${x + 3} 15 ${x} 0Z`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><pattern id="p" width="${s}" height="${s}" patternUnits="userSpaceOnUse">
    <polygon points="${star(s / 2)}" fill="none" stroke="#c5a05a"/><polygon points="${star(s / 5)}" fill="none" stroke="#c5a05a"/>
  </pattern></defs>
  <rect width="100%" height="100%" fill="#420b12"/>
  <rect width="100%" height="100%" fill="url(#p)" opacity="0.14"/>
  <g fill="#fbf5e7"><path d="${scallops}"/><path d="${scallops}" transform="translate(0 ${H}) scale(1 -1)"/></g>
  <g text-anchor="middle" font-family="Georgia, serif" fill="#fbf5e7">
    <text x="600" y="405" font-size="74" font-style="italic">Muhammad Mudasir Qamar</text>
    <text x="600" y="495" font-size="38" fill="#ead6a6">Walima, Monday 28 December 2026</text>
  </g>
</svg>`;

const bismillah = await sharp('src/assets/bismillah.webp').resize({ width: 300 }).toBuffer();
await sharp(Buffer.from(svg))
  .composite([{ input: bismillah, left: 450, top: 95 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og-preview.jpg');
console.log('Ban gaya: public/og-preview.jpg');
