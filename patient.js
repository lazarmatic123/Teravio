import { patients } from './patients.js';
import { suggestions } from './suggestions.js';

const els = {
  year: document.getElementById('year'),
  patientName: document.getElementById('patientName'),
  patientSub: document.getElementById('patientSub'),
  basicInfo: document.getElementById('basicInfo'),
  recommendations: document.getElementById('recommendations'),
  recommendationsNote: document.getElementById('recommendationsNote'),
  history: document.getElementById('history'),
  notFound: document.getElementById('notFound'),
};

els.year.textContent = new Date().getFullYear();

function getParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function byId(id) {
  return patients.find((p) => String(p.id) === String(id));
}

function suggestionsFor(id) {
  return (
    suggestions.find((s) => String(s.patientId) === String(id))
      ?.recommendations || []
  );
}

function dlRow(label, value) {
  return `
    <div>
      <dt>${label}</dt>
      <dd>${value ?? '-'}</dd>
    </div>
  `;
}

function historyItemTemplate(item) {
  const exams = item.examinations || [];

  const timeline = exams
    .map(
      (e) => `
      <div class="event">
        <div class="event__date">${e.date}</div>
        <div class="event__notes">${e.notes}</div>
      </div>
    `,
    )
    .join('');

  return `
    <article class="history-item">
      <div class="history-item__top">
        <div>
          <h4>${item.name}</h4>
          <span class="pill">${item.category}</span>
        </div>
        <span class="badge">${exams.length} pregleda</span>
      </div>

      <p>${item.description}</p>

      <div class="timeline">
        ${timeline || `<p class="muted small">Nema zabeleženih pregleda.</p>`}
      </div>
    </article>
  `;
}

function renderPatient(p) {
  document.title = `Karton — ${p.fullName}`;

  els.patientName.textContent = p.fullName;
  els.patientSub.textContent = `${p.doctor} • ID ${p.id}`;

  els.basicInfo.innerHTML = [
    dlRow('Datum rođenja', p.dateOfBirth),
    dlRow('Mesto rođenja', p.placeOfBirth),
    dlRow('JMBG', p.jmbg),
    dlRow('Doktor', p.doctor),
    dlRow('Broj stavki istorije', p.medicalHistory?.length ?? 0),
  ].join('');

  const recos = suggestionsFor(p.id);
  if (recos.length === 0) {
    els.recommendations.innerHTML = `<li class="muted">Nema preporuka za ovog pacijenta.</li>`;
    els.recommendationsNote.textContent = '';
  } else {
    els.recommendations.innerHTML = recos.map((r) => `<li>${r}</li>`).join('');
    els.recommendationsNote.textContent =
      'Napomena: Preporuke su informativnog karaktera.';
  }

  const history = p.medicalHistory || [];
  els.history.innerHTML = history.map(historyItemTemplate).join('');

  els.notFound.hidden = true;
}

function showNotFound() {
  els.notFound.hidden = false;
}

const id = getParam('id');
const p = id ? byId(id) : null;

if (!p) showNotFound();
else renderPatient(p);
