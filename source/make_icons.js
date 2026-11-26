// Draws the placeholder app icon (a white flashcard with a red sprinkler head on charcoal) and
// writes the PNG sizes the app needs into icons/.
const sharp = require('/opt/npm-tools/node_modules/sharp');
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, 'icons');
fs.mkdirSync(out, { recursive: true });

// art is drawn on a 512 box; `scale` shrinks it toward the centre for the maskable icon
function svg(rounded, scale) {
  const s = scale || 1, o = (512 - 512 * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${rounded ? 96 : 0}" fill="#1B2226"/>
  <g transform="translate(${o} ${o}) scale(${s})">
    <g transform="rotate(-7 256 196)">
      <rect x="120" y="70" width="272" height="232" rx="26" fill="#FFFFFF"/>
      <rect x="176" y="106" width="160" height="22" rx="11" fill="#C8323C"/>
      <rect x="244" y="128" width="24" height="34" fill="#C8323C"/>
      <circle cx="256" cy="190" r="26" fill="none" stroke="#C8323C" stroke-width="14"/>
      <rect x="250" y="168" width="12" height="44" rx="6" fill="#C8323C"/>
      <rect x="244" y="216" width="24" height="18" fill="#C8323C"/>
      <rect x="196" y="238" width="120" height="20" rx="10" fill="#C8323C"/>
    </g>
    <text x="256" y="436" text-anchor="middle" font-family="Liberation Sans, Arial, Helvetica, DejaVu Sans, sans-serif" font-weight="700" font-size="124" letter-spacing="4" fill="#FFFFFF">ACE</text>
  </g>
</svg>`;
}

(async () => {
  const any = Buffer.from(svg(true));
  const mask = Buffer.from(svg(false, 0.78));
  const flat = Buffer.from(svg(false, 0.92)); // iOS rounds the corners itself
  await sharp(any).resize(512).png().toFile(path.join(out, 'icon-512.png'));
  await sharp(any).resize(192).png().toFile(path.join(out, 'icon-192.png'));
  await sharp(any).resize(32).png().toFile(path.join(out, 'favicon-32.png'));
  await sharp(mask).resize(512).png().toFile(path.join(out, 'icon-maskable-512.png'));
  await sharp(flat).resize(180).png().toFile(path.join(out, 'apple-touch-icon.png'));
  console.log(fs.readdirSync(out).join(' '));
})();
