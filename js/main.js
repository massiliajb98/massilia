// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav__menu');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Reviews Data
const reviews = [
    {
        name: "Sophie L.",
        text: "Les pyjamas sont d'une qualité exceptionnelle. Je les adore !",
        rating: 5
    },
    {
        name: "Marie C.",
        text: "Service client impeccable et livraison rapide. Je recommande !",
        rating: 5
    },
    {
        name: "Leila H.",
        text: "Les burkinis sont magnifiques et très confortables.",
        rating: 5
    }
];

// Populate Reviews
const reviewsSlider = document.querySelector('.reviews__slider');

reviews.forEach(review => {
    const reviewElement = document.createElement('div');
    reviewElement.classList.add('review-card');
    
    const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    
    reviewElement.innerHTML = `
        <div class="review-stars">${stars}</div>
        <p class="review-text">"${review.text}"</p>
        <p class="review-name">- ${review.name}</p>
    `;
    
    reviewsSlider.appendChild(reviewElement);
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Header Scroll Effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 80) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});