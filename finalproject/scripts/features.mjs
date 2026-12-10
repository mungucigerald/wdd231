export function initFeatures() {
    const menuButton = document.querySelector('.menu-btn');
    const nav = document.querySelector('.site-nav');

    menuButton.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', open);
        menuButton.innerHTML = open ? '&times;' : '&#9776;';
    });

    document.querySelector('#current-year').textContent = new Date().getFullYear();
}