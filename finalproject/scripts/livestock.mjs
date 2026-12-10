import { initFeatures } from './features.mjs';
initFeatures();

// Data is loaded asynchronously from data/livestock-data.json
let GOALS = [];
let ANIMALS = [];
let KITS = [];
let goalLabel = {};

async function loadData() {
    const response = await fetch('data/livestock-data.json');
    if (!response.ok) throw new Error(`Could not load data (${response.status})`);
    const data = await response.json();
    GOALS = data.goals;
    ANIMALS = data.animals;
    KITS = data.kits;
    goalLabel = Object.fromEntries(GOALS.map((g) => [g.id, g.label]));
}

/* ---------- Animal cards, filter and detail ---------- */
const ALL = 'all';
let goal = ALL;
const chipBar = document.querySelector('#goal-filters');
const list = document.querySelector('#animal-results');
const count = document.querySelector('#count');
const dialog = document.querySelector('#detail');
const body = document.querySelector('#detail-body');
const ul = (arr) => `<ul class="checklist">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;

function renderAnimals() {
    const shown = ANIMALS.filter((a) => goal === ALL || a.gives.includes(goal));
    chipBar.innerHTML = [{ id: ALL, label: 'All' }, ...GOALS].map((g) =>
        `<button type="button" class="chip" data-goal="${g.id}" aria-pressed="${goal === g.id}">${g.label}</button>`).join('');
    count.textContent = `Showing ${shown.length} of ${ANIMALS.length} animals`;
    list.innerHTML = shown.map((a) => `
    <li class="card">
      <h3>${a.name}</h3>
      <p class="glance"><span class="tag ${a.level === 'Step up' ? 'tag-step' : ''}">${a.level}</span> <span class="tag">${a.cost} cost</span></p>
      <p>${a.tagline}</p>
      <p class="small">Gives: ${a.gives.map((g) => goalLabel[g].toLowerCase()).join(', ')}. Daily time: ${a.time.toLowerCase()}.</p>
      <button type="button" class="btn" data-open="${a.id}">View details</button>
    </li>`).join('');
}
function openDetail(id, updateHash = true) {
    const a = ANIMALS.find((x) => x.id === id);
    if (!a) return;
    body.innerHTML = `
    <h2 id="detail-title">${a.name}</h2>
    <p class="glance"><span class="tag ${a.level === 'Step up' ? 'tag-step' : ''}">${a.level}</span> <span class="tag">${a.cost} cost</span> <span class="tag">${a.time}</span></p>
    <p><strong>Space:</strong> ${a.space}.</p>
    ${a.before ? `<div class="callout"><h3>Before you start</h3>${ul(a.before)}</div>` : ''}
    <h3>Housing</h3>${ul(a.housing)}
    <h3>Feeding and water</h3>${ul(a.feed)}
    <h3>Daily and weekly care</h3>${ul(a.care)}
    <p><strong>Common mistakes:</strong> ${a.mistakes}</p>
    <p>Ask a local vet or agricultural officer about vaccinations and health advice for your area.</p>`;
    if (!dialog.open) dialog.showModal();
    if (updateHash) history.replaceState(null, '', '#' + id);
}
document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-goal]');
    if (c) { goal = c.dataset.goal; renderAnimals(); return; }
    const o = e.target.closest('[data-open]');
    if (o) openDetail(o.dataset.open);
});
document.querySelector('#close-detail').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => history.replaceState(null, '', location.pathname));

/* ---------- Supply list with running total (UGX) ---------- */
const KEY = 'urban-shamba-supplies';
const ugx = new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX', maximumFractionDigits: 0 });
const defaults = () => Object.fromEntries(KITS.flatMap((k) => k.items.map((i) => [i.id, { on: k.on, qty: i.qty, price: i.price }])));
let saved = {};
const kitsEl = document.querySelector('#kits');
const grand = document.querySelector('#total');

function loadSaved() {
    saved = defaults();
    try { saved = { ...saved, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage unavailable */ }
}
function renderKits() {
    kitsEl.innerHTML = KITS.map((k) => `
    <div class="kit" data-kit="${k.id}">
      <h3>${k.name}</h3>
      <div class="table-wrap" tabindex="0"><table>
        <thead><tr><th scope="col">Need</th><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Price each (UGX)</th><th scope="col">Total</th></tr></thead>
        <tbody>${k.items.map((i) => {
        const s = saved[i.id];
        return `<tr data-id="${i.id}" class="${s.on ? '' : 'off'}">
            <td><input type="checkbox" class="on" aria-label="Include ${i.name}" ${s.on ? 'checked' : ''}></td>
            <th scope="row">${i.name}<small>Low-cost option: ${i.tip}</small></th>
            <td><input type="number" class="qty" min="0" value="${s.qty}" aria-label="Quantity of ${i.name}"></td>
            <td><input type="number" class="price" min="0" step="500" value="${s.price}" aria-label="Price of ${i.name}"></td>
            <td class="line"></td></tr>`;
    }).join('')}
        </tbody></table></div>
      <p class="subtotal">Kit total: <strong class="kit-total"></strong></p>
    </div>`).join('');
    totals();
}
function totals() {
    let all = 0;
    KITS.forEach((k) => {
        let sum = 0;
        k.items.forEach((i) => {
            const s = saved[i.id];
            const line = s.on ? (Number(s.qty) || 0) * (Number(s.price) || 0) : 0;
            sum += line;
            const row = kitsEl.querySelector(`[data-id="${i.id}"]`);
            row.querySelector('.line').textContent = s.on ? ugx.format(line) : '-';
            row.classList.toggle('off', !s.on);
        });
        kitsEl.querySelector(`[data-kit="${k.id}"] .kit-total`).textContent = ugx.format(sum);
        all += sum;
    });
    grand.textContent = ugx.format(all);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* ignore */ } }

kitsEl.addEventListener('input', (e) => {
    const row = e.target.closest('tr[data-id]');
    if (!row) return;
    const s = saved[row.dataset.id];
    if (e.target.classList.contains('on')) s.on = e.target.checked;
    if (e.target.classList.contains('qty')) s.qty = e.target.value;
    if (e.target.classList.contains('price')) s.price = e.target.value;
    save(); totals();
});
document.querySelector('#reset-price').addEventListener('click', () => { saved = defaults(); save(); renderKits(); });
document.querySelector('#print-list').addEventListener('click', () => window.print());

/* ---------- Start up ---------- */
async function init() {
    list.innerHTML = '<li class="empty">Loading animals...</li>';
    kitsEl.innerHTML = '<p>Loading the supply list...</p>';
    try {
        await loadData();
    } catch (error) {
        console.error(error);
        count.textContent = '';
        list.innerHTML = '<li class="empty">Sorry, the animals could not be loaded. Please refresh the page.</li>';
        kitsEl.innerHTML = '<p>Sorry, the supply list could not be loaded. Please refresh the page.</p>';
        return;
    }
    renderAnimals();
    loadSaved();
    renderKits();
    // Links like livestock-resources.html#goats open that animal straight away
    const fromHash = location.hash.slice(1);
    if (ANIMALS.some((a) => a.id === fromHash)) openDetail(fromHash, false);
}
init();