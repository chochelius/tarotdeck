import { DECKS_BY_ID } from '../data/cards.js';

const SETTINGS_KEY = 'tarotdeck.settings';
const JOURNAL_KEY = 'tarotdeck.journal';

const DEFAULT_SETTINGS = {
  name: '',
  topic: 'general',
  majorsOnly: false,
  reversals: true,
  deck: 'svg',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // almacenamiento lleno o no disponible: la app sigue funcionando sin persistencia
  }
}

export function loadSettings() {
  const raw = read(SETTINGS_KEY, {});
  const merged = { ...DEFAULT_SETTINGS, ...raw };
  if (!raw.deck && raw.images) merged.deck = 'rws';
  if (!DECKS_BY_ID[merged.deck]) merged.deck = 'svg';
  return merged;
}

export function saveSettings(settings) {
  write(SETTINGS_KEY, settings);
}

export function loadJournal() {
  const list = read(JOURNAL_KEY, []);
  return Array.isArray(list) ? list : [];
}

export function saveReading(reading) {
  const journal = loadJournal();
  const i = journal.findIndex((r) => r.id === reading.id);
  if (i >= 0) journal[i] = reading;
  else journal.unshift(reading);
  write(JOURNAL_KEY, journal);
}

export function deleteReading(id) {
  write(JOURNAL_KEY, loadJournal().filter((r) => r.id !== id));
}