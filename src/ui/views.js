import { DECKS, DECKS_BY_ID, ROMAN, isMarseille } from '../data/cards.js';
import { SPREADS, SPREADS_BY_ID, getVariant } from '../data/spreads.js';
import { TOPICS, positionsOf, interpretCard, interpretClarifier, synthesize, buildAIPrompt } from '../core/interpret.js';
import { createReading, drawClarifier } from '../core/deck.js';
import { createCardEl, cardBackSVG } from './card.js';
import { loadSettings, saveSettings, loadJournal, saveReading, deleteReading } from './storage.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function fmtDate(iso, withTime = false) {
  const d = new Date(iso);
  const opts = { day: 'numeric', month: 'long', year: 'numeric' };
  if (withTime) Object.assign(opts, { hour: '2-digit', minute: '2-digit' });
  return d.toLocaleDateString('es-ES', opts);
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // contexto no seguro o permiso denegado: fallback abajo
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

export function renderSetup(container, { onDraw }) {
  const settings = loadSettings();
  container.innerHTML = `
    <section class="hero">
      <h1>Consulta las cartas</h1>
      <p class="hero-sub">Tiradas personalizadas, interpretadas al momento. Sin cuentas, sin conexión, sin peso.</p>
    </section>
    <form id="setup-form" class="setup">
      <div class="field-row">
        <label class="field">
          <span class="field-label">Tu nombre <em>(opcional)</em></span>
          <input name="name" type="text" maxlength="60" placeholder="¿Quién consulta?" value="${esc(settings.name)}" autocomplete="off">
        </label>
        <label class="field">
          <span class="field-label">Tema de la pregunta</span>
          <select name="topic">
            ${TOPICS.map((t) => `<option value="${t.id}"${t.id === settings.topic ? ' selected' : ''}>${t.name}</option>`).join('')}
          </select>
        </label>
      </div>
      <label class="field">
        <span class="field-label">Tu pregunta <em>(opcional)</em></span>
        <textarea name="question" rows="2" maxlength="300" placeholder="¿Qué quieres mirar con las cartas?"></textarea>
      </label>
      <fieldset class="spread-picker">
        <legend class="field-label">Elige tu tirada</legend>
        <div class="spread-options">
          ${SPREADS.map((s, i) => `
            <label class="spread-option">
              <input class="visually-hidden" type="radio" name="spread" value="${s.id}"${i === 1 ? ' checked' : ''}>
              <span class="spread-card">
                <span class="spread-head"><strong>${s.name}</strong><span class="spread-count">${s.count} ${s.count === 1 ? 'carta' : 'cartas'}</span></span>
                <span class="spread-desc">${s.description}</span>
              </span>
            </label>`).join('')}
        </div>
      </fieldset>
      <label class="field" id="variant-field" hidden>
        <span class="field-label">Variante de tres cartas</span>
        <select name="variant">
          ${SPREADS_BY_ID.three.variants.map((v) => `<option value="${v.id}">${v.name}</option>`).join('')}
        </select>
      </label>
      <fieldset class="deck-picker">
        <legend class="field-label">Mazo e ilustraciones</legend>
        <div class="deck-options">
          ${DECKS.map((d) => `
            <label class="deck-option">
              <input class="visually-hidden" type="radio" name="deck" value="${d.id}"${d.id === settings.deck ? ' checked' : ''}>
              <span class="spread-card">
                <span class="spread-head"><strong>${d.name}</strong></span>
                <span class="spread-desc">${d.description}</span>
              </span>
            </label>`).join('')}
        </div>
      </fieldset>
      <fieldset class="options">
        <legend class="field-label">Opciones</legend>
        <label class="check"><input type="checkbox" name="reversals"${settings.reversals ? ' checked' : ''}><span>Cartas invertidas</span></label>
        <label class="check"><input type="checkbox" name="majorsOnly"${settings.majorsOnly ? ' checked' : ''}><span>Solo Arcanos Mayores (22)</span></label>
      </fieldset>
      <button type="submit" class="btn btn-primary btn-big">Barajar y tirar</button>
    </form>`;

  const form = container.querySelector('#setup-form');
  const variantField = container.querySelector('#variant-field');
  const syncVariant = () => {
    variantField.hidden = form.elements.spread.value !== 'three';
  };
  form.querySelectorAll('input[name="spread"]').forEach((r) => r.addEventListener('change', syncVariant));
  syncVariant();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const next = {
      name: fd.get('name') ?? '',
      topic: fd.get('topic'),
      majorsOnly: fd.get('majorsOnly') === 'on',
      reversals: fd.get('reversals') === 'on',
      deck: DECKS_BY_ID[fd.get('deck')] ? fd.get('deck') : 'svg',
    };
    saveSettings(next);
    const reading = createReading({
      spreadId: fd.get('spread'),
      variantId: fd.get('variant') ?? 'default',
      question: fd.get('question') ?? '',
      topic: next.topic,
      name: next.name,
      deck: next.deck,
      majorsOnly: next.majorsOnly,
      reversals: next.reversals,
    });
    onDraw(reading);
  });
}

