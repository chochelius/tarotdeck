import { CARDS_BY_ID, SUITS, ROMAN, isMarseille, cardForDeck } from '../data/cards.js';
import { SPREADS_BY_ID, getVariant } from '../data/spreads.js';

export const TOPICS = [
  { id: 'general', name: 'General' },
  { id: 'amor', name: 'Amor' },
  { id: 'trabajo', name: 'Trabajo' },
  { id: 'dinero', name: 'Dinero' },
  { id: 'espiritu', name: 'Espiritualidad' },
];

const FRAMING = {
  general: {
    major: 'Como Arcano Mayor, marca una fuerza de fondo importante en tu momento.',
    wands: 'Su elemento fuego tiñe la respuesta de acción, iniciativa y energía vital.',
    cups: 'Su elemento agua tiñe la respuesta de emoción, intuición y vínculos.',
    swords: 'Su elemento aire tiñe la respuesta de pensamiento, palabra y verdad.',
    pentacles: 'Su elemento tierra tiñe la respuesta de lo práctico, tangible y cotidiano.',
  },
  amor: {
    major: 'En el amor, señala un momento significativo del vínculo, más allá de lo cotidiano.',
    wands: 'En el amor, habla de pasión, química e iniciativa en el vínculo.',
    cups: 'En el amor, habla directamente del corazón: sentimientos y apertura emocional.',
    swords: 'En el amor, pide comunicación clara, verdad y acuerdos honestos.',
    pentacles: 'En el amor, apunta a la estabilidad, el compromiso y la construcción diaria.',
  },
  trabajo: {
    major: 'En el trabajo, marca un giro o una lección de fondo en tu camino profesional.',
    wands: 'En el trabajo, habla de proyectos, iniciativa y energía creativa.',
    cups: 'En el trabajo, habla del clima emocional, los equipos y la vocación.',
    swords: 'En el trabajo, habla de ideas, estrategia, contratos y comunicación.',
    pentacles: 'En el trabajo, habla de resultados tangibles, esfuerzo y reconocimiento material.',
  },
  dinero: {
    major: 'En lo económico, marca una fuerza de fondo: revisa tu relación con la seguridad.',
    wands: 'En lo económico, habla de iniciativa y proyectos que pueden generar ingresos.',
    cups: 'En lo económico, habla de decisiones tomadas desde el deseo más que desde la razón.',
    swords: 'En lo económico, pide análisis frío, información y contratos claros.',
    pentacles: 'En lo económico, habla directamente de recursos, ahorro y prosperidad.',
  },
  espiritu: {
    major: 'En el plano espiritual, es una lección del alma: una fuerza que te está moldeando.',
    wands: 'En el plano espiritual, habla de tu fuego interior, propósito y voluntad.',
    cups: 'En el plano espiritual, habla de intuición, apertura y vida emocional profunda.',
    swords: 'En el plano espiritual, habla de discernimiento, verdad y desapego mental.',
    pentacles: 'En el plano espiritual, habla de encarnar la práctica: cuerpo, hábitos y tierra.',
  },
};

export function positionsOf(reading) {
  const spread = SPREADS_BY_ID[reading.spreadId];
  return getVariant(spread, reading.variantId).positions;
}

export function positionOf(reading, key) {
  return positionsOf(reading).find((p) => p.key === key);
}

export function toneOf(cardId, reversed) {
  return CARDS_BY_ID[cardId].t[reversed ? 1 : 0];
}

export function interpretCard(cardId, reversed, position, topic, deckId = 'svg') {
  const card = cardForDeck(cardId, deckId);
  const meaning = card.meaning[reversed ? 'rev' : 'up'];
  const lens = FRAMING[topic]?.[card.arcana === 'major' ? 'major' : card.suit] ?? '';
  return { card, reversed, position, meaning, lens, keywords: card.kw[reversed ? 'rev' : 'up'] };
}

export function interpretClarifier(cardId, reversed, deckId = 'svg') {
  const card = cardForDeck(cardId, deckId);
  return { card, reversed, meaning: card.meaning[reversed ? 'rev' : 'up'] };
}

function entryAt(reading, key) {
  return reading.cards.find((c) => c.positionKey === key);
}

