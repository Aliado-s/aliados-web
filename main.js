/* ============================================
   ALIADOS IA — JAVASCRIPT
   ============================================ */

'use strict';

/* ---- NAVBAR SCROLL EFFECT (menú superior eliminado) ---- */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

/* ---- MOBILE HAMBURGER MENU (eliminado con el menú) ---- */
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---- SMOOTH SCROLL FOR ANCHOR LINKS ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

/* ---- SCROLL REVEAL ANIMATION ---- */
function addRevealClasses() {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    const children = section.querySelectorAll(
      '.producto-card, .step, .feature-item, .about__ai-card, .channel-btn, .contact-form, .stat'
    );
    children.forEach((el, index) => {
      el.classList.add('reveal');
      if (index === 1) el.classList.add('reveal-delay-1');
      if (index === 2) el.classList.add('reveal-delay-2');
      if (index === 3) el.classList.add('reveal-delay-3');
      if (index >= 4)  el.classList.add('reveal-delay-4');
    });
  });
}

function observeReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

addRevealClasses();
setTimeout(observeReveal, 100);

/* ---- ANIMATED COUNTER (HERO STATS) ---- */
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed   = currentTime - startTime;
    const progress  = Math.min(elapsed / duration, 1);
    // ease-out cubic
    const eased     = 1 - Math.pow(1 - progress, 3);
    const current   = Math.round(start + (target - start) * eased);
    el.textContent  = current;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statNumbers = document.querySelectorAll('.stat__number[data-target]');
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  const heroSection = document.querySelector('.hero');
  if (!heroSection) return;
  const rect = heroSection.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    countersStarted = true;
    statNumbers.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
    });
  }
}
window.addEventListener('scroll', startCounters, { passive: true });
// Start counters immediately since hero is visible on load
setTimeout(startCounters, 500);

/* ---- PARTICLE SYSTEM (HERO) ---- */
const particleContainer = document.getElementById('particles');

function createParticles() {
  if (!particleContainer) return;
  const count = window.innerWidth < 768 ? 18 : 32;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      width: ${Math.random() * 1.6 + 0.8}px;
      height: ${Math.random() * 1.6 + 0.8}px;
      background: ${Math.random() > 0.5 ? '#e8eff7' : '#b8d4e8'};
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: ${Math.random() * 0.35 + 0.12};
      animation: particleFloat ${Math.random() * 7 + 9}s ease-in-out infinite;
      animation-delay: -${Math.random() * 12}s;
    `;
    particleContainer.appendChild(p);
  }
}

// Add particle animation keyframes (titileo sutil, sin saltos grandes)
const style = document.createElement('style');
style.textContent = `
  @keyframes particleFloat {
    0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.15; }
    50%       { transform: translateY(-10px) translateX(4px); opacity: 0.55; }
  }
`;
document.head.appendChild(style);
createParticles();

/* ---- CONTACT FORM VALIDATION & SUBMISSION ---- */
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

function validateField(input, errorEl, message) {
  if (!input.value.trim()) {
    input.classList.add('error');
    errorEl.textContent = message;
    return false;
  }
  input.classList.remove('error');
  errorEl.textContent = '';
  return true;
}

function validateEmail(input, errorEl) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.value.trim()) {
    input.classList.add('error');
    errorEl.textContent = 'El email es obligatorio.';
    return false;
  }
  if (!emailRegex.test(input.value)) {
    input.classList.add('error');
    errorEl.textContent = 'Ingresa un email válido.';
    return false;
  }
  input.classList.remove('error');
  errorEl.textContent = '';
  return true;
}

function validateSelect(select, errorEl, message) {
  if (!select.value) {
    select.classList.add('error');
    errorEl.textContent = message;
    return false;
  }
  select.classList.remove('error');
  errorEl.textContent = '';
  return true;
}

// Real-time validation on blur
document.getElementById('contact-name').addEventListener('blur', function () {
  validateField(this, document.getElementById('nameError'), 'El nombre es obligatorio.');
});
document.getElementById('contact-email').addEventListener('blur', function () {
  validateEmail(this, document.getElementById('emailError'));
});
document.getElementById('contact-producto').addEventListener('change', function () {
  validateSelect(this, document.getElementById('productoError'), 'Selecciona un producto o consulta.');
});
document.getElementById('contact-mensaje').addEventListener('blur', function () {
  validateField(this, document.getElementById('mensajeError'), 'El mensaje es obligatorio.');
});

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const nameEl     = document.getElementById('contact-name');
  const emailEl    = document.getElementById('contact-email');
  const productoEl = document.getElementById('contact-producto');
  const mensajeEl  = document.getElementById('contact-mensaje');

  const isNameValid     = validateField(nameEl, document.getElementById('nameError'), 'El nombre es obligatorio.');
  const isEmailValid    = validateEmail(emailEl, document.getElementById('emailError'));
  const isProductoValid = validateSelect(productoEl, document.getElementById('productoError'), 'Selecciona un producto o consulta.');
  const isMensajeValid  = validateField(mensajeEl, document.getElementById('mensajeError'), 'El mensaje es obligatorio.');

  if (!isNameValid || !isEmailValid || !isProductoValid || !isMensajeValid) return;

  // Simulate form submission (replace with real API call)
  const submitBtn = document.getElementById('submitContactBtn');
  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').textContent = 'Enviando...';

  setTimeout(() => {
    contactForm.hidden = true;
    formSuccess.hidden = false;
    formSuccess.focus();
  }, 1200);
});

/* ---- SET CURRENT YEAR IN FOOTER ---- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---- ACTIVE NAV LINK ON SCROLL ---- */
const sections   = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

function highlightActiveNav() {
  let current = '';
  const navOffset = navbar ? navbar.offsetHeight : 0;
  sections.forEach(section => {
    const sTop = section.offsetTop - navOffset - 60;
    if (window.scrollY >= sTop) {
      current = section.getAttribute('id');
    }
  });
  navLinkEls.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--clr-purple-light)';
    }
  });
}
window.addEventListener('scroll', highlightActiveNav, { passive: true });

/* ---- PRODUCT CARD BUTTON TO CONTACT SCROLL ---- */
document.querySelectorAll('.producto-card .btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const productoEl = document.getElementById('contact-producto');
    const card = btn.closest('.producto-card');
    if (card && productoEl) {
      if (card.classList.contains('producto-card--featured')) {
        productoEl.value = 'pro';
      } else if (card.querySelector('.producto-card__badge')?.textContent.includes('Enterprise')) {
        productoEl.value = 'enterprise';
      } else {
        productoEl.value = 'starter';
      }
    }
  });
});
