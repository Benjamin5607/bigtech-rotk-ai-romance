/**
 * Extra long ambient packs to thicken the install toward multi-GB.
 * 4 × 10-minute stereo WAV ≈ ~400MB+
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'public', 'audio', 'ambient');
fs.mkdirSync(OUT, { recursive: true });

function writeWav(filename, seconds, synthFn) {
  const sampleRate = 44100;
  const numSamples = Math.floor(sampleRate * seconds);
  const dataSize = numSamples * 4;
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
    const [l, r] = synthFn(t);
    buffer.writeInt16LE((Math.max(-1, Math.min(1, l)) * 32767) | 0, 44 + i * 4);
    buffer.writeInt16LE((Math.max(-1, Math.min(1, r)) * 32767) | 0, 44 + i * 4 + 2);
  }
  fs.writeFileSync(path.join(OUT, filename), buffer);
  console.log(filename, (buffer.length / 1024 / 1024).toFixed(1), 'MB');
  return buffer.length;
}

let total = 0;
const names = ['datacenter-hum', 'pacific-cable', 'boardroom-rain', 'frontier-night'];
for (let n = 0; n < names.length; n++) {
  total += writeWav(`${names[n]}.wav`, 600, (t) => {
    const f1 = 40 + n * 7;
    const f2 = 80 + n * 11;
    const a = Math.sin(2 * Math.PI * f1 * t) * 0.06 + Math.sin(2 * Math.PI * f2 * t) * 0.04;
    const noise = (Math.sin(t * 1.7 + n) * Math.sin(t * 3.1)) * 0.02;
    return [a + noise, a * 0.9 + noise * 0.8];
  });
}
console.log('Ambient total', (total / 1024 / 1024).toFixed(1), 'MB');
