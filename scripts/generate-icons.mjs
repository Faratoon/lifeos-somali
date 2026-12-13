/**
 * Icon generator — PWA icons (PNG) oo aan u baahnayn library dibadda ah.
 * Isticmaal: `npm run icons`
 *
 * Wuxuu abuuraa:
 *   public/icons/icon-192.png
 *   public/icons/icon-512.png
 *   public/icons/apple-touch-icon.png (180)
 *   public/icons/badge-72.png          (notification badge, monochrome)
 */

import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, '..', 'public', 'icons');

/* ───────────────────────────── PNG encoder ───────────────────────────── */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    crc = CRC_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0; // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ─────────────────────────────── Drawing ─────────────────────────────── */

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const mix = (a, b, t) => a.map((value, index) => value + (b[index] - value) * t);

function distanceToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSq = dx * dx + dy * dy;
  const t = lengthSq === 0 ? 0 : clamp01(((px - ax) * dx + (py - ay) * dy) / lengthSq);
  const cx = ax + t * dx;
  const cy = ay + t * dy;
  return Math.hypot(px - cx, py - cy);
}

const DROP = { cx: 0.5, cy: 0.585, r: 0.185, tipY: 0.205 };
const CHECK = [
  [0.447, 0.585, 0.489, 0.632],
  [0.489, 0.632, 0.575, 0.515],
];

function insideDrop(u, v) {
  const dx = u - DROP.cx;
  const dy = v - DROP.cy;

  const inCircle = dx * dx + dy * dy <= DROP.r * DROP.r;
  if (inCircle) return true;

  if (v >= DROP.tipY && v < DROP.cy) {
    const width = DROP.r * ((v - DROP.tipY) / (DROP.cy - DROP.tipY));
    return Math.abs(dx) <= width;
  }
  return false;
}

function insideCheck(u, v) {
  const thickness = 0.027;
  return CHECK.some(([ax, ay, bx, by]) => distanceToSegment(u, v, ax, ay, bx, by) <= thickness);
}

/** Midab + alpha hal subpixel (u,v = 0..1). */
function shade(u, v, variant) {
  if (variant === 'badge') {
    if (!insideDrop(u, v) || insideCheck(u, v)) return [0, 0, 0, 0];
    return [255, 255, 255, 255];
  }

  // Background gradient: lagoon light → deep
  const t = clamp01((u * 0.45 + v * 0.75) / 1.2);
  let color = mix([32, 143, 125], [13, 72, 66], t);

  // Soft glow top-left
  const glow = Math.max(0, 1 - Math.hypot(u - 0.28, v - 0.18) / 0.62);
  color = mix(color, [255, 255, 255], glow * 0.14);

  // Sand accent bottom-right
  const warm = Math.max(0, 1 - Math.hypot(u - 0.92, v - 0.95) / 0.55);
  color = mix(color, [217, 162, 92], warm * 0.18);

  if (insideDrop(u, v)) {
    const dropShade = clamp01((v - DROP.tipY) / 0.55);
    let drop = mix([255, 255, 255], [214, 243, 235], dropShade * 0.55);
    if (insideCheck(u, v)) drop = [22, 124, 108];
    return [...drop, 255];
  }

  return [...color, 255];
}

function renderIcon(size, variant = 'app', samples = 4) {
  const rgba = Buffer.alloc(size * size * 4);
  const step = 1 / (size * samples);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let rAcc = 0;
      let gAcc = 0;
      let bAcc = 0;
      let aAcc = 0;

      for (let sy = 0; sy < samples; sy += 1) {
        for (let sx = 0; sx < samples; sx += 1) {
          const u = (x * samples + sx + 0.5) * step;
          const v = (y * samples + sy + 0.5) * step;
          const [r, g, b, a] = shade(u, v, variant);
          rAcc += r * a;
          gAcc += g * a;
          bAcc += b * a;
          aAcc += a;
        }
      }

      const total = samples * samples;
      const index = (y * size + x) * 4;

      if (aAcc > 0) {
        rgba[index] = Math.round(rAcc / aAcc);
        rgba[index + 1] = Math.round(gAcc / aAcc);
        rgba[index + 2] = Math.round(bAcc / aAcc);
        rgba[index + 3] = Math.round(aAcc / total);
      }
    }
  }

  return encodePng(size, size, rgba);
}

/* ───────────────────────────────── Main ──────────────────────────────── */

mkdirSync(OUT_DIR, { recursive: true });

const outputs = [
  ['icon-192.png', 192, 'app'],
  ['icon-512.png', 512, 'app'],
  ['apple-touch-icon.png', 180, 'app'],
  ['badge-72.png', 72, 'badge'],
];

for (const [name, size, variant] of outputs) {
  const buffer = renderIcon(size, variant);
  writeFileSync(join(OUT_DIR, name), buffer);
  console.log(`✓ ${name} (${size}×${size}, ${(buffer.length / 1024).toFixed(1)} KB)`);
}

console.log('\nIcons waxay ku yaalliin public/icons/');
