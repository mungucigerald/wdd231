const form = document.querySelector('#assess-form');
const results = document.querySelector('#results');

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

    results.innerHTML =
        '<h3>Where to start</h3><ul>' +
        picks.slice(0, 3).map((p) => `<li> 
    <h4>${p.title}</h4>
    <p>${p.text}</p>
    <a href="${p.link}">Read the guide</a></li>`).join('') + '</ul>'
        + notes.map((n) => `<p>${n} </p>`).join('') +
        '<p>Want animals too? <a href = "livestock-resources.html" > See small livestock and the starter supply list</a ></p >';
    results.scrollIntoView(
        { behavior: 'smooth', block: 'nearest' });
});