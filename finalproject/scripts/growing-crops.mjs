import { CROPS, TECHNIQUES } from '../data/crop-data.mjs';

const cropById = Object.fromEntries(CROPS.map((c) => [c.id, c]));
const filterState = { technique: 'all', crop: 'all' };
const techBar = document.querySelector('#technique-filter');
const cropBar = document.querySelector('#crops-filter');
const resultList = document.querySelector('#results');
const listCount = document.querySelector('#count');
const dialog = document.querySelector('#detail');
const detailBody = document.querySelector('#detail-body');

function chip(group, value, label) {
    return `<button type="button" class="chip" data-group="${group}" data-value="${value}" aria-pressed="${filterState[group] === value}">${label}</button>`;
}

function renderChips() {
    techBar.innerHTML = chip('technique', 'all', 'All') + TECHNIQUES.map((t) => chip('technique', t.id, t.name)).join('');
    cropBar.innerHTML = chip('crop', 'all', 'Any crop') + CROPS.map((c) => chip('crop', c.id, c.name)).join('');
}

function render() {
    const shown = TECHNIQUES.filter((t) => (filterState.technique === 'all' || t.id === filterState.technique) && (filterState.crop === 'all' || t.crops.includes(filterState.crop)));
    listCount.textContent = `Showing ${shown.length} of ${TECHNIQUES.length} techniques ` + (filterState.crop !== 'all' ? `for ${cropById[filterState.crop].name.toLowerCase()}` : '');
    resultList.innerHTML = shown.length ? shown.map((t) => `
    <li class="card tech-card"><h3>${t.name}</h3>
    <p class="glance"><span class="tag">${t.cost}</span>
    <span class="tag">${t.effort} effort</span></p>
    <p>${t.tagline}</p>
    <p class="small">Grows ${t.crops.length} of our crops. Best for: ${t.best.toLowerCase()}.</p>
    <button type="button" class="details-btn" data-open="${t.id}">View details</button>
    </li>`).join('') : '<li class="empty">No technique matches that combination. Try another crop or choose All.</li>';
    renderChips();
    // console.log('state: ', filterState, 'shown: ', shown.length)
}

function openDetail(id, updateHash = true) {
    const t = TECHNIQUES.find((x) => x.id === id);
    if (!t) return;
    detailBody.innerHTML = `
    <h2 id="detail-title">${t.name}</h2>
    <p class="glance"><span class="tag">${t.cost} cost</span> <span class="tag">${t.effort} effort</span> <span class="tag">${t.time}</span></p>
    <p><strong>Best for:</strong> ${t.best}.</p>
    <h3>What you'll need</h3>
    <ul class="checklist">${t.needs.map((n) => `<li>${n}</li>`).join('')}</ul>
    <p><strong>Common mistakes:</strong> ${t.mistakes}</p>
    <h3>Crops that grow well here</h3>
    <div class="table-wrap" tabindex="0">
    <table><thead><tr><th scope="col">Crop</th><th scope="col">Local name</th><th scope="col">Sun</th><th scope="col">First harvest (approx.)</th></tr></thead>
    <tbody>${t.crops.map((c) => cropById[c]).map((c) => `<tr class="${c.id === filterState.crop ? 'picked' : ''}"><th scope="row">${c.name}</th><td>${c.local}</td><td>${c.sun}</td><td>${c.harvest}</td></tr>`).join('')}
    </tbody></table></div>`;

    if (!dialog.open) dialog.showModal();
    if (updateHash) history.replaceState(null, '', '#' + id);
}

document.addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (c) {
        filterState[c.dataset.group] = c.dataset.value; render(); return;
    }
    const o = e.target.closest('[data-open]');
    if (o) openDetail(o.dataset.open);
});

document.querySelector('#close-details').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => history.replaceState(null, '', location.pathname));
document.querySelector('#reset').addEventListener('click', () => { filterState.technique = 'all'; filterState.crop = 'all'; render(); });

render();


const fromHash = location.hash.slice(1);
if (TECHNIQUES.some((t) => t.id === fromHash)) openDetail(fromHash, false);