export function synthesize(reading) {
  const insights = [];
  const entries = reading.cards;
  const n = entries.length;
  const tones = entries.map((e) => toneOf(e.cardId, e.reversed));
  const sum = tones.reduce((a, b) => a + b, 0);
  const avg = sum / n;

  if (reading.spreadId === 'daily') {
    insights.push(avg > 0
      ? 'La energía del día te acompaña: aprovéchala para avanzar en lo que importa.'
      : avg < 0
        ? 'El día pide prudencia: no fuerces resultados y cuida tu energía.'
        : 'Día de matices: observa antes de actuar y elige conscientemente tu foco.');
    return insights;
  }

  if (avg >= 0.8) insights.push('El clima general de la tirada es favorable: las cartas apoyan tu dirección actual.');
  else if (avg <= -0.5) insights.push('El clima general pide cautela: hay tensiones que atender antes de forzar avances.');
  else insights.push('El clima general es mixto: hay apoyos y desafíos conviviendo; la clave está en cómo los integras.');

  const majors = entries.filter((e) => CARDS_BY_ID[e.cardId].arcana === 'major').length;
  if (!reading.majorsOnly && n >= 3 && majors / n >= 0.4) {
    insights.push(`Predominan los Arcanos Mayores (${majors} de ${n}): fuerzas grandes y lecciones de fondo marcan este momento, más allá de tu control cotidiano.`);
  }

  const suitCount = {};
  for (const e of entries) {
    const s = CARDS_BY_ID[e.cardId].suit;
    if (s) suitCount[s] = (suitCount[s] ?? 0) + 1;
  }
  const sortedSuits = Object.entries(suitCount).sort((a, b) => b[1] - a[1]);
  if (sortedSuits.length > 0 && sortedSuits[0][1] >= 2) {
    const maxCount = sortedSuits[0][1];
    const tied = sortedSuits.filter(([, count]) => count === maxCount);
    if (tied.length === 1) {
      const suit = SUITS[tied[0][0]];
      insights.push(`Palo dominante: ${suit.name} (${suit.element}). El tono elemental de la respuesta gira en torno a ${suit.domain}.`);
    } else {
      const names = tied.map(([k]) => `${SUITS[k].name} (${SUITS[k].element})`).join(' y ');
      insights.push(`Equilibrio entre palos dominantes: ${names} comparten peso (${maxCount} cartas cada uno).`);
    }
  }

  const revCount = entries.filter((e) => e.reversed).length;
  if (n >= 3 && revCount / n >= 0.4) {
    insights.push(`Muchas cartas invertidas (${revCount} de ${n}): energía bloqueada, interiorizada o en revisión. No es un "no": es un "todavía no así".`);
  }

  const t = (key) => {
    const e = entryAt(reading, key);
    return e ? toneOf(e.cardId, e.reversed) : 0;
  };

  if (reading.spreadId === 'celtic') {
    if (t('p5') > 0 && t('p10') > 0) insights.push('Tu meta (5) y el resultado (10) apuntan en la misma dirección: lo que buscas es alcanzable por tu curso actual.');
    else if (t('p5') * t('p10') < 0) insights.push('Tu meta (5) y el resultado (10) apuntan en direcciones distintas: revisa el consejo (7) para realinear el rumbo.');
    if (t('p4') * t('p10') < 0) insights.push('El futuro próximo (4) y el resultado (10) difieren: lo que viene en semanas no es el final del camino; hay un giro después.');
    const e6 = entryAt(reading, 'p6');
    const e9 = entryAt(reading, 'p9');
    if (e6?.reversed || e9?.reversed) insights.push('Lo subconsciente (6) o las esperanzas/miedos (9) aparecen invertidos: hay impulsores que aún no reconoces; obsérvalos sin juicio.');
  }

  if (reading.spreadId === 'relationship') {
    const a = entryAt(reading, 'p1');
    const b = entryAt(reading, 'p2');
    if (a && b) {
      const ta = toneOf(a.cardId, a.reversed);
      const tb = toneOf(b.cardId, b.reversed);
      if (ta > 0 && tb > 0) insights.push('Ambas partes (1 y 2) llegan con energía favorable: el vínculo tiene viento a favor desde los dos lados.');
      else if (ta * tb < 0) insights.push('Tú (1) y la otra persona (2) están en tonos opuestos: uno empuja y el otro frena; nombrar esa diferencia es el primer paso.');
      const sa = CARDS_BY_ID[a.cardId].suit;
      const sb = CARDS_BY_ID[b.cardId].suit;
      if (sa && sa === sb) insights.push(`Ambas cartas comparten palo (${SUITS[sa].name}): hablan el mismo idioma, aunque sea desde lugares distintos.`);
    }
  }

  if (reading.spreadId === 'decision') {
    const ta = t('p3');
    const tb = t('p5');
    if (ta - tb >= 2) insights.push('El resultado del camino A (3) luce claramente más favorable que el del camino B (5): las cartas inclinan la balanza hacia A.');
    else if (tb - ta >= 2) insights.push('El resultado del camino B (5) luce claramente más favorable que el del camino A (3): las cartas inclinan la balanza hacia B.');
    else insights.push('Ambos caminos (3 y 5) tienen un tono similar: la decisión no está en el resultado sino en qué desarrollo (2 y 4) quieres vivir.');
  }

  if (reading.spreadId === 'horseshoe' && t('p7') < 0 && t('p6') > 0) {
    insights.push('El resultado (7) se ve tenso pero el consejo (6) es constructivo: seguir ese consejo es la llave para cambiar el desenlace.');
  }

  if (reading.spreadId === 'three' && reading.variantId === 'ppf') {
    if (t('p3') > t('p1')) insights.push('La línea del tiempo mejora del pasado (1) al futuro (3): la situación evoluciona a tu favor.');
    else if (t('p3') < t('p1')) insights.push('La línea del tiempo pide atención: el futuro (3) marca un tono más tenso que el pasado (1); el presente (2) es donde puedes intervenir.');
  }

  return insights;
}

