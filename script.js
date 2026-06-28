// Mobile menu toggle
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.nav-hamburger');
  if (menu.classList.contains('open') &&
      !menu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// Scroll reveal for sections
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.step, .product-card, .case-card').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Sticky nav shadow on scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 4px 32px rgba(0,0,0,0.4)';
  } else {
    nav.style.boxShadow = 'none';
  }
}, { passive: true });

// Contact form handler
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const form = e.target;

  const org     = form.org.value.trim();
  const email   = form.email.value.trim();
  const domain  = form.domain.value.trim();
  const message = form.message.value.trim();

  // Basic validation
  if (!org || !email) {
    alert('Please fill in your organization name and email.');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending…';

  // Compose mailto as fallback (replace with your backend / Formspree endpoint)
  const subject = encodeURIComponent(`DiwanAI Demo Request — ${org}`);
  const body = encodeURIComponent(
    `Organization: ${org}\nEmail: ${email}\nDomain: ${domain}\n\n${message}`
  );
  window.location.href = `mailto:contact@diwanai.dz?subject=${subject}&body=${body}`;

  setTimeout(() => {
    btn.textContent = 'Request Sent ✓';
    btn.style.background = 'rgba(0,194,203,0.3)';
    btn.style.color = '#00C2CB';
    form.reset();
  }, 800);
}
