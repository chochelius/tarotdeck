import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS, cardForDeck } from '../src/data/cards.js';
import { SPREADS } from '../src/data/spreads.js';
import { buildDeck, createReading, createRng, shuffle, hashString, drawClarifier } from '../src/core/deck.js';
import { interpretCard, synthesize, positionsOf, buildAIPrompt, toneOf } from '../src/core/interpret.js';

test('el mazo tiene 78 cartas únicas: 22 mayores y 56 menores con tonos numéricos', () => {
  assert.equal(CARDS.length, 78);
  assert.equal(new Set(CARDS.map((c) => c.id)).size, 78);
  assert.equal(CARDS.filter((c) => c.arcana === 'major').length, 22);
  assert.equal(CARDS.filter((c) => c.arcana === 'minor').length, 56);
  for (const c of CARDS) {
    assert.ok(c.meaning.up && c.meaning.rev, c.id);
    assert.equal(c.kw.up.length, 3, c.id);
    assert.equal(c.kw.rev.length, 3, c.id);
    assert.equal(c.t.length, 2, c.id);
    assert.equal(typeof c.t[0], 'number', `${c.id} t[0]`);
    assert.equal(typeof c.t[1], 'number', `${c.id} t[1]`);
    assert.ok(!Number.isNaN(toneOf(c.id, false)), `${c.id} tone up`);
    assert.ok(!Number.isNaN(toneOf(c.id, true)), `${c.id} tone rev`);
  }
});

test('buildDeck respeta la opción de solo Mayores', () => {
  assert.equal(buildDeck().length, 78);
  const majors = buildDeck({ majorsOnly: true });
  assert.equal(majors.length, 22);
  assert.ok(majors.every((c) => c.arcana === 'major'));
});

test('shuffle conserva las cartas sin duplicados', () => {
  const deck = buildDeck();
  const shuffled = shuffle(deck, createRng(42));
  assert.equal(shuffled.length, 78);
  assert.deepEqual(new Set(shuffled.map((c) => c.id)), new Set(deck.map((c) => c.id)));
});

test('todas las tiradas y variantes producen el número correcto de cartas únicas', () => {
  for (const spread of SPREADS) {
    for (const variant of spread.variants) {
      const reading = createReading({ spreadId: spread.id, variantId: variant.id, seed: 7 });
      assert.equal(reading.cards.length, spread.count, `${spread.id}/${variant.id}`);
      assert.equal(new Set(reading.cards.map((c) => c.cardId)).size, spread.count);
      const positions = positionsOf(reading);
      assert.equal(positions.length, spread.count);
      for (const entry of reading.cards) {
        assert.ok(positions.some((p) => p.key === entry.positionKey));
      }
    }
  }
});

test('la carta del día es determinista para la misma fecha y nombre', () => {
  const date = new Date('2026-12-13T12:00:00');
  const a = createReading({ spreadId: 'daily', name: 'Jorge', date });
  const b = createReading({ spreadId: 'daily', name: 'jorge ', date });
  const c = createReading({ spreadId: 'daily', name: 'Jorge', date: new Date('2026-12-14T12:00:00') });
  assert.equal(a.cards[0].cardId, b.cards[0].cardId);
  assert.equal(a.cards[0].reversed, b.cards[0].reversed);
  assert.notEqual(a.seed, c.seed);
});

test('majorsOnly y reversals se respetan en la tirada', () => {
  const reading = createReading({ spreadId: 'celtic', majorsOnly: true, reversals: false, seed: 3 });
  assert.ok(reading.cards.every((c) => CARDS.find((x) => x.id === c.cardId).arcana === 'major'));
  assert.ok(reading.cards.every((c) => c.reversed === false));
});

test('la aclaratoria saca una carta no usada, solo una por posición y devuelve null si se agota el mazo', () => {
  const reading = createReading({ spreadId: 'celtic', seed: 11 });
  const usedBefore = new Set(reading.cards.map((c) => c.cardId));
  const clarifier = drawClarifier(reading, 'p1');
  assert.ok(clarifier);
  assert.ok(!usedBefore.has(clarifier.cardId));
  assert.equal(drawClarifier(reading, 'p1'), null);

  // Rueda del año (12) con solo Mayores (22) deja 10 cartas libres para aclaratorias
  const majorsYear = createReading({ spreadId: 'year', majorsOnly: true, seed: 4 });
  for (let i = 1; i <= 10; i++) {
    assert.ok(drawClarifier(majorsYear, `p${i}`), `aclaratoria ${i}`);
  }
  assert.equal(drawClarifier(majorsYear, 'p11'), null, 'sin cartas libres devuelve null sin error');
});

test('interpretCard devuelve significado según orientación', () => {
  const up = interpretCard('sun', false, { label: 'Resultado' }, 'amor');
  const rev = interpretCard('sun', true, { label: 'Resultado' }, 'amor');
  assert.equal(up.meaning, CARDS.find((c) => c.id === 'sun').meaning.up);
  assert.equal(rev.meaning, CARDS.find((c) => c.id === 'sun').meaning.rev);
  assert.ok(up.lens.includes('amor'));
});

test('synthesize produce insights para todas las tiradas', () => {
  for (const spread of SPREADS) {
    const reading = createReading({ spreadId: spread.id, seed: 5, topic: 'amor' });
    const insights = synthesize(reading);
    assert.ok(Array.isArray(insights) && insights.length > 0, spread.id);
    assert.ok(insights.every((s) => typeof s === 'string' && s.length > 10));
  }
});

test('hashString es estable', () => {
  assert.equal(hashString('abc'), hashString('abc'));
  assert.notEqual(hashString('abc'), hashString('abd'));
});

