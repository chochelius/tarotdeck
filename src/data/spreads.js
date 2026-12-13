function pos(key, label, meaning, area) {
  return { key, label, meaning, area };
}

function variant(id, name, positions) {
  return { id, name, positions };
}

export const SPREADS = [
  {
    id: 'daily',
    name: 'Carta del día',
    count: 1,
    description: 'Una carta de guía para tu jornada. Con la misma fecha (y nombre, si lo das) sale la misma carta todo el día.',
    grid: { cols: 1, rows: 1, areas: ['p1'] },
    variants: [variant('default', null, [
      pos('p1', 'Tu carta de hoy', 'La energía y el consejo que acompañan tu jornada.', 'p1'),
    ])],
  },
  {
    id: 'three',
    name: 'Tres cartas',
    count: 3,
    description: 'La tirada clásica y versátil. Elige la variante que mejor encaje con tu pregunta.',
    grid: { cols: 3, rows: 1, areas: ['p1 p2 p3'] },
    variants: [
      variant('ppf', 'Pasado · Presente · Futuro', [
        pos('p1', 'Pasado', 'Lo que condujo a la situación actual.', 'p1'),
        pos('p2', 'Presente', 'Dónde estás ahora y cómo se siente el momento.', 'p2'),
        pos('p3', 'Futuro', 'Hacia dónde se dirige la situación si sigues tu curso.', 'p3'),
      ]),
      variant('soa', 'Situación · Obstáculo · Consejo', [
        pos('p1', 'Situación', 'El corazón del asunto tal como es ahora.', 'p1'),
        pos('p2', 'Obstáculo', 'Lo que bloquea o complica el avance.', 'p2'),
        pos('p3', 'Consejo', 'El enfoque recomendado para superar el obstáculo.', 'p3'),
      ]),
      variant('mbs', 'Mente · Cuerpo · Espíritu', [
        pos('p1', 'Mente', 'Tus pensamientos, creencias y diálogo interno.', 'p1'),
        pos('p2', 'Cuerpo', 'Tu energía física, hábitos y bienestar tangible.', 'p2'),
        pos('p3', 'Espíritu', 'Tu propósito, intuición y conexión profunda.', 'p3'),
      ]),
    ],
  },
  {
    id: 'horseshoe',
    name: 'Herradura',
    count: 7,
    description: 'Un panorama completo de una situación: de dónde viene, qué la rodea y hacia dónde va.',
    grid: {
      cols: 5, rows: 4,
      areas: ['. . p4 . .', 'p3 . . . p5', 'p2 . . . p6', 'p1 . . . p7'],
    },
    variants: [variant('default', null, [
      pos('p1', 'Pasado', 'Eventos e influencias que condujeron a la situación.', 'p1'),
      pos('p2', 'Presente', 'El estado actual del asunto.', 'p2'),
      pos('p3', 'Influencias ocultas', 'Lo que no ves: fuerzas subyacentes y factores desconocidos.', 'p3'),
      pos('p4', 'El consultante', 'Tu actitud, energía y papel en la situación.', 'p4'),
      pos('p5', 'El entorno', 'Personas y circunstancias externas que influyen.', 'p5'),
      pos('p6', 'Consejo', 'El enfoque recomendado para afrontar la situación.', 'p6'),
      pos('p7', 'Resultado', 'Hacia dónde se dirige todo si mantienes tu curso actual.', 'p7'),
    ])],
  },
  {
    id: 'celtic',
    name: 'Cruz Celta',
    count: 10,
    description: 'La tirada más completa: el corazón del asunto, su contexto y la relación entre lo que quieres y lo que vendrá.',
    grid: {
      cols: 5, rows: 4,
      areas: ['. . p5 . p10', '. p3 center p4 p9', '. . p6 . p8', '. . . . p7'],
    },
    variants: [variant('default', null, [
      pos('p1', 'El presente', 'Lo que te ocurre ahora; tu estado y cómo percibes la situación.', 'center'),
      { ...pos('p2', 'El desafío', 'El reto inmediato: lo que, resuelto, facilitaría mucho las cosas.', 'center'), cross: true },
      pos('p3', 'El pasado', 'Los eventos que condujeron a la situación actual.', 'p3'),
      pos('p4', 'El futuro', 'Lo que probablemente ocurrirá en las próximas semanas o meses.', 'p4'),
      pos('p5', 'La meta', 'Tu aspiración consciente o el mejor resultado posible.', 'p5'),
      pos('p6', 'Lo subconsciente', 'La base profunda: sentimientos y tendencias que realmente te impulsan.', 'p6'),
      pos('p7', 'Consejo', 'El enfoque recomendado para afrontar los desafíos actuales.', 'p7'),
      pos('p8', 'Influencias externas', 'Personas, energías o eventos fuera de tu control que afectan el resultado.', 'p8'),
      pos('p9', 'Esperanzas y miedos', 'Lo que esperas y temes a la vez; a menudo son lo mismo.', 'p9'),
      pos('p10', 'Resultado', 'Hacia dónde se dirige la situación si mantienes tu curso de acción.', 'p10'),
    ])],
  },
  {
    id: 'relationship',
    name: 'Relación',
    count: 6,
    description: 'Para mirar un vínculo de pareja, amistad o sociedad: ambas partes y la dinámica entre ellas.',
    grid: { cols: 3, rows: 2, areas: ['p1 p3 p2', 'p4 p5 p6'] },
    variants: [variant('default', null, [
      pos('p1', 'Tú', 'Tu energía, actitud y aportación al vínculo.', 'p1'),
      pos('p2', 'La otra persona', 'Su energía, actitud y momento respecto al vínculo.', 'p2'),
      pos('p3', 'La conexión', 'La dinámica que se crea entre ambos.', 'p3'),
      pos('p4', 'Fortalezas', 'Lo que sostiene y nutre la relación.', 'p4'),
      pos('p5', 'Desafíos', 'Lo que tensiona o pide atención.', 'p5'),
      pos('p6', 'Potencial', 'Hacia dónde puede evolucionar el vínculo.', 'p6'),
    ])],
  },
  {
    id: 'decision',
    name: 'Decisión · Dos caminos',
    count: 7,
    description: 'Cuando dudas entre dos opciones: mira el desarrollo y el resultado probable de cada camino.',
    grid: {
      cols: 3, rows: 4,
      areas: ['. p1 .', 'p2 . p4', 'p3 . p5', 'p6 . p7'],
    },
    variants: [variant('default', null, [
      pos('p1', 'La situación', 'El punto de partida de tu decisión.', 'p1'),
      pos('p2', 'Camino A · desarrollo', 'Cómo se desenvolvería la opción A.', 'p2'),
      pos('p3', 'Camino A · resultado', 'El resultado probable de la opción A.', 'p3'),
      pos('p4', 'Camino B · desarrollo', 'Cómo se desenvolvería la opción B.', 'p4'),
      pos('p5', 'Camino B · resultado', 'El resultado probable de la opción B.', 'p5'),
      pos('p6', 'Qué necesitas saber', 'Un factor oculto o clave para decidir.', 'p6'),
      pos('p7', 'Consejo', 'La orientación final para tu elección.', 'p7'),
    ])],
  },
  {
    id: 'year',
    name: 'Rueda del año',
    count: 12,
    description: 'Doce casas para un panorama de los próximos meses: cada área de la vida recibe su carta.',
    grid: {
      cols: 4, rows: 4,
      areas: ['p1 p2 p3 p4', 'p12 . . p5', 'p11 . . p6', 'p10 p9 p8 p7'],
    },
    variants: [variant('default', null, [
      pos('p1', 'Identidad', 'Tu energía personal y cómo te presentas al mundo.', 'p1'),
      pos('p2', 'Recursos', 'Dinero, posesiones y sentido de seguridad.', 'p2'),
      pos('p3', 'Comunicación', 'Aprendizaje, hermanos y entorno cercano.', 'p3'),
      pos('p4', 'Hogar', 'Raíces, familia y vida privada.', 'p4'),
      pos('p5', 'Creatividad', 'Placer, romance y expresión propia.', 'p5'),
      pos('p6', 'Trabajo y salud', 'Rutinas, servicio y bienestar cotidiano.', 'p6'),
      pos('p7', 'Pareja y sociedades', 'Vínculos uno a uno y acuerdos.', 'p7'),
      pos('p8', 'Transformación', 'Crisis, renacer y recursos compartidos.', 'p8'),
      pos('p9', 'Expansión', 'Viajes, estudios superiores y filosofía.', 'p9'),
      pos('p10', 'Vocación', 'Carrera, reputación y dirección pública.', 'p10'),
      pos('p11', 'Comunidad', 'Amistades, redes y proyectos colectivos.', 'p11'),
      pos('p12', 'Mundo interior', 'Descanso, cierre y lo que se gesta en silencio.', 'p12'),
    ])],
  },
];

export const SPREADS_BY_ID = Object.fromEntries(SPREADS.map((s) => [s.id, s]));

export function getVariant(spread, variantId) {
  return spread.variants.find((v) => v.id === variantId) ?? spread.variants[0];
}