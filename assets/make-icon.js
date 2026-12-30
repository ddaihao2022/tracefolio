const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const SIZE = 256;
const SS = 4;
const BG = [23, 25, 31];
const FG = [217, 242, 139];

function segDist(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)));
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}
function arcDist(px, py, cx, cy, r) {
  const a = Math.atan2(py - cy, px - cx);
  const inArc = a <= -Math.PI / 2 || a >= Math.PI;
  if (!inArc) return Infinity;
  return Math.abs(Math.hypot(px - cx, py - cy) - r);
}
function insideRoundRect(x, y) {
  const r = 58;
  if (x < 0 || y < 0 || x > SIZE || y > SIZE) return false;
  const cx = Math.max(r, Math.min(SIZE - r, x));
  const cy = Math.max(r, Math.min(SIZE - r, y));
  return Math.hypot(x - cx, y - cy) <= r;
}
function isInk(x, y) {
  const d = Math.min(
    segDist(x, y, 58, 194, 58, 116),
    arcDist(x, y, 116, 116, 58),
    segDist(x, y, 116, 58, 212, 56),
    segDist(x, y, 94, 204, 94, 148),
    arcDist(x, y, 133, 148, 39),
    segDist(x, y, 133, 109, 207, 148),
    Math.hypot(x - 58, y - 196) - 10,
    Math.hypot(x - 174, y - 109) - 10
  );
  return d <= 10;
}

const raw = Buffer.alloc((SIZE * 4 + 1) * SIZE);
let offset = 0;
for (let y = 0; y < SIZE; y++) {
  raw[offset++] = 0;
  for (let x = 0; x < SIZE; x++) {
    let bg = 0, fg = 0, total = 0;
    for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
      const px = x + (sx + .5) / SS, py = y + (sy + .5) / SS;
      if (!insideRoundRect(px, py)) continue;
      total++;
      if (isInk(px, py)) fg++; else bg++;
    }
    const p = offset + x * 4;
    if (!total) { raw[p + 3] = 0; continue; }
    for (let c = 0; c < 3; c++) raw[p + c] = Math.round((BG[c] * bg + FG[c] * fg) / total);
    raw[p + 3] = Math.round(255 * total / (SS * SS));
  }
  offset += SIZE * 4;
}

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(data.length + 12);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0); ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8; ihdr[9] = 6;
const png = Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
const dir = __dirname;
fs.writeFileSync(path.join(dir, 'icon.png'), png);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt16LE(0, 6); header.writeUInt16LE(0, 8); header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(dir, 'icon.ico'), Buffer.concat([header, png]));
console.log(`icon.png=${png.length} bytes`);