function buildBoard(reading, { deck, animate, faceUp, onFlip }) {
  const spread = SPREADS_BY_ID[reading.spreadId];
  const positions = positionsOf(reading);
  const board = document.createElement('div');
  board.className = `spread-board layout-${spread.id}`;
  board.style.gridTemplateColumns = `repeat(${spread.grid.cols}, var(--card-w))`;
  board.style.gridTemplateAreas = spread.grid.areas.map((a) => `"${a}"`).join(' ');

  const cells = new Map();
  const cellOf = (area) => {
    if (!cells.has(area)) {
      const cell = document.createElement('div');
      cell.className = 'board-cell';
      cell.style.gridArea = area;
      if (area === 'center') cell.classList.add('celtic-center');
      board.appendChild(cell);
      cells.set(area, cell);
    }
    return cells.get(area);
  };

  reading.cards.forEach((entry, i) => {
    const position = positions.find((p) => p.key === entry.positionKey);
    const el = createCardEl(entry, {
      index: i,
      faceUp,
      deck,
      animate,
      label: `${i + 1} · ${position.label}`,
      onFlip,
    });
    if (position.cross) el.classList.add('is-cross');
    cellOf(position.area).appendChild(el);
  });
  return board;
}

function cardDisplayName(card, deckId) {
  if (card.arcana === 'major' && isMarseille(deckId)) {
    return card.unnumbered ? card.name : `${ROMAN[card.number]} · ${card.name}`;
  }
  return card.name;
}

function interpItemHTML(reading, entry, index, deckId) {
  const position = positionsOf(reading).find((p) => p.key === entry.positionKey);
  const { card, reversed, meaning, lens, keywords } = interpretCard(entry.cardId, entry.reversed, position, reading.topic, deckId);
  let clarifierHTML = '';
  if (entry.clarifier) {
    const c = interpretClarifier(entry.clarifier.cardId, entry.clarifier.reversed, deckId);
    clarifierHTML = `
      <div class="clarifier">
        <span class="clarifier-title">Aclaratoria · ${esc(cardDisplayName(c.card, deckId))}${c.reversed ? ' (invertida)' : ''}</span>
        <p>${esc(c.meaning)}</p>
      </div>`;
  }
  return `
    <article class="interp-item" data-position-key="${entry.positionKey}">
      <header class="interp-head">
        <span class="interp-pos">${index + 1} · ${esc(position.label)}</span>
        <span class="interp-card${reversed ? ' is-rev' : ''}">${esc(cardDisplayName(card, deckId))}${reversed ? ' ⟲ invertida' : ''}</span>
      </header>
      <p class="interp-kw">${keywords.map(esc).join(' · ')}</p>
      <p class="interp-text">${esc(meaning)} ${esc(lens)}</p>
      ${clarifierHTML}
      ${entry.clarifier ? '' : `<button type="button" class="btn btn-ghost clarify-btn" data-position-key="${entry.positionKey}">+ Carta aclaratoria</button>`}
    </article>`;
}

