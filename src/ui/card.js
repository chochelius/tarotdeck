import { CARDS_BY_ID, SUITS } from '../data/cards.js';
import { SUIT_SYMBOLS, COURT_ICONS, PIP_LAYOUTS, MAJOR_MOTIFS, CARD_BACK } from './motifs.js';

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

function pipMotif(card) {
  const symbol = SUIT_SYMBOLS[card.suit];
  if (card.number === 1) {
    return `<circle r="42" class="motif-ring"/><g transform="scale(2.1)">${symbol}</g>`;
  }
  if (card.number >= 11) {
    return `<g transform="translate(0,-22) scale(1.7)">${COURT_ICONS[card.number]}</g><g transform="translate(0,34) scale(1.25)">${symbol}</g>`;
  }
  return PIP_LAYOUTS[card.number]
    .map(([x, y]) => `<g transform="translate(${x},${y}) scale(0.85)">${symbol}</g>`)
    .join('');
}

export function cardFrontSVG(card) {
  const num = card.arcana === 'major' ? ROMAN[card.number] : String(card.number);
  const sub = card.arcana === 'major' ? 'Arcano Mayor' : `${SUITS[card.suit].name} · ${SUITS[card.suit].element}`;
  const motif = card.arcana === 'major' ? MAJOR_MOTIFS[card.id] : pipMotif(card);
  return `<svg viewBox="0 0 200 340" class="card-svg" aria-hidden="true">
    <rect x="2" y="2" width="196" height="336" rx="12" class="card-bg"/>
    <rect x="10" y="10" width="180" height="320" rx="8" class="card-frame"/>
    <text x="100" y="36" class="card-num">${num}</text>
    <g transform="translate(100,162)" class="card-motif">${motif}</g>
    <text x="100" y="304" class="card-name">${card.name}</text>
    <text x="100" y="322" class="card-sub">${sub}</text>
  </svg>`;
}

export function cardBackSVG() {
  return `<svg viewBox="0 0 200 340" class="card-svg" aria-hidden="true">
    <rect x="2" y="2" width="196" height="336" rx="12" class="card-bg back-bg"/>
    ${CARD_BACK}
  </svg>`;
}

function frontContent(card, images) {
  if (!images) return cardFrontSVG(card);
  const img = document.createElement('img');
  img.className = 'card-img';
  img.loading = 'lazy';
  img.alt = '';
  img.src = `${import.meta.env.BASE_URL}cards/${card.id}.webp`;
  img.addEventListener('error', () => {
    img.replaceWith(htmlToNode(cardFrontSVG(card)));
  }, { once: true });
  return img;
}

function htmlToNode(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function createCardEl(entry, { index = 0, faceUp = false, images = false, label = '', animate = true, onFlip = null } = {}) {
  const card = CARDS_BY_ID[entry.cardId];
  const el = document.createElement('div');
  el.className = 'card3d';
  el.dataset.positionKey = entry.positionKey;
  el.style.setProperty('--deal-delay', `${index * 110}ms`);
  if (!animate) el.classList.add('no-anim');
  if (entry.reversed) el.classList.add('is-reversed');
  if (faceUp) el.classList.add('is-flipped');
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');

  const inner = document.createElement('div');
  inner.className = 'card-inner';
  const back = document.createElement('div');
  back.className = 'card-face card-back';
  back.innerHTML = cardBackSVG();
  const front = document.createElement('div');
  front.className = 'card-face card-front';
  const content = frontContent(card, images);
  if (typeof content === 'string') front.innerHTML = content;
  else front.appendChild(content);
  inner.append(back, front);
  el.appendChild(inner);

  if (label) {
    const tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = label;
    el.appendChild(tag);
  }

  const updateAria = () => {
    const flipped = el.classList.contains('is-flipped');
    el.setAttribute('aria-label', flipped
      ? `${card.name}${entry.reversed ? ', invertida' : ''}. ${label}`
      : `Carta boca abajo. ${label}. Pulsa para revelar.`);
    el.setAttribute('aria-pressed', String(flipped));
  };
  const flip = () => {
    el.classList.toggle('is-flipped');
    updateAria();
    onFlip?.(entry, el.classList.contains('is-flipped'));
  };
  el.addEventListener('click', flip);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    }
  });
  updateAria();
  return el;
}