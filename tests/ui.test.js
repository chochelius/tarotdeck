import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="view"></div></body></html>', { url: 'http://localhost/' });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.localStorage = dom.window.localStorage;
globalThis.FormData = dom.window.FormData;
document.execCommand = () => true;
let reducedMotion = false;
window.matchMedia = () => ({ matches: reducedMotion });

const { renderSetup, renderReading, renderJournal } = await import('../src/ui/views.js');
const { loadJournal } = await import('../src/ui/storage.js');

const view = document.getElementById('view');

test('flujo completo: configurar → tirar → voltear → interpretar → aclarar → prompt IA → guardar → diario', async () => {
  let drawn = null;
  renderSetup(view, { onDraw: (r) => { drawn = r; } });

  const form = view.querySelector('#setup-form');
  assert.ok(form, 'formulario de configuración');
  assert.equal(view.querySelectorAll('.spread-option').length, 7);

  form.elements.name.value = 'Jorge';
  form.elements.question.value = '¿Cómo evoluciona mi proyecto?';
  form.elements.topic.value = 'trabajo';
  form.querySelector('input[name="spread"][value="celtic"]').checked = true;
  form.dispatchEvent(new window.Event('submit', { cancelable: true }));

  assert.ok(drawn, 'onDraw recibió la tirada');
  assert.equal(drawn.spreadId, 'celtic');
  assert.equal(drawn.cards.length, 10);

  renderReading(view, drawn, { review: true, onNew: () => {} });
  const cards = [...view.querySelectorAll('.card3d')];
  assert.equal(cards.length, 10);
  assert.ok(cards.every((c) => c.classList.contains('is-flipped')), 'review: cartas boca arriba');
  assert.equal(view.querySelectorAll('.interp-item').length, 10);
  assert.equal(view.querySelector('.synthesis').hidden, false);
  assert.ok(view.querySelectorAll('.synthesis-list li').length > 0);
  assert.equal(view.querySelectorAll('.card-tag').length, 10);

  const clarifyBtn = view.querySelector('.clarify-btn');
  clarifyBtn.click();
  assert.ok(view.querySelector('.clarifier'), 'aclaratoria renderizada');
  assert.ok(drawn.cards.some((c) => c.clarifier));

  const promptText = view.querySelector('#prompt-text');
  assert.ok(promptText.value.includes('¿Cómo evoluciona mi proyecto?'));
  assert.ok(promptText.value.includes('Aclaratoria:'), 'prompt regenerado con la aclaratoria');
  view.querySelector('#copy-prompt').click();
  await new Promise((r) => setTimeout(r, 20));
  assert.ok([...document.querySelectorAll('.toast')].some((t) => t.textContent.includes('copiado')));

  view.querySelector('#notes').value = 'Resonó conmigo.';
  view.querySelector('#save-reading').click();
  assert.equal(loadJournal().length, 1);
  assert.equal(loadJournal()[0].notes, 'Resonó conmigo.');

  let opened = null;
  renderJournal(view, { onOpen: (r) => { opened = r; }, onNew: () => {} });
  assert.equal(view.querySelectorAll('.journal-item').length, 1);
  view.querySelector('.journal-open').click();
  assert.equal(opened?.id, drawn.id);

  view.querySelector('.journal-delete').click();
  assert.equal(loadJournal().length, 0);
  assert.ok(view.querySelector('.empty'), 'estado vacío del diario');
});

test('la variante de tres cartas se muestra solo para esa tirada', () => {
  renderSetup(view, { onDraw: () => {} });
  const form = view.querySelector('#setup-form');
  const variantField = view.querySelector('#variant-field');
  assert.equal(variantField.hidden, false, 'three por defecto muestra variantes');
  form.querySelector('input[name="spread"][value="celtic"]').checked = true;
  form.querySelector('input[name="spread"][value="celtic"]').dispatchEvent(new window.Event('change'));
  assert.equal(variantField.hidden, true);
});

test('con movimiento reducido las cartas se reparten boca abajo, sin animación', () => {
  reducedMotion = true;
  try {
    let drawn = null;
    renderSetup(view, { onDraw: (r) => { drawn = r; } });
    const form = view.querySelector('#setup-form');
    form.dispatchEvent(new window.Event('submit', { cancelable: true }));
    renderReading(view, drawn, { review: false, onNew: () => {} });
    const cards = [...view.querySelectorAll('.card3d')];
    assert.equal(cards.length, 3, 'tablero inmediato, sin espera de barajado');
    assert.ok(cards.every((c) => !c.classList.contains('is-flipped')), 'boca abajo antes de revelar');
    assert.ok(cards.every((c) => c.classList.contains('no-anim')));
    assert.equal(view.querySelectorAll('.interp-item').length, 0);
  } finally {
    reducedMotion = false;
  }
});

test('revelar todas voltea las cartas pendientes en modo interactivo', async () => {
  let drawn = null;
  renderSetup(view, { onDraw: (r) => { drawn = r; } });
  const form = view.querySelector('#setup-form');
  form.querySelector('input[name="spread"][value="three"]').checked = true;
  form.dispatchEvent(new window.Event('submit', { cancelable: true }));
  renderReading(view, drawn, { review: false, onNew: () => {} });
  await new Promise((r) => setTimeout(r, 1100));
  const cards = [...view.querySelectorAll('.card3d')];
  assert.equal(cards.length, 3);
  assert.ok(cards.every((c) => !c.classList.contains('is-flipped')));
  view.querySelector('#reveal-all').click();
  assert.ok(cards.every((c) => c.classList.contains('is-flipped')));
  assert.equal(view.querySelectorAll('.interp-item').length, 3);
});