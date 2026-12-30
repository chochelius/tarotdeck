import { CARDS, DECKS_BY_ID, cardForDeck } from '../data/cards.js';
import { SPREADS_BY_ID, getVariant } from '../data/spreads.js';

export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0];
}

export function shuffle(arr, rng) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function buildDeck({ majorsOnly = false } = {}) {
  return majorsOnly ? CARDS.filter((c) => c.arcana === 'major') : [...CARDS];
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createReading({ spreadId, variantId = 'default', question = '', topic = 'general', name = '', deck = 'svg', majorsOnly = false, reversals = true, seed = null, date = new Date() }) {
  const spread = SPREADS_BY_ID[spreadId];
  if (!spread) throw new Error(`Tirada desconocida: ${spreadId}`);
  const variant = getVariant(spread, variantId);
  const deckId = DECKS_BY_ID[deck] ? deck : 'svg';

  const isDaily = spreadId === 'daily';
  const finalSeed = seed ?? (isDaily ? hashString(`${todayKey(date)}|${name.trim().toLowerCase()}`) : randomSeed());
  const rng = createRng(finalSeed);
  const cardsPool = shuffle(buildDeck({ majorsOnly }), rng);

  const cards = variant.positions.map((position, i) => ({
    positionKey: position.key,
    cardId: cardsPool[i].id,
    reversed: reversals ? rng() < 0.5 : false,
    clarifier: null,
  }));

  return {
    id: `r-${finalSeed.toString(36)}-${cards.map((c) => c.cardId).join('.')}`,
    date: date.toISOString(),
    spreadId,
    variantId: variant.id,
    question: question.trim(),
    topic,
    name: name.trim(),
    deck: deckId,
    majorsOnly,
    reversals,
    seed: finalSeed,
    cards,
    notes: '',
  };
}

export function drawClarifier(reading, positionKey) {
  const entry = reading.cards.find((c) => c.positionKey === positionKey);
  if (!entry || entry.clarifier) return null;
  const used = new Set(reading.cards.flatMap((c) => [c.cardId, c.clarifier?.cardId]).filter(Boolean));
  const pool = buildDeck({ majorsOnly: reading.majorsOnly }).filter((c) => !used.has(c.id));
  if (pool.length === 0) return null;
  const rng = createRng(randomSeed());
  const card = pool[Math.floor(rng() * pool.length)];
  entry.clarifier = { cardId: card.id, reversed: reading.reversals ? rng() < 0.5 : false };
  return entry.clarifier;
}

export function cardOf(entry, deckId = 'svg') {
  return cardForDeck(entry.cardId, deckId);
}