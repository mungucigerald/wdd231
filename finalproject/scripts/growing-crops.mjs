import { initFeatures } from './features.mjs';
initFeatures();

// Data is loaded asynchronously from data/crops-data.json
let CROPS = [];
let TECHNIQUES = [];
let cropById = {};

async function loadData() {
    const response = await fetch('data/crop-data.json');
    if (!response.ok) throw new Error(`Could not load data (${response.status})`);
    const data = await response.json();
    CROPS = data.crops;
    TECHNIQUES = data.techniques;
    cropById = Object.fromEntries(CROPS.map((c) => [c.id, c]));
}
const state = { technique: 'all', crop: 'all' };
const techBar = document.querySelector('#technique-filter');
const cropBar = document.querySelector('#crops-filter');
const list = document.querySelector('#results');
const count = document.querySelector('#count');
const dialog = document.querySelector('#detail');
const detailBody = document.querySelector('#detail-body');

function chip(group, value, label) {
    return `<button type="button" class="chip" data-group="${group}" data-value="${value}" aria-pressed="${state[group] === value}">${label}</button>`;
}
function renderChips() {
    techBar.innerHTML = chip('technique', 'all', 'All') + TECHNIQUES.map((t) => chip('technique', t.id, t.name)).join('');
    cropBar.innerHTML = chip('crop', 'all', 'Any crop') + CROPS.map((c) => chip('crop', c.id, c.name)).join('');
}
function render() {
    const shown = TECHNIQUES.filter((t) =>
        (state.technique === 'all' || t.id === state.technique) &&
        (state.crop === 'all' || t.crops.includes(state.crop)));
    count.textContent = `Showing ${shown.length} of ${TECHNIQUES.length} techniques` +
        (state.crop !== 'all' ? ` for ${cropById[state.crop].name.toLowerCase()}` : '');
    list.innerHTML = shown.length ? shown.map((t) => `
    <li class="card tech-card">
      <h3>${t.name}</h3>
      <p class="glance"><span class="tag">${t.cost} cost</span> <span class="tag">${t.effort} effort</span></p>
      <p>${t.tagline}</p>
      <p class="small">Grows ${t.crops.length} of our crops. Best for: ${t.best.toLowerCase()}.</p>
      <button type="button" class="btn" data-open="${t.id}">View details</button>
    </li>`).join('') : '<li class="empty">No technique matches that combination. Try another crop or choose All.</li>';
    renderChips();
}
function openDetail(id, updateHash = true) {
    const t = TECHNIQUES.find((x) => x.id === id);
    if (!t) return;
    detailBody.innerHTML = `
    <h2 id="detail-title">${t.name}</h2>
    <p class="glance"><span class="tag">${t.cost} cost</span> <span class="tag">${t.effort} effort</span> <span class="tag">${t.time}</span></p>
    <p><strong>Best for:</strong> ${t.best}.</p>
    <h3>What you'll need</h3><ul class="checklist">${t.needs.map((n) => `<li>${n}</li>`).join('')}</ul>
    <h3>Steps</h3><ol>${t.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
    <p><strong>Common mistakes:</strong> ${t.mistakes}</p>
    <h3>Crops that grow well here</h3>
    <div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">Crop</th><th scope="col">Local name</th><th scope="col">Sun</th><th scope="col">First harvest (approx.)</th></tr></thead><tbody>
    ${t.crops.map((c) => cropById[c]).map((c) => `<tr class="${c.id === state.crop ? 'picked' : ''}"><th scope="row">${c.name}</th><td>${c.local}</td><td>${c.sun}</td><td>${c.harvest}</td></tr>`).join('')}
    </tbody></table></div>`;
    if (!dialog.open) dialog.showModal();
    if (updateHash) history.replaceState(null, '', '#' + id);
}
document.addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (c) { state[c.dataset.group] = c.dataset.value; render(); return; }
    const o = e.target.closest('[data-open]');
    if (o) openDetail(o.dataset.open);
});
document.querySelector('#close-details').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => history.replaceState(null, '', location.pathname));
document.querySelector('#reset').addEventListener('click', () => { state.technique = 'all'; state.crop = 'all'; render(); });

async function init() {
    list.innerHTML = '<li class="empty">Loading techniques...</li>';
    try {
        await loadData();
    } catch (error) {
        console.error(error);
        count.textContent = '';
        list.innerHTML = '<li class="empty">Sorry, the techniques could not be loaded. Please refresh the page.</li>';
        return;
    }
    render();
    // Links like growing-crops.html#sack-gardens open that technique straight away
    const fromHash = location.hash.slice(1);
    if (TECHNIQUES.some((t) => t.id === fromHash)) openDetail(fromHash, false);
}
init();