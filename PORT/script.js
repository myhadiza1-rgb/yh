// Shared script for portfolio

// Smooth scrolling for nav links
document.querySelectorAll('nav a[href^=\"#\"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// For multi-page, highlight active page in nav (simple)
function updateNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === current || link.textContent.toLowerCase() === current.replace('.html', '')) {
      link.classList.add('active');
    }
  });
}

updateNav();

// Fade-in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all .card, section elements
document.querySelectorAll('.card, section').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Contact form
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for your message, Hadiza! It has been sent. (Demo)');
  this.reset();
});

// Tech glow effect on buttons
document.querySelectorAll('.neo-btn').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.boxShadow = '0 0 30px rgba(48,233,254,0.6)';
  });
  btn.addEventListener('mouseleave', function() {
    // Reset to default neo shadow (handled in CSS)
  });
});
