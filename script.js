// Reveal sections
const reveals = document.querySelectorAll('.reveal');

function revealSections() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
}

reveals.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(40px)';
  el.style.transition = '0.9s ease';
});

// Service cards stagger animation
const cards = document.querySelectorAll('.card');

function animateCards() {
  cards.forEach((card, i) => {
    const top = card.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      setTimeout(() => {
        card.classList.add('show');
      }, i * 120);
    }
  });
}

window.addEventListener('scroll', () => {
  revealSections();
  animateCards();
});

window.addEventListener('load', () => {
  revealSections();
  animateCards();
});