export function renderReading(container, reading, { review = false, onNew }) {
  const settings = loadSettings();
  const deckId = DECKS_BY_ID[reading.deck] ? reading.deck : (settings.deck === 'rws' ? 'rws' : 'svg');
  const deckInfo = DECKS_BY_ID[deckId];
  const spread = SPREADS_BY_ID[reading.spreadId];
  const variant = getVariant(spread, reading.variantId);
  const topicName = TOPICS.find((t) => t.id === reading.topic)?.name ?? 'General';

  container.innerHTML = `
    <section class="reading-head">
      <div>
        <h1>${esc(spread.name)}${variant.name ? ` · ${esc(variant.name)}` : ''}</h1>
        <p class="reading-meta">${fmtDate(reading.date, true)} · ${esc(topicName)}${reading.name ? ` · ${esc(reading.name)}` : ''}${isMarseille(deckId) ? ` · ${esc(deckInfo.name)}` : ''}${reading.majorsOnly ? ' · solo Mayores' : ''}</p>
        ${reading.question ? `<p class="reading-question">«${esc(reading.question)}»</p>` : ''}
        ${spread.id === 'daily' ? '<p class="reading-note">Tu carta de hoy es la misma durante todo el día.</p>' : ''}
      </div>
      <div class="reading-actions">
        <button type="button" class="btn btn-ghost" id="reveal-all"${review ? ' hidden' : ''}>Revelar todas</button>
        <button type="button" class="btn btn-ghost" id="copy-prompt">Copiar prompt IA</button>
        <button type="button" class="btn btn-ghost" id="save-reading">Guardar en el diario</button>
        <button type="button" class="btn btn-primary" id="new-reading">Nueva tirada</button>
      </div>
    </section>
    <div class="shuffle-pile" aria-hidden="true">
      <div class="pile-card">${cardBackSVG()}</div>
      <div class="pile-card">${cardBackSVG()}</div>
      <div class="pile-card">${cardBackSVG()}</div>
      <p>Barajando…</p>
    </div>
    <div class="board-wrap" hidden></div>
    <section class="interp">
      <h2>Interpretación</h2>
      <p class="interp-hint">Voltea las cartas (clic o Enter) para leer su significado en tu pregunta.</p>
      <div class="interp-list"></div>
      <div class="synthesis" hidden>
        <h3>Síntesis de la tirada</h3>
        <ul class="synthesis-list"></ul>
      </div>
      <details class="prompt-box" id="prompt-box">
        <summary>Ver / editar prompt para IA</summary>
        <textarea id="prompt-text" rows="14" spellcheck="false"></textarea>
        <p class="prompt-hint">Pégalo en tu IA favorita (ChatGPT, Claude, Gemini…). Puedes editarlo antes de copiar.</p>
      </details>
      <label class="field notes-field">
        <span class="field-label">Tus notas</span>
        <textarea id="notes" rows="3" maxlength="2000" placeholder="¿Qué resonó contigo?">${esc(reading.notes ?? '')}</textarea>
      </label>
    </section>`;

  const boardWrap = container.querySelector('.board-wrap');
  const pile = container.querySelector('.shuffle-pile');
  const interpList = container.querySelector('.interp-list');
  const synthesisBox = container.querySelector('.synthesis');
  const synthesisList = container.querySelector('.synthesis-list');
  const hint = container.querySelector('.interp-hint');
  const revealBtn = container.querySelector('#reveal-all');
  const notesEl = container.querySelector('#notes');
  const promptText = container.querySelector('#prompt-text');
  let promptDirty = false;
  promptText.value = buildAIPrompt(reading);
  promptText.addEventListener('input', () => { promptDirty = true; });
  container.querySelector('#prompt-box').addEventListener('toggle', () => {
    if (!promptDirty) promptText.value = buildAIPrompt(reading);
  });
  let board = null;

  const flippedKeys = () => new Set(
    [...board.querySelectorAll('.card3d.is-flipped')].map((el) => el.dataset.positionKey),
  );

  const updateInterp = () => {
    const flipped = flippedKeys();
    const items = reading.cards
      .map((entry, i) => ({ entry, i }))
      .filter(({ entry }) => flipped.has(entry.positionKey));
    interpList.innerHTML = items.map(({ entry, i }) => interpItemHTML(reading, entry, i, deckId)).join('');
    hint.hidden = items.length > 0;
    const all = flipped.size === reading.cards.length;
    revealBtn.hidden = all;
    synthesisBox.hidden = !all;
    if (all) {
      synthesisList.innerHTML = synthesize(reading).map((s) => `<li>${esc(s)}</li>`).join('');
    }
    interpList.querySelectorAll('.clarify-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.positionKey;
        const clarifier = drawClarifier(reading, key);
        if (!clarifier) {
          toast('No quedan cartas disponibles en el mazo');
          interpList.querySelectorAll('.clarify-btn').forEach((b) => { b.disabled = true; });
          return;
        }
        const entry = reading.cards.find((c) => c.positionKey === key);
        const index = reading.cards.indexOf(entry);
        const item = interpList.querySelector(`.interp-item[data-position-key="${key}"]`);
        item.outerHTML = interpItemHTML(reading, entry, index, deckId);
        if (!promptDirty) promptText.value = buildAIPrompt(reading);
        toast('Carta aclaratoria añadida');
      });
    });
  };

  const showBoard = () => {
    pile.hidden = true;
    boardWrap.hidden = false;
    board = buildBoard(reading, {
      deck: deckId,
      animate: !review && !reducedMotion(),
      faceUp: review,
      onFlip: updateInterp,
    });
    boardWrap.appendChild(board);
    if (review) updateInterp();
  };

  if (review || reducedMotion()) {
    showBoard();
  } else {
    setTimeout(() => {
      if (boardWrap.isConnected) showBoard();
    }, 1000);
  }

  revealBtn.addEventListener('click', () => {
    if (!board) return;
    board.querySelectorAll('.card3d:not(.is-flipped)').forEach((el) => el.click());
  });
  container.querySelector('#copy-prompt').addEventListener('click', async () => {
    const ok = await copyText(promptText.value);
    toast(ok ? 'Prompt copiado al portapapeles' : 'No se pudo copiar; abre «Ver / editar prompt» y copia manualmente');
  });
  container.querySelector('#save-reading').addEventListener('click', () => {
    reading.notes = notesEl.value;
    saveReading(reading);
    toast('Tirada guardada en el diario');
  });
  container.querySelector('#new-reading').addEventListener('click', () => onNew());
}