export function buildAIPrompt(reading) {
  const spread = SPREADS_BY_ID[reading.spreadId];
  const variant = getVariant(spread, reading.variantId);
  const topicName = TOPICS.find((t) => t.id === reading.topic)?.name ?? 'General';
  const positions = positionsOf(reading);
  const marseille = isMarseille(reading.deck);
  const lines = [
    marseille
      ? 'Actúa como una lectora experimentada de Tarot de Marsella, con enfoque simbólico, óptico y reflexivo. Interpreta esta tirada para la persona consultante.'
      : 'Actúa como una lectora de tarot experimentada, con enfoque simbólico y reflexivo. Interpreta esta tirada para la persona consultante.',
    '',
    '## Contexto',
    `- Consultante: ${reading.name || 'anónimo'}`,
    `- Pregunta: ${reading.question ? `«${reading.question}»` : 'sin pregunta específica (tirada general)'}`,
    `- Tema: ${topicName}`,
    `- Tirada: ${spread.name}${variant.name ? ` (${variant.name})` : ''} · ${reading.cards.length} cartas`,
    `- Tradición: ${marseille ? 'Tarot de Marsella (Jean Dodal, 1701 · VIII La Justicia, XI La Fuerza)' : 'Rider-Waite-Smith'}`,
    `- Fecha: ${new Date(reading.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    `- Mazo: ${reading.majorsOnly ? 'solo Arcanos Mayores (22)' : 'completo (78)'} · cartas invertidas: ${reading.reversals ? 'sí' : 'no'}`,
    '',
    '## Cartas por posición',
  ];
  reading.cards.forEach((entry, i) => {
    const p = positions.find((x) => x.key === entry.positionKey);
    const card = cardForDeck(entry.cardId, reading.deck);
    lines.push(`${i + 1}. ${p.label} — ${p.meaning}`);
    lines.push(`   Carta: ${card.name} (${entry.reversed ? 'invertida' : 'derecha'}, ${cardTag(card, marseille)}). Claves: ${card.kw[entry.reversed ? 'rev' : 'up'].join(', ')}.`);
    if (entry.clarifier) {
      const c = cardForDeck(entry.clarifier.cardId, reading.deck);
      lines.push(`   Aclaratoria: ${c.name} (${entry.clarifier.reversed ? 'invertida' : 'derecha'}, ${cardTag(c, marseille)}). Claves: ${c.kw[entry.clarifier.reversed ? 'rev' : 'up'].join(', ')}.`);
    }
  });
  lines.push(
    '',
    '## Instrucciones',
    '1. Abre con una mirada de conjunto (2-3 frases): composición de la tirada (Arcanos Mayores vs Menores, palo dominante si lo hay, proporción de invertidas) y qué nivel de lectura sugiere (movimientos de fondo vs asuntos cotidianos).',
    marseille
      ? '2. Interpreta cada posición conectando la carta con el significado de su posición y con la pregunta: en Arcanos Mayores y cartas de la Corte apóyate en 1-2 detalles concretos de la iconografía de Marsella (posturas, direcciones de mirada, objetos, colores primarios) sin inventar elementos; en los Arcanos Menores numerados (As al 10, no escénicos), construye el sentido combinando la numerología del grado (1 al 10) con la naturaleza del palo (Bastos, Copas, Espadas, Oros).'
      : '2. Interpreta cada posición conectando la carta con el significado de su posición y con la pregunta; ancla cada carta en 1-2 detalles concretos de su ilustración Rider-Waite-Smith (gestos, figuras, colores) sin inventar elementos.',
    '3. Lee las invertidas como energía bloqueada, interiorizada o en revisión que empieza a destrabarse, no como cartas "malas" ni mal presagio.',
    marseille
      ? '4. Incluye una sección «Entre las cartas» con 2-4 cruces nombrados (miradas que se encuentran o se dan la espalda, tensión, apoyo, llave del nudo), por ejemplo impulso vs pausa o meta vs resultado.'
      : '4. Incluye una sección «Entre las cartas» con 2-4 cruces nombrados (tensión, apoyo, llave del nudo), por ejemplo impulso vs pausa o meta vs resultado.',
    '5. Si hay carta aclaratoria, léela junto a su carta original.',
    '6. Cierra con una sección «Síntesis» de 3 a 5 frases, un consejo práctico y concreto y una pregunta de reflexión para la consultante.',
    '7. Tono cercano y reflexivo, sin fatalismos; deja claro que el tarot es un espejo simbólico para pensar, no una predicción literal ni consejo profesional.',
    '8. Extensión: 80-120 palabras por posición en tiradas de hasta 6 cartas; 50-80 en tiradas de 7 o más. Encabezado por posición con nombre de carta y orientación.',
    '9. Responde en español.',
  );
  return lines.join('\n');
}

function cardTag(card, marseille = false) {
  if (card.arcana === 'major') {
    if (marseille) {
      return card.unnumbered ? 'Arcano Mayor sin número' : `Arcano Mayor ${ROMAN[card.number]}`;
    }
    return `Arcano Mayor ${card.number}`;
  }
  return `${SUITS[card.suit].name} · ${SUITS[card.suit].element}`;
}