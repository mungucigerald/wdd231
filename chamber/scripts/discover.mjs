import { places } from "../data/places.mjs";

const container = document.getElementById('discover');

function mapLink(place) {
    const query = encodeURIComponent(`${place.name}, Entebbe, Uganda`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function buildCard(place) {
    const card = document.createElement('article');
    card.className = 'place-card';


    card.innerHTML = `
    <figure>
    <img src="${place.image}" alt="${place.alt}" width="300" height="200" loading="lazy">
    </figure>
    <h2>${place.name}</h2>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button">Learn More</button>`;

    card.querySelector('button').addEventListener('click', () => {
        window.open(mapLink(place), '_blank', 'noopener');
    });

    return card;
}

places.forEach(place => container.append(buildCard(place)));

// localStorage for visits

const KEY = 'discover-last-visit';
const DAY = 1000 * 60 * 60 * 24; //milliseconds in a day

function showVisitMessage() {
    const wrapper = document.getElementById('visit-message');
    if (!wrapper) return;

    const timeNow = Date.now();
    let lastVisit = null;

    // read old value before saving new one
    try {
        lastVisit = localStorage.getItem(KEY);
        localStorage.setItem(KEY, timeNow);
    } catch (error) {
        console.error('localStorage is not available', error);
    }

    // decide the message to show
    let message;
    if (!lastVisit) {
        message = 'Welcome! Let us know if you have any questions.'
    } else {
        const days = Math.floor((timeNow - Number(lastVisit)) / DAY);

        if (days < 1) {
            message = 'Back so soon! Awesome!';
        } else {
            message = `You last visited ${days} ${days === 1 ? 'day' : 'days'} ago` 
        }
    }

    // hide button
    wrapper.setAttribute('role', 'status');
    wrapper.innerHTML = `
    <p>${message}</p>
    <button type="button" aria-label="Close message">❌</button>`;
    wrapper.querySelector('button').addEventListener('click', () => {wrapper.remove()})
}

showVisitMessage();



