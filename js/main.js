const menuButton = document.querySelector('.menu-toggle');
const closeButton = document.querySelector('.menu-close');
const nav = document.querySelector('header nav');

menuButton.addEventListener('click', () => {
    nav.classList.add('is-open');
    menuButton.setAttribute('aria-expanded', 'true');
});

closeButton.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
});

nav.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
});

const workCards = Array.from(document.querySelectorAll('.work-card'));
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxDescription = document.querySelector('.lightbox-description');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrevious = document.querySelector('.lightbox-previous');
const lightboxNext = document.querySelector('.lightbox-next');
let currentWorkIndex = 0;

const showWork = (index) => {
    currentWorkIndex = (index + workCards.length) % workCards.length;
    const card = workCards[currentWorkIndex];
    const image = card.querySelector('img');

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = card.querySelector('h3').textContent;
    lightboxDescription.textContent = card.querySelector('p').textContent;
};

const openLightbox = (index) => {
    showWork(index);
    lightbox.setAttribute('aria-hidden', 'false');
    lightbox.classList.add('is-open');
    document.body.classList.add('lightbox-open');
    lightboxClose.focus();
};

const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    workCards[currentWorkIndex].querySelector('img').focus();
};

workCards.forEach((card, index) => {
    const image = card.querySelector('img');

    image.tabIndex = 0;
    image.addEventListener('click', () => {
        openLightbox(index);
    });
    image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openLightbox(index);
        }
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrevious.addEventListener('click', () => {
    showWork(currentWorkIndex - 1);
});
lightboxNext.addEventListener('click', () => {
    showWork(currentWorkIndex + 1);
});

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) {
        return;
    }

    if (event.key === 'Escape') {
        closeLightbox();
    } else if (event.key === 'ArrowLeft') {
        showWork(currentWorkIndex - 1);
    } else if (event.key === 'ArrowRight') {
        showWork(currentWorkIndex + 1);
    }
});
