import { patients } from './patients.js';
import { suggestions } from './suggestions.js';

const els = {
  year: document.getElementById('year'),
  q: document.getElementById('q'),
  doctor: document.getElementById('doctor'),
  reset: document.getElementById('reset'),
  cards: document.getElementById('cards'),
  meta: document.getElementById('meta'),
  empty: document.getElementById('empty'),
};

els.year.textContent = new Date().getFullYear();

const suggestionsCountByPatientId = new Map(
  suggestions.map((s) => [s.patientId, (s.recommendations || []).length]),
);

function uniqueDoctors(data) {
  return [...new Set(data.map((p) => p.doctor))].sort((a, b) =>
    a.localeCompare(b),
  );
}

function fillDoctorFilter() {
  const docs = uniqueDoctors(patients);
  for (const d of docs) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d;
    els.doctor.appendChild(opt);
  }
}

function normalize(str) {
  return (str || '').toString().trim().toLowerCase();
}

function matchesQuery(p, query) {
  if (!query) return true;
  const hay = [p.fullName, p.jmbg, p.placeOfBirth, p.doctor, p.dateOfBirth]
    .join(' ')
    .toLowerCase();
  return hay.includes(query);
}

function filterPatients() {
  const query = normalize(els.q.value);
  const doctor = els.doctor.value;

  const filtered = patients.filter((p) => {
    const okQuery = matchesQuery(p, query);
    const okDoctor = !doctor || p.doctor === doctor;
    return okQuery && okDoctor;
  });

  render(filtered, query, doctor);
}

function cardTemplate(p) {
  const historyCount = p.medicalHistory?.length ?? 0;
  const recoCount = suggestionsCountByPatientId.get(p.id) ?? 0;

  return `
    <article class="card">
      <div class="card__title">
        <h3>${p.fullName}</h3>
        <span class="badge badge--accent">${p.doctor}</span>
      </div>

      <div class="kv">
        <div class="kv__row"><span>Datum rođenja</span><span>${p.dateOfBirth}</span></div>
        <div class="kv__row"><span>Mesto rođenja</span><span>${p.placeOfBirth}</span></div>
        <div class="kv__row"><span>JMBG</span><span>${p.jmbg}</span></div>
        <div class="kv__row"><span>Istorija bolesti</span><span>${historyCount} stavke</span></div>
        <div class="kv__row"><span>Preporuke</span><span>${recoCount} preporuke</span></div>
      </div>

      <div class="card__footer">
        <span class="badge">ID: ${p.id}</span>
        <a class="linkbtn" href="./patient.html?id=${encodeURIComponent(p.id)}">
          Otvori karton →
        </a>
      </div>
    </article>
  `;
}

function render(list, query, doctor) {
  els.cards.innerHTML = list.map(cardTemplate).join('');

  const total = patients.length;
  const shown = list.length;

  const bits = [];
  if (query) bits.push(`pretraga: "${query}"`);
  if (doctor) bits.push(`doktor: ${doctor}`);

  els.meta.textContent = bits.length
    ? `Prikazano ${shown}/${total} (${bits.join(', ')})`
    : `Prikazano ${shown}/${total} kartona`;

  els.empty.hidden = shown !== 0;
}

function resetAll() {
  els.q.value = '';
  els.doctor.value = '';
  filterPatients();
}

fillDoctorFilter();
render(patients, '', '');

els.q.addEventListener('input', filterPatients);
els.doctor.addEventListener('change', filterPatients);
els.reset.addEventListener('click', resetAll);
