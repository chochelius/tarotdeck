import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { CARDS } from '../src/data/cards.js';

const OUT_DIR = path.resolve('public/cards');
const UA = 'TarotDeck/1.0 (proyecto personal educativo; descarga de imágenes de dominio público)';

const MAJOR_FILES = [
  'RWS_Tarot_00_Fool.jpg', 'RWS_Tarot_01_Magician.jpg', 'RWS_Tarot_02_High_Priestess.jpg',
  'RWS_Tarot_03_Empress.jpg', 'RWS_Tarot_04_Emperor.jpg', 'RWS_Tarot_05_Hierophant.jpg',
  'RWS_Tarot_06_Lovers.jpg', 'RWS_Tarot_07_Chariot.jpg', 'RWS_Tarot_08_Strength.jpg',
  'RWS_Tarot_09_Hermit.jpg', 'RWS_Tarot_10_Wheel_of_Fortune.jpg', 'RWS_Tarot_11_Justice.jpg',
  'RWS_Tarot_12_Hanged_Man.jpg', 'RWS_Tarot_13_Death.jpg', 'RWS_Tarot_14_Temperance.jpg',
  'RWS_Tarot_15_Devil.jpg', 'RWS_Tarot_16_Tower.jpg', 'RWS_Tarot_17_Star.jpg',
  'RWS_Tarot_18_Moon.jpg', 'RWS_Tarot_19_Sun.jpg', 'RWS_Tarot_20_Judgement.jpg',
  'RWS_Tarot_21_World.jpg',
];

const SUIT_FILE_PREFIX = { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pentacles' };

const COURT_SUFFIX = { 1: ' (Ace)', 11: ' (Page)', 12: ' (Knight)', 13: ' (Queen)', 14: ' (King)' };

function sourceNames(card) {
  if (card.arcana === 'major') return [MAJOR_FILES[card.number]];
  const nn = String(card.number).padStart(2, '0');
  const prefix = SUIT_FILE_PREFIX[card.suit];
  const suffix = COURT_SUFFIX[card.number] ?? '';
  return [`RWS Tarot 1910 - ${prefix} ${nn}${suffix}.png`, `RWS_Tarot_${prefix}${nn}.jpg`];
}

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  let ok = 0, skipped = 0, failed = 0;
  for (const card of CARDS) {
    const out = path.join(OUT_DIR, `${card.id}.webp`);
    if (await exists(out)) { skipped++; continue; }
    let done = false;
    for (const name of sourceNames(card)) {
      try {
        const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=400`;
        const buf = await fetchBuffer(url);
        const webp = await sharp(buf).resize({ width: 360 }).webp({ quality: 75 }).toBuffer();
        await writeFile(out, webp);
        ok++;
        done = true;
        break;
      } catch (err) {
        if (name === sourceNames(card).at(-1)) {
          console.error(`✗ ${card.id}: ${err.message}`);
          failed++;
        }
      }
    }
    if (done) process.stdout.write(`\r${ok + skipped}/${CARDS.length} cartas procesadas`);
  }
  console.log(`\nListo: ${ok} descargadas, ${skipped} ya existían, ${failed} fallidas.`);
  if (failed > 0) console.log('La app funciona igual con las cartas SVG; reintenta con npm run fetch-cards.');
}

main();