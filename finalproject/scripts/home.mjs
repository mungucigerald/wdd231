import { initFeatures } from './features.mjs';
initFeatures();

const dialog = document.querySelector('#detail');
const body = document.querySelector('#detail-body')
let starters = [];

// data loaded asynchronously so await 
async function loadData() {
    try {
        // Use fetch API to request file 
        const response = await fetch('data/starters-data.json');
        // Response parsed as JSON
        const data = await response.json();
        // parsed response stores in an array
        starters = data.starters;
    } catch (error) {
        // Fallback incase of error
        console.error(error);
        body.innerHTML = '<p>Sorry, details could not be loaded. Please refresh the page.</p>';
    }
}

loadData();

document.addEventListener('click', (e) => {
    // Each card button has a data attribute matching an id in the data 
    const b = e.target.closest('[data-open]');
    if (!b) return;
    // with a click, find the matching entry and use it to build the content
    const s = starters.find((x) => x.id === b.dataset.open);
    body.innerHTML = s ? `
    <h2 id="detail-title">${s.name}</h2>
    <h3>What you'll need</h3>
    <ul class="checklist">${s.needs.map((n) => `<li>${n}</li>`).join('')}</ul>
    <h3>Steps</h3>
    <ol class="checklist">${s.steps.map((p) => `<li>${p}</li>`).join('')}</ol>
    <p><a class="linked" href="${s.link}">Read guide</a></p>`
        : `<h2 id="detail-title">Unavailable</h2>
        <p>Sorry, we could not load this information.</p>`;
    dialog.showModal();
});

document.querySelector('#close-detail').addEventListener('click', () => {
    dialog.close();
})
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close() });

const form = document.querySelector('#assess-form');
const results = document.querySelector('#results');

const STORE_KEY = 'urban-shamba-assessment';
const FIELDS = ['sun', 'soil', 'drain', 'space', 'time'];

const advice = {
    small: {
        title: 'Containers and vertical growing',
        text: 'Sacks, buckets, tins, and trellises make the most of small spaces and work on concrete.',
        link: 'growing-crops#containers'
    },
    shade: {
        title: 'Leafy greens and herbs in containers',
        text: 'With little direct sun, grow kale, spinach, amaranth and other herbs, keep containers where they can get the most light.',
        link: 'growing-crops#containers'
    },
    part: {
        title: 'Leafy greens, herbs and spring onions',
        text: 'Part sun exposure suits leafy greens like kale, spinach among others. Save the sunniest spot for tomatoes and beans.',
        link: 'growing-crops#containers'
    },
    raised: {
        title: 'A raised bed',
        text: 'Hard or poorly draining soil does better in a raised bed filled with soil and compost, and full sun exposure gives you a wide variety for choice of crops.',
        link: 'growing-crops#raised-beds'
    },
    ground: {
        title: 'Plant the ground directly',
        text: 'Good soil and full sun mean you can use the ground for your plants. Add compost first and you will be able to grow anything.',
        link: 'growing-crops#in-ground'
    },
    tomato: {
        title: 'Bucket tomatoes and beans',
        text: 'Full sun is ideal for fruiting crops. Grow them in relatively large containers with a stake or trellis.',
        link: 'growing-crops#containers'
    },
    quick: {
        title: 'Herb pots and sack gardens',
        text: 'With less than an hour a week, start with small, quick crops that need little attention.',
        link: 'growing-crops#containers'
    }
};

function writeSaved(answers) {
    try {
        localStorage.setItem(STORE_KEY, JSON.stringify({ answers, date: new Date().toISOString() }));
        return true;
    } catch {
        return false;
    }
}

function clearSaved() {
    try {
        localStorage.removeItem(STORE_KEY);
    } catch { }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const a = Object.fromEntries(new FormData(form));
    results.hidden = false;
    if (['sun', 'soil', 'drain', 'time'].some((k) => !a[k])) {
        results.innerHTML = `
        <p>Please answer all five questions to view assessment results.</p>`
        return;
    }
    writeSaved(a);

    const picks = [];
    if (a.space === 'small')
        picks.push(advice.small);
    if (a.sun === 'shade')
        picks.push(advice.shade);
    if (a.sun === 'part')
        picks.push(advice.part);
    if (a.sun === 'full' && a.space === 'yard') {
        picks.push(a.soil === 'clay' || a.drain === 'poor' ? advice.raised : advice.ground)
    }
    if (a.sun === 'full')
        picks.push(advice.tomato);
    if (a.time === 'less')
        picks.push(advice.quick);

    const notes = [];
    if (a.soil === 'sandy')
        notes.push('Sandy soil dries out fast, so mix in planter of compost and mulch the surface.');
    if (a.soil === 'clay')
        notes.push('Clay holds water and compacts. Add compost and avoid walking on prepared beds');
    if (a.drain === 'poor')
        notes.push('Poor drainage means raised beds and containers can provide the best results');

    const date = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString();
    results.innerHTML =
        '<h3>Where to start</h3><ul>' +
        picks.slice(0, 3).map((p) => `<li> 
    <h4>${p.title}</h4>
    <p>${p.text}</p>
    <a href="${p.link}">Read the guide</a></li>`).join('') + '</ul>'
        + notes.map((n) => `<p>${n} </p>`).join('') +
        '<p>Want animals too? <a href = "livestock-resources.html" > See small livestock and the starter supply list</a ></p>' +
        `<p class="hint saved-note">Results saved on this device at ${time} on ${date}</p>
        <button type="button" id="clear-save" class="link-btn btn">Clear saved results</button>`;
    
    document.querySelector('#clear-save').addEventListener('click', () => {
        clearSaved();
        document.querySelector('.saved-note').remove();
        document.querySelector('#clear-save').textContent = '👍';
    });

    results.scrollIntoView(
        { behavior: 'smooth', block: 'nearest' });
});