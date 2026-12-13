import './style.css';
import { renderSetup, renderReading, renderJournal } from './ui/views.js';

const view = document.getElementById('view');
const navReading = document.getElementById('nav-reading');
const navJournal = document.getElementById('nav-journal');
const brand = document.getElementById('brand');

function setActive(btn) {
  navReading.classList.toggle('is-active', btn === navReading);
  navJournal.classList.toggle('is-active', btn === navJournal);
}

function mount(render) {
  view.innerHTML = '';
  render();
  window.scrollTo({ top: 0 });
}

function showSetup() {
  setActive(navReading);
  mount(() => renderSetup(view, { onDraw: (reading) => showReading(reading) }));
}

function showReading(reading, review = false) {
  setActive(navReading);
  mount(() => renderReading(view, reading, { review, onNew: showSetup }));
}

function showJournal() {
  setActive(navJournal);
  mount(() => renderJournal(view, { onOpen: (r) => showReading(r, true), onNew: showSetup }));
}

navReading.addEventListener('click', showSetup);
navJournal.addEventListener('click', showJournal);
brand.addEventListener('click', showSetup);

showSetup();