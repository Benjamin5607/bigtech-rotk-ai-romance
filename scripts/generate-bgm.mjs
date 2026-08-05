/**
 * Generates long procedural BGM WAV packs (stereo PCM) for ROTK atmosphere.
 * Large files by design — fills content package toward multi-GB install size.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'public', 'audio', 'bgm');
fs.mkdirSync(OUT, { recursive: true });

function writeWav(filename, seconds, synthFn) {
  const sampleRate = 44100;
  const numSamples = Math.floor(sampleRate * seconds);
  const dataSize = numSamples * 2 * 2; // stereo 16-bit
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(2, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const [l, r] = synthFn(t, i);
    const ls = Math.max(-1, Math.min(1, l));
    const rs = Math.max(-1, Math.min(1, r));
    buffer.writeInt16LE((ls * 32767) | 0, 44 + i * 4);
    buffer.writeInt16LE((rs * 32767) | 0, 44 + i * 4 + 2);
  }
  const outPath = path.join(OUT, filename);
  fs.writeFileSync(outPath, buffer);
  console.log(`Wrote ${filename} ${(buffer.length / 1024 / 1024).toFixed(1)}MB (${seconds}s)`);
  return buffer.length;
}

function pentatonic(t, root = 110) {
  const scale = [0, 2, 4, 7, 9];
  const note = scale[Math.floor(t * 0.5) % scale.length];
  const freq = root * Math.pow(2, note / 12);
  return Math.sin(2 * Math.PI * freq * t);
}

let total = 0;
// ~3 minutes each × 6 tracks ≈ ~180MB uncompressed WAV
const tracks = [
  ['title-theme.wav', 180, (t) => {
    const a = pentatonic(t, 98) * 0.18 + pentatonic(t * 0.5, 49) * 0.1;
    const pad = Math.sin(2 * Math.PI * 55 * t) * 0.05 * Math.sin(t * 0.2);
    return [a + pad, a * 0.9 + pad];
  }],
  ['war-room.wav', 180, (t) => {
    const pulse = (Math.sin(2 * Math.PI * 2 * t) + 1) * 0.5;
    const bass = Math.sin(2 * Math.PI * 60 * t) * 0.12 * pulse;
    const tick = ((t * 8) % 1 < 0.05 ? 0.08 : 0) * Math.sin(2 * Math.PI * 880 * t);
    return [bass + tick, bass * 0.85 + tick * 0.7];
  }],
  ['campaign-chronicle.wav', 200, (t) => {
    const flute = pentatonic(t * 0.7, 196) * 0.12;
    const drone = Math.sin(2 * Math.PI * 73 * t) * 0.08;
    return [flute + drone, flute * 0.8 + drone];
  }],
  ['tianxia-map.wav', 180, (t) => {
    const march = Math.sin(2 * Math.PI * (90 + 10 * Math.sin(t)) * t) * 0.1;
    const snare = ((t * 2) % 1 < 0.04 ? 0.15 : 0) * (Math.random() * 2 - 1);
    return [march + snare * 0.5, march + snare * 0.4];
  }],
  ['crisis-alert.wav', 120, (t) => {
    const alarm = Math.sin(2 * Math.PI * (400 + 200 * Math.sin(t * 6)) * t) * 0.15;
    const rumble = Math.sin(2 * Math.PI * 40 * t) * 0.1;
    return [alarm + rumble, alarm * 0.7 + rumble];
  }],
  ['victory-fanfare.wav', 90, (t) => {
    const fan = pentatonic(t * 1.2, 220) * 0.2 * Math.min(1, t / 2);
    const brass = Math.sin(2 * Math.PI * 330 * t) * 0.08;
    return [fan + brass, fan * 0.9 + brass];
  }]
];

for (const [name, sec, fn] of tracks) {
  total += writeWav(name, sec, fn);
}
console.log(`Total BGM: ${(total / 1024 / 1024).toFixed(1)} MB`);