test('buildAIPrompt incluye contexto, cartas por posición, aclaratoria e instrucciones', () => {
  const reading = createReading({ spreadId: 'celtic', seed: 9, question: '¿Cambio de trabajo?', topic: 'trabajo', name: 'Jorge' });
  drawClarifier(reading, 'p1');
  const prompt = buildAIPrompt(reading);
  assert.ok(prompt.includes('«¿Cambio de trabajo?»'));
  assert.ok(prompt.includes('Jorge'));
  assert.ok(prompt.includes('Cruz Celta'));
  assert.ok(prompt.includes('## Contexto'));
  assert.ok(prompt.includes('## Instrucciones'));
  for (const entry of reading.cards) {
    const card = CARDS.find((c) => c.id === entry.cardId);
    assert.ok(prompt.includes(card.name), card.name);
  }
  assert.ok(prompt.includes('invertida') || prompt.includes('derecha'));
  assert.ok(prompt.includes('Aclaratoria:'));
  assert.ok(prompt.includes('Entre las cartas'));
  assert.ok(prompt.includes('Rider-Waite-Smith'));
  assert.ok(prompt.includes('«Síntesis»'));
  for (const entry of reading.cards) {
    const card = CARDS.find((c) => c.id === entry.cardId);
    if (card.arcana === 'major') assert.ok(prompt.includes(`Arcano Mayor ${card.number}`), card.name);
    else assert.ok(prompt.includes(card.suit === 'wands' ? 'Bastos' : card.suit === 'cups' ? 'Copas' : card.suit === 'swords' ? 'Espadas' : 'Oros'), card.name);
  }
});

test('synthesize evalúa tonos de menores, omite predominio de mayores en majorsOnly y reporta empate de palos', () => {
  const dailyPos = {
    spreadId: 'daily', variantId: 'default', topic: 'general', majorsOnly: false,
    cards: [{ positionKey: 'p1', cardId: 'wands-1', reversed: false, clarifier: null }],
  };
  assert.ok(synthesize(dailyPos)[0].includes('te acompaña'));

  const dailyNeg = {
    spreadId: 'daily', variantId: 'default', topic: 'general', majorsOnly: false,
    cards: [{ positionKey: 'p1', cardId: 'swords-5', reversed: false, clarifier: null }],
  };
  assert.ok(synthesize(dailyNeg)[0].includes('prudencia'));

  const onlyMajors = createReading({ spreadId: 'three', majorsOnly: true, seed: 2 });
  assert.ok(!synthesize(onlyMajors).some((s) => s.includes('Predominan los Arcanos Mayores')));

  const tiedSuits = {
    spreadId: 'relationship', variantId: 'default', topic: 'amor', majorsOnly: false,
    cards: [
      { positionKey: 'p1', cardId: 'cups-1', reversed: false, clarifier: null },
      { positionKey: 'p2', cardId: 'cups-2', reversed: false, clarifier: null },
      { positionKey: 'p3', cardId: 'wands-1', reversed: false, clarifier: null },
      { positionKey: 'p4', cardId: 'wands-3', reversed: false, clarifier: null },
      { positionKey: 'p5', cardId: 'sun', reversed: false, clarifier: null },
      { positionKey: 'p6', cardId: 'star', reversed: false, clarifier: null },
    ],
  };
  assert.ok(synthesize(tiedSuits).some((s) => s.includes('Equilibrio entre palos dominantes')));
});

test('Tarot de Marsella aplica numeración VIII Justicia / XI Fuerza, nombres clásicos y prompt adaptado', () => {
  assert.equal(cardForDeck('justice', 'marseille').number, 8);
  assert.equal(cardForDeck('strength', 'marseille').number, 11);
  assert.equal(cardForDeck('justice', 'rws').number, 11);
  assert.equal(cardForDeck('strength', 'rws').number, 8);
  assert.equal(cardForDeck('high-priestess', 'marseille').name, 'La Papisa');
  assert.equal(cardForDeck('hierophant', 'marseille').name, 'El Papa');
  assert.equal(cardForDeck('lovers', 'marseille').name, 'El Enamorado');
  assert.equal(cardForDeck('death', 'marseille').name, 'El Arcano sin Nombre');
  assert.equal(cardForDeck('tower', 'marseille').name, 'La Casa Dios');
  assert.equal(cardForDeck('fool', 'marseille').unnumbered, true);

  const reading = {
    id: 'r-marseille-test',
    date: '2026-12-30T12:00:00.000Z',
    spreadId: 'three',
    variantId: 'ppf',
    question: '¿Qué camino elegir?',
    topic: 'general',
    name: 'Jorge',
    deck: 'marseille',
    majorsOnly: false,
    reversals: true,
    seed: 1,
    cards: [
      { positionKey: 'p1', cardId: 'justice', reversed: false, clarifier: { cardId: 'fool', reversed: false } },
      { positionKey: 'p2', cardId: 'strength', reversed: true, clarifier: null },
      { positionKey: 'p3', cardId: 'death', reversed: false, clarifier: null },
    ],
    notes: '',
  };
  const prompt = buildAIPrompt(reading);
  assert.ok(prompt.includes('Tarot de Marsella'));
  assert.ok(prompt.includes('Arcano Mayor VIII'));
  assert.ok(prompt.includes('Arcano Mayor XI'));
  assert.ok(prompt.includes('El Arcano sin Nombre'));
  assert.ok(prompt.includes('Arcano Mayor sin número'));
  assert.ok(prompt.includes('iconografía de Marsella'));
  assert.ok(prompt.includes('numerología del grado'));
  assert.ok(!prompt.includes('Rider-Waite-Smith'));
});