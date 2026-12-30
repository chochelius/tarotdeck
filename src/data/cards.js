export const SUITS = {
  wands: { name: 'Bastos', element: 'Fuego', domain: 'la acción, la creatividad y la pasión' },
  cups: { name: 'Copas', element: 'Agua', domain: 'las emociones, los vínculos y la intuición' },
  swords: { name: 'Espadas', element: 'Aire', domain: 'la mente, la verdad y el conflicto' },
  pentacles: { name: 'Oros', element: 'Tierra', domain: 'lo material, el trabajo y la salud' },
};

export const RANK_NAMES = ['', 'As', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Sota', 'Caballero', 'Reina', 'Rey'];

function major(number, id, name, up, rev, kwUp, kwRev, t) {
  return { id, name, arcana: 'major', number, suit: null, meaning: { up, rev }, kw: { up: kwUp, rev: kwRev }, t };
}

const MAJORS = [
  major(0, 'fool', 'El Loco',
    'Comienzos espontáneos, fe en el camino y libertad para aventurarse sin miedo.',
    'Imprudencia, riesgos innecesarios o miedo a dar el primer paso.',
    ['inicio', 'libertad', 'espontaneidad'], ['imprudencia', 'bloqueo', 'ingenuidad'], [1, -1]),
  major(1, 'magician', 'El Mago',
    'Poder personal, recursos disponibles y capacidad de manifestar lo que deseas.',
    'Talento desperdiciado, manipulación o falta de dirección.',
    ['voluntad', 'recursos', 'manifestación'], ['manipulación', 'dispersión', 'bloqueo'], [2, -1]),
  major(2, 'high-priestess', 'La Sacerdotisa',
    'Intuición, sabiduría interior y conocimiento que aún no se revela.',
    'Secretos, desconexión de la intuición o información oculta.',
    ['intuición', 'misterio', 'sabiduría'], ['secretos', 'desconexión', 'silencio'], [1, -1]),
  major(3, 'empress', 'La Emperatriz',
    'Abundancia, fertilidad, creatividad y cuidado que hace crecer.',
    'Dependencia, estancamiento creativo o descuido de uno mismo.',
    ['abundancia', 'creatividad', 'nutrir'], ['dependencia', 'estancamiento', 'descuido'], [2, -1]),
  major(4, 'emperor', 'El Emperador',
    'Estructura, autoridad, estabilidad y liderazgo con orden.',
    'Rigidez, control excesivo o falta de disciplina.',
    ['estructura', 'autoridad', 'estabilidad'], ['rigidez', 'control', 'desorden'], [1, -1]),
  major(5, 'hierophant', 'El Hierofante',
    'Tradición, aprendizaje formal, guía espiritual y pertenencia.',
    'Dogma, rebeldía o cuestionamiento de las normas establecidas.',
    ['tradición', 'aprendizaje', 'guía'], ['dogma', 'rebeldía', 'ruptura'], [1, -1]),
  major(6, 'lovers', 'Los Enamorados',
    'Unión, elección importante del corazón y alineación de valores.',
    'Desequilibrio, decisión difícil o desarmonía en los vínculos.',
    ['unión', 'elección', 'valores'], ['desequilibrio', 'duda', 'desarmonía'], [2, -1]),
  major(7, 'chariot', 'El Carro',
    'Determinación, victoria por voluntad y avance con dirección clara.',
    'Falta de rumbo, agresividad o fuerzas que tiran en direcciones opuestas.',
    ['determinación', 'victoria', 'avance'], ['descontrol', 'rumbo perdido', 'freno'], [2, -1]),
  major(8, 'strength', 'La Fuerza',
    'Coraje sereno, compasión y dominio suave de los instintos.',
    'Duda, inseguridad o fuerza bruta mal canalizada.',
    ['coraje', 'compasión', 'dominio'], ['inseguridad', 'duda', 'impulso'], [2, -1]),
  major(9, 'hermit', 'El Ermitaño',
    'Introspección, búsqueda de verdad y pausa para encontrar tu propia luz.',
    'Aislamiento, soledad no deseada o rechazo a la guía.',
    ['introspección', 'búsqueda', 'pausa'], ['aislamiento', 'soledad', 'rechazo'], [0, -1]),
  major(10, 'wheel', 'La Rueda de la Fortuna',
    'Ciclos, cambio de suerte y un giro favorable del destino.',
    'Mala racha, resistencia al cambio o ciclos que se repiten.',
    ['ciclos', 'cambio', 'destino'], ['mala racha', 'resistencia', 'repetición'], [2, -1]),
  major(11, 'justice', 'La Justicia',
    'Equilibrio, verdad, causa y efecto; decisiones justas y claras.',
    'Injusticia, deshonestidad o falta de responsabilidad.',
    ['equilibrio', 'verdad', 'causa-efecto'], ['injusticia', 'evasión', 'desequilibrio'], [1, -2]),
  major(12, 'hanged-man', 'El Colgado',
    'Pausa voluntaria, nueva perspectiva y soltar para poder avanzar.',
    'Estancamiento, sacrificio inútil o resistencia a soltar.',
    ['pausa', 'perspectiva', 'entrega'], ['estancamiento', 'sacrificio', 'resistencia'], [0, -1]),
  major(13, 'death', 'La Muerte',
    'Transformación profunda, un final necesario y el renacimiento que sigue.',
    'Miedo al cambio, apego o una transformación estancada.',
    ['transformación', 'final', 'renacer'], ['apego', 'miedo', 'estancamiento'], [0, -1]),
  major(14, 'temperance', 'La Templanza',
    'Equilibrio, paciencia, alquimia interior y moderación.',
    'Excesos, desequilibrio o impaciencia por resultados.',
    ['equilibrio', 'paciencia', 'alquimia'], ['exceso', 'impaciencia', 'desajuste'], [2, -1]),
  major(15, 'devil', 'El Diablo',
    'Ataduras, tentación, la sombra y patrones que esclavizan.',
    'Liberación, romper cadenas y recuperar el poder propio.',
    ['ataduras', 'tentación', 'sombra'], ['liberación', 'ruptura', 'despertar'], [-2, 1]),
  major(16, 'tower', 'La Torre',
    'Ruptura súbita, revelación y estructuras que caen para liberar.',
    'Miedo al desastre, crisis evitada o cambio resistido.',
    ['ruptura', 'revelación', 'liberación'], ['miedo', 'crisis', 'resistencia'], [-2, -1]),
  major(17, 'star', 'La Estrella',
    'Esperanza, renovación, fe y una sanación tranquila.',
    'Desánimo, desconexión o fe perdida temporalmente.',
    ['esperanza', 'renovación', 'fe'], ['desánimo', 'desconexión', 'duda'], [2, -1]),
  major(18, 'moon', 'La Luna',
    'Ilusión, intuición profunda, sueños y lo que aún no se ve claro.',
    'Confusión que se disipa, miedos liberados o un engaño revelado.',
    ['ilusión', 'intuición', 'sueños'], ['claridad', 'miedos fuera', 'engaño visto'], [-1, 0]),
  major(19, 'sun', 'El Sol',
    'Éxito, vitalidad, alegría y claridad radiante.',
    'Optimismo excesivo, alegría apagada o éxito retrasado.',
    ['éxito', 'vitalidad', 'alegría'], ['exceso', 'apatía', 'retraso'], [2, 0]),
  major(20, 'judgement', 'El Juicio',
    'Despertar, renacimiento, una llamada interior y el balance de vida.',
    'Autocrítica dura, duda o una llamada ignorada.',
    ['despertar', 'renacer', 'llamada'], ['autocrítica', 'duda', 'evasión'], [1, -1]),
  major(21, 'world', 'El Mundo',
    'Culminación, logro, integración y el cierre de un ciclo.',
    'Cierre incompleto, atajos o falta de culminación.',
    ['culminación', 'logro', 'integración'], ['incompleto', 'atajos', 'cierre pendiente'], [2, -1]),
];

// [up, rev, kwUp, kwRev, tonoUp, tonoRev] — orden: As..10, Sota, Caballero, Reina, Rey
const MINOR_DATA = {
  wands: [
    ['Chispa creativa, un nuevo proyecto y energía que inicia.', 'Falsos comienzos, falta de chispa o energía dispersa.', ['chispa', 'inicio', 'potencial'], ['falso inicio', 'apatía', 'dispersión'], [2, -1]],
    ['Planificación, visión de futuro y la decisión de expandirse.', 'Miedo a lo desconocido y planes que se quedan cortos.', ['planificación', 'visión', 'decisión'], ['miedo', 'limitación', 'indecisión'], [1, -1]],
    ['Expansión, previsión y progreso: tus barcos están llegando.', 'Retrasos y obstáculos en la expansión.', ['expansión', 'progreso', 'previsión'], ['retraso', 'obstáculo', 'cortoplacismo'], [2, -1]],
    ['Celebración, hogar estable y una comunidad que festeja.', 'Inestabilidad doméstica o celebración aplazada.', ['celebración', 'hogar', 'comunidad'], ['inestabilidad', 'tensión', 'aplazamiento'], [2, 0]],
    ['Competencia, conflicto de egos y tensión creativa.', 'Conflicto evitado, acuerdos o competencia interna.', ['competencia', 'tensión', 'debate'], ['acuerdo', 'evasión', 'conflicto interno'], [-1, 0]],
    ['Victoria, reconocimiento público y avance triunfal.', 'Orgullo herido o reconocimiento negado.', ['victoria', 'reconocimiento', 'éxito'], ['orgullo', 'derrota', 'anonimato'], [2, -1]],
    ['Defensa de tu posición y perseverancia ante los desafíos.', 'Agotamiento, rendirse o sentirse superado.', ['defensa', 'perseverancia', 'valor'], ['agotamiento', 'rendición', 'presión'], [1, -1]],
    ['Rapidez, noticias que llegan y movimiento acelerado.', 'Retrasos, frustración y energía dispersa.', ['rapidez', 'noticias', 'movimiento'], ['retraso', 'frustración', 'freno'], [1, -1]],
    ['Resiliencia, la última prueba y fuerza para persistir.', 'Paranoia, agotamiento y defensas excesivas.', ['resiliencia', 'persistencia', 'última prueba'], ['paranoia', 'agotamiento', 'defensiva'], [1, -1]],
    ['Carga pesada: responsabilidades que pesan pero se cumplen.', 'Soltar cargas, delegar o colapso por exceso.', ['responsabilidad', 'carga', 'esfuerzo'], ['soltar', 'delegar', 'colapso'], [-1, 0]],
    ['Entusiasmo, noticias creativas y espíritu explorador.', 'Inmadurez, proyectos sin seguimiento o malas noticias.', ['entusiasmo', 'exploración', 'noticias'], ['inmadurez', 'abandono', 'malas noticias'], [1, -1]],
    ['Pasión en movimiento, aventura y acción audaz.', 'Impulsividad, dispersión y energía sin dirección.', ['pasión', 'aventura', 'audacia'], ['impulsividad', 'dispersión', 'prisa'], [1, -1]],
    ['Carisma, confianza y una calidez que lidera e inspira.', 'Celos, inseguridad o exigencia excesiva.', ['carisma', 'confianza', 'calidez'], ['celos', 'inseguridad', 'exigencia'], [2, -1]],
    ['Liderazgo visionario, honor y capacidad de dirigir empresas.', 'Autoritarismo, impulsividad y expectativas irreales.', ['liderazgo', 'visión', 'honor'], ['autoritarismo', 'impulsividad', 'exceso'], [2, -1]],
  ],
  cups: [
    ['Nuevo amor, apertura emocional y compasión que fluye.', 'Emociones bloqueadas o amor propio descuidado.', ['amor nuevo', 'apertura', 'compasión'], ['bloqueo', 'vacío', 'descuido'], [2, -1]],
    ['Unión, atracción mutua y un vínculo que nace.', 'Desequilibrio, ruptura o comunicación fallida.', ['unión', 'atracción', 'vínculo'], ['ruptura', 'desequilibrio', 'distancia'], [2, -1]],
    ['Amistad, celebración compartida y comunidad.', 'Excesos sociales, chismes o amistad tensa.', ['amistad', 'celebración', 'apoyo'], ['exceso', 'chisme', 'tensión'], [2, -1]],
    ['Apatía, contemplación y una oportunidad ignorada.', 'Nueva motivación y aceptar la oferta.', ['apatía', 'contemplación', 'tedio'], ['motivación', 'apertura', 'aceptación'], [0, 1]],
    ['Pérdida, duelo y foco en lo que se derramó.', 'Aceptación, perdón y mirar lo que aún queda.', ['pérdida', 'duelo', 'arrepentimiento'], ['aceptación', 'perdón', 'seguir'], [-1, 1]],
    ['Nostalgia, recuerdos dulces y reencuentros.', 'Vivir en el pasado o dificultad para soltar la infancia.', ['nostalgia', 'recuerdos', 'inocencia'], ['pasado', 'apego', 'madurar'], [1, -1]],
    ['Opciones, fantasía e ilusión: elegir con claridad.', 'Claridad tras la ilusión y una decisión tomada.', ['opciones', 'fantasía', 'ilusión'], ['claridad', 'decisión', 'realismo'], [0, 1]],
    ['Abandonar lo conocido para buscar un sentido más profundo.', 'Miedo a irse, volver o estancamiento.', ['partida', 'búsqueda', 'valor'], ['miedo', 'regreso', 'estancamiento'], [0, -1]],
    ['Satisfacción, un deseo cumplido y bienestar.', 'Insatisfacción, materialismo o un deseo vacío.', ['satisfacción', 'deseo cumplido', 'bienestar'], ['insatisfacción', 'vacío', 'exceso'], [2, -1]],
    ['Armonía familiar, felicidad plena y hogar.', 'Desconexión familiar o valores en conflicto.', ['armonía', 'familia', 'plenitud'], ['desconexión', 'conflicto', 'ideal roto'], [2, -1]],
    ['Sensibilidad, un mensaje emocional e intuición creativa.', 'Inmadurez emocional o inseguridad afectiva.', ['sensibilidad', 'mensaje', 'intuición'], ['inmadurez', 'inseguridad', 'capricho'], [1, -1]],
    ['Romance, una propuesta del corazón y seguir la intuición.', 'Idealización, promesas vacías o volatilidad.', ['romance', 'propuesta', 'idealismo'], ['idealización', 'promesas vacías', 'volatilidad'], [1, -1]],
    ['Empatía, intuición profunda y cuidado emocional.', 'Dependencia emocional o desbordamiento afectivo.', ['empatía', 'intuición', 'cuidado'], ['dependencia', 'desborde', 'confusión'], [2, -1]],
    ['Maestría emocional, diplomacia y una calma que sostiene.', 'Manipulación emocional, frialdad o represión.', ['maestría', 'diplomacia', 'calma'], ['manipulación', 'frialdad', 'represión'], [2, -1]],
  ],
  swords: [
    ['Claridad mental, verdad y una nueva idea que corta.', 'Confusión, brutalidad verbal o una idea mal enfocada.', ['claridad', 'verdad', 'idea'], ['confusión', 'crueldad', 'caos'], [2, -1]],
    ['Decisión difícil, empate y un bloqueo temporal.', 'Decisión tomada e información revelada.', ['indecisión', 'equilibrio', 'bloqueo'], ['decisión', 'verdad vista', 'movimiento'], [0, 0]],
    ['Dolor, ruptura y una verdad que hiere pero libera.', 'Sanación, perdón y un dolor que se libera.', ['dolor', 'ruptura', 'verdad'], ['sanación', 'perdón', 'liberación'], [-2, 1]],
    ['Descanso, recuperación y una pausa necesaria.', 'Agotamiento, inquietud o descanso forzado.', ['descanso', 'recuperación', 'pausa'], ['agotamiento', 'inquietud', 'burnout'], [1, -1]],
    ['Conflicto, victoria pírrica y tensión con otros.', 'Reconciliación y una tensión que cede.', ['conflicto', 'derrota', 'tensión'], ['reconciliación', 'tregua', 'ceder'], [-1, 1]],
    ['Transición, dejar atrás y viajar hacia aguas más calmas.', 'Resistencia al cambio y equipaje emocional.', ['transición', 'partida', 'alivio'], ['resistencia', 'equipaje', 'volver'], [0, -1]],
    ['Estrategia, sigilo y actuar con astucia.', 'Engaño revelado, confesión o estrategia fallida.', ['estrategia', 'astucia', 'sigilo'], ['engaño visto', 'confesión', 'fracaso'], [-1, 0]],
    ['Limitación autoimpuesta y sentirse atrapado.', 'Liberación, nueva perspectiva y soltar creencias.', ['limitación', 'prisión mental', 'victimismo'], ['liberación', 'perspectiva', 'salida'], [-1, 1]],
    ['Ansiedad, pesadillas y preocupación nocturna.', 'Esperanza y salir de la angustia.', ['ansiedad', 'pesadillas', 'culpa'], ['esperanza', 'alivio', 'ayuda'], [-2, 1]],
    ['Final doloroso, tocar fondo y un cierre inevitable.', 'Recuperación: lo peor ya pasó.', ['final', 'fondo', 'cierre'], ['recuperación', 'renacer', 'seguir'], [-2, 1]],
    ['Curiosidad, vigilancia y nuevas ideas ágiles.', 'Chismes, espionaje o palabras hirientes.', ['curiosidad', 'agilidad', 'vigilancia'], ['chisme', 'espionaje', 'hiriente'], [1, -1]],
    ['Ambición, acción rápida y una mente decidida.', 'Impulsividad y agresividad verbal.', ['ambición', 'rapidez', 'decisión'], ['impulsividad', 'agresividad', 'imprudencia'], [1, -1]],
    ['Independencia, percepción clara y límites sanos.', 'Frialdad, amargura o aislamiento.', ['independencia', 'claridad', 'límites'], ['frialdad', 'amargura', 'aislamiento'], [2, -1]],
    ['Autoridad intelectual, verdad y juicio claro.', 'Manipulación mental o abuso de poder.', ['autoridad', 'verdad', 'juicio'], ['manipulación', 'abuso', 'tiranía'], [2, -2]],
  ],
  pentacles: [
    ['Oportunidad material y prosperidad que comienza.', 'Oportunidad perdida o planificación pobre.', ['oportunidad', 'prosperidad', 'semilla'], ['pérdida', 'imprevisión', 'ocasión ida'], [2, -1]],
    ['Equilibrio, malabares y adaptación flexible.', 'Desorganización y sobrecarga financiera.', ['equilibrio', 'adaptación', 'flujo'], ['desorganización', 'sobrecarga', 'desajuste'], [0, -1]],
    ['Trabajo en equipo, maestría y colaboración.', 'Falta de cooperación o trabajo mediocre.', ['equipo', 'maestría', 'colaboración'], ['desunión', 'mediocridad', 'roce'], [2, -1]],
    ['Seguridad, ahorro y control de los recursos.', 'Avaricia, miedo a la escasez o necesidad de soltar.', ['seguridad', 'ahorro', 'control'], ['avaricia', 'miedo', 'apego'], [1, -1]],
    ['Dificultad material, exclusión y tiempos duros.', 'Recuperación y ayuda que llega.', ['escasez', 'exclusión', 'crisis'], ['recuperación', 'ayuda', 'salida'], [-2, 1]],
    ['Generosidad y equilibrio entre dar y recibir.', 'Deudas, desequilibrio o caridad con condiciones.', ['generosidad', 'dar', 'recibir'], ['deuda', 'desequilibrio', 'condición'], [2, -1]],
    ['Paciencia, evaluación y una cosecha a largo plazo.', 'Impaciencia y resultados escasos.', ['paciencia', 'evaluación', 'cosecha'], ['impaciencia', 'escasez', 'duda'], [1, -1]],
    ['Dedicación, maestría y trabajo detallado.', 'Perfeccionismo o trabajo sin sentido.', ['dedicación', 'maestría', 'detalle'], ['perfeccionismo', 'rutina vacía', 'desgano'], [2, -1]],
    ['Abundancia, independencia y lujo ganado con esfuerzo.', 'Exceso de trabajo o dependencia material.', ['abundancia', 'independencia', 'lujo'], ['exceso', 'dependencia', 'apariencia'], [2, -1]],
    ['Legado, riqueza familiar y estabilidad duradera.', 'Disputas familiares o inestabilidad financiera.', ['legado', 'familia', 'estabilidad'], ['disputa', 'inestabilidad', 'ruptura'], [2, -1]],
    ['Estudio, nuevas oportunidades y ambición práctica.', 'Procrastinación y planes sin acción.', ['estudio', 'oportunidad', 'ambición'], ['procrastinación', 'plan vacío', 'pereza'], [1, -1]],
    ['Constancia, rutina productiva y fiabilidad.', 'Estancamiento, pereza o terquedad.', ['constancia', 'fiabilidad', 'método'], ['estancamiento', 'pereza', 'terquedad'], [1, -1]],
    ['Nutrición práctica, hogar próspero y cuidado tangible.', 'Descuido propio o desequilibrio trabajo-hogar.', ['nutrición', 'hogar', 'practicidad'], ['descuido', 'desequilibrio', 'agobio'], [2, -1]],
    ['Éxito material, disciplina y abundancia consolidada.', 'Materialismo u obsesión por el estatus.', ['éxito', 'disciplina', 'abundancia'], ['materialismo', 'estatus', 'obsesión'], [2, -1]],
  ],
};

const MINORS = Object.entries(MINOR_DATA).flatMap(([suit, rows]) =>
  rows.map(([up, rev, kwUp, kwRev, t], i) => {
    const number = i + 1;
    return {
      id: `${suit}-${number}`,
      name: `${RANK_NAMES[number]} de ${SUITS[suit].name}`,
      arcana: 'minor',
      number,
      suit,
      meaning: { up, rev },
      kw: { up: kwUp, rev: kwRev },
      t,
    };
  }),
);

export const CARDS = [...MAJORS, ...MINORS];
export const CARDS_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

export const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

export const DECKS = [
  {
    id: 'svg',
    name: 'SVG minimalista',
    shortName: 'SVG',
    tradition: 'rws',
    imagesDir: null,
    description: 'Cartas vectoriales ligeras · tradición Rider-Waite-Smith.',
  },
  {
    id: 'rws',
    name: 'Rider-Waite-Smith',
    shortName: 'Rider-Waite',
    tradition: 'rws',
    imagesDir: 'cards',
    description: 'Ilustraciones clásicas de 1909 (se descargan al usarlas).',
  },
  {
    id: 'marseille',
    name: 'Tarot de Marsella',
    shortName: 'Marsella',
    tradition: 'marseille',
    imagesDir: 'cards-marseille',
    description: 'Jean Dodal (1701): VIII La Justicia, XI La Fuerza, nombres clásicos y lectura simbólica.',
  },
];

export const DECKS_BY_ID = Object.fromEntries(DECKS.map((d) => [d.id, d]));

export const MARSEILLE_OVERRIDES = {
  fool: { name: 'El Loco', number: 0, unnumbered: true },
  'high-priestess': { name: 'La Papisa' },
  hierophant: { name: 'El Papa' },
  lovers: { name: 'El Enamorado' },
  justice: { name: 'La Justicia', number: 8 },
  strength: { name: 'La Fuerza', number: 11 },
  death: { name: 'El Arcano sin Nombre' },
  tower: { name: 'La Casa Dios' },
};

export function isMarseille(deckId) {
  return DECKS_BY_ID[deckId]?.tradition === 'marseille';
}

export function cardForDeck(cardOrId, deckId = 'svg') {
  const card = typeof cardOrId === 'string' ? CARDS_BY_ID[cardOrId] : cardOrId;
  if (!card || !isMarseille(deckId)) return card;
  const ov = MARSEILLE_OVERRIDES[card.id];
  return ov ? { ...card, ...ov } : card;
}