export function renderJournal(container, { onOpen, onNew }) {
  const journal = loadJournal();
  container.innerHTML = `
    <section class="hero">
      <h1>Diario de tiradas</h1>
      <p class="hero-sub">${journal.length ? `${journal.length} ${journal.length === 1 ? 'tirada guardada' : 'tiradas guardadas'} en este dispositivo.` : 'Aún no hay tiradas guardadas.'}</p>
    </section>
    ${journal.length === 0 ? `
      <div class="empty">
        <p>Haz tu primera tirada y guárdala para volver a ella cuando quieras.</p>
        <button type="button" class="btn btn-primary" id="empty-new">Hacer una tirada</button>
      </div>` : `
      <ul class="journal-list">
        ${journal.map((r) => {
          const spread = SPREADS_BY_ID[r.spreadId];
          return `
          <li class="journal-item" data-id="${esc(r.id)}">
            <div class="journal-info">
              <strong>${esc(spread?.name ?? r.spreadId)}</strong>
              <span class="journal-meta">${fmtDate(r.date, true)} · ${r.cards.length} cartas${isMarseille(r.deck) ? ' · Marsella' : ''}</span>
              ${r.question ? `<span class="journal-question">«${esc(r.question)}»</span>` : ''}
            </div>
            <div class="journal-actions">
              <button type="button" class="btn btn-ghost journal-open">Abrir</button>
              <button type="button" class="btn btn-danger journal-delete">Eliminar</button>
            </div>
          </li>`;
        }).join('')}
      </ul>`}`;

  container.querySelector('#empty-new')?.addEventListener('click', () => onNew());
  container.querySelectorAll('.journal-item').forEach((item) => {
    const id = item.dataset.id;
    item.querySelector('.journal-open').addEventListener('click', () => {
      const reading = loadJournal().find((r) => r.id === id);
      if (reading) onOpen(reading);
    });
    item.querySelector('.journal-delete').addEventListener('click', () => {
      deleteReading(id);
      renderJournal(container, { onOpen, onNew });
      toast('Tirada eliminada');
    });
  });
}