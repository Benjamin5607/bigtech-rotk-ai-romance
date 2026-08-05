/**
 * Generates a unique roster portrait PNG for every officer (650).
 * Deterministic color grade / vignette / tint from base templates.
 * Output: public/art/roster/off_XXX.png @ 1024px (package bulk + quality)
 */
import { Jimp } from 'jimp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PORTRAIT_DIR = path.join(ROOT, 'public', 'art', 'portraits');
const OUT_DIR = path.join(ROOT, 'public', 'art', 'roster');
const SIZE = 1024;

const KEY_MAP = {
  off_001: 'portrait-cho.png',
  off_002: 'portrait-zhuge.png',
  off_003: 'portrait-guan.png',
  off_004: 'portrait-zhang.png',
  off_005: 'portrait-liu.png',
  off_006: 'portrait-sun.png',
  off_007: 'portrait-zhou.png',
  off_008: 'portrait-sima.png',
  off_009: 'portrait-xun.png',
  off_010: 'portrait-lubu.png',
  off_011: 'portrait-yuan.png',
  off_012: 'portrait-zhao.png',
  off_013: 'portrait-guo.png',
  off_014: 'portrait-luxun.png',
  off_015: 'portrait-pang.png'
};

const POOL = [
  'portrait-cho.png', 'portrait-zhuge.png', 'portrait-guan.png', 'portrait-zhang.png',
  'portrait-liu.png', 'portrait-sun.png', 'portrait-zhou.png', 'portrait-sima.png',
  'portrait-xun.png', 'portrait-lubu.png', 'portrait-yuan.png', 'portrait-zhao.png',
  'portrait-guo.png', 'portrait-luxun.png', 'portrait-pang.png',
  'portrait-role-senior.png', 'portrait-role-researcher.png', 'portrait-role-infra.png',
  'portrait-role-pm.png', 'portrait-role-architect.png', 'portrait-role-female-researcher.png',
  'portrait-role-female-engineer.png', 'portrait-role-junior.png'
];

function seeded(n) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function pickBase(idNum) {
  const key = `off_${String(idNum).padStart(3, '0')}`;
  if (KEY_MAP[key]) return KEY_MAP[key];
  return POOL[Math.floor(seeded(idNum * 17.3) * POOL.length)];
}

async function processOne(idNum, cache) {
  const id = `off_${String(idNum).padStart(3, '0')}`;
  const outPath = path.join(OUT_DIR, `${id}.png`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 80_000) {
    return { id, skipped: true, bytes: fs.statSync(outPath).size };
  }

  const baseName = pickBase(idNum);
  const basePath = path.join(PORTRAIT_DIR, baseName);
  if (!fs.existsSync(basePath)) throw new Error(`Missing base ${basePath}`);

  if (!cache[baseName]) {
    cache[baseName] = await Jimp.read(basePath);
  }
  const img = cache[baseName].clone().resize({ w: SIZE, h: SIZE });

  const hueShift = Math.floor((seeded(idNum) - 0.5) * 48);
  const brightAbs = Math.abs((seeded(idNum + 3) - 0.5) * 18);
  const ops = [{ apply: 'hue', params: [hueShift] }];
  if (seeded(idNum + 3) >= 0.5) ops.push({ apply: 'lighten', params: [brightAbs] });
  else ops.push({ apply: 'darken', params: [brightAbs] });
  if (seeded(idNum + 5) > 0.55) ops.push({ apply: 'saturate', params: [5 + seeded(idNum + 9) * 15] });
  else ops.push({ apply: 'desaturate', params: [3 + seeded(idNum + 9) * 12] });
  img.color(ops);
  img.contrast((seeded(idNum + 7) - 0.5) * 0.35);

  const tintR = Math.floor(40 + seeded(idNum + 11) * 160);
  const tintG = Math.floor(40 + seeded(idNum + 13) * 140);
  const tintB = Math.floor(50 + seeded(idNum + 17) * 130);
  const w = img.bitmap.width;
  const h = img.bitmap.height;
  img.scan(0, 0, w, h, function (x, y, idx) {
    const cx = x / w - 0.5;
    const cy = y / h - 0.5;
    const dist = Math.sqrt(cx * cx + cy * cy);
    const vig = Math.max(0, Math.min(1, (dist - 0.28) / 0.5));
    const mix = 0.07 + seeded(idNum * 0.1 + x * 0.002 + y * 0.003) * 0.08;
    this.bitmap.data[idx] = Math.min(255, this.bitmap.data[idx] * (1 - mix) + tintR * mix);
    this.bitmap.data[idx + 1] = Math.min(255, this.bitmap.data[idx + 1] * (1 - mix) + tintG * mix);
    this.bitmap.data[idx + 2] = Math.min(255, this.bitmap.data[idx + 2] * (1 - mix) + tintB * mix);
    const dark = 1 - vig * 0.5;
    this.bitmap.data[idx] = Math.floor(this.bitmap.data[idx] * dark);
    this.bitmap.data[idx + 1] = Math.floor(this.bitmap.data[idx + 1] * dark);
    this.bitmap.data[idx + 2] = Math.floor(this.bitmap.data[idx + 2] * dark);
  });

  // Gold frame edges for legendary officers
  if (idNum <= 15) {
    const border = 8;
    img.scan(0, 0, w, h, function (x, y, idx) {
      if (x < border || y < border || x >= w - border || y >= h - border) {
        this.bitmap.data[idx] = 245;
        this.bitmap.data[idx + 1] = 158;
        this.bitmap.data[idx + 2] = 11;
      }
    });
  }

  await img.write(outPath);
  return { id, skipped: false, bytes: fs.statSync(outPath).size };
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const cache = {};
  let total = 0;
  let ok = 0;
  let fail = 0;
  const start = Date.now();
  console.log(`Generating 650 roster portraits @ ${SIZE}px → ${OUT_DIR}`);

  for (let i = 1; i <= 650; i++) {
    try {
      const res = await processOne(i, cache);
      total += res.bytes;
      ok++;
      if (i % 10 === 0) {
        const mb = (total / 1024 / 1024).toFixed(1);
        process.stdout.write(`\r[${i}/650] ok=${ok} fail=${fail} total=${mb}MB   `);
      }
    } catch (e) {
      fail++;
      console.error(`\nFail ${i}:`, typeof e === 'object' ? JSON.stringify(e)?.slice(0, 120) : e.message);
    }
  }

  console.log(`\nDone in ${((Date.now() - start) / 1000).toFixed(1)}s | ok=${ok} fail=${fail}`);
  console.log(`Roster package size: ${(total / 1024 / 1024).toFixed(1)} MB`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
