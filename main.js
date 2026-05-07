// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
}

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-question');
  if (q) {
    q.addEventListener('click', () => item.classList.toggle('open'));
  }
});

// Floating CTA visibility
const floatCta = document.getElementById('floatCta');
if (floatCta) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400 && window.scrollY < document.body.scrollHeight - window.innerHeight - 400) {
      floatCta.classList.add('visible');
    } else {
      floatCta.classList.remove('visible');
    }
  });
}
