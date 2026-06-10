/* ===================================
   CAFÉ DE KROON – SNEEK
   Main JavaScript
   =================================== */

'use strict';

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (navMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// Active nav on scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', () => {
  updateNavbar();
  updateActiveNav();
  updateBackTop();
}, { passive: true });

updateNavbar();

// ===== HERO LOADED =====
window.addEventListener('load', () => {
  document.querySelector('.hero')?.classList.add('loaded');
});

// ===== HERO PARTICLES =====
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${20 + Math.random() * 70}%;
      width: ${2 + Math.random() * 3}px;
      height: ${2 + Math.random() * 3}px;
      animation-delay: ${Math.random() * 8}s;
      animation-duration: ${5 + Math.random() * 8}s;
      opacity: ${0.3 + Math.random() * 0.5};
    `;
    if (Math.random() > 0.5) {
      p.style.background = '#FFD700';
    }
    container.appendChild(p);
  }
}

createParticles();

// ===== PARALLAX HERO =====
function heroParallax() {
  const heroBg = document.querySelector('.hero-bg');
  const heroContent = document.querySelector('.hero-content');
  if (!heroBg) return;

  const scrollY = window.scrollY;
  const heroH = document.querySelector('.hero').offsetHeight;

  if (scrollY < heroH) {
    heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.3}px)`;
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
      heroContent.style.opacity = 1 - (scrollY / heroH) * 1.8;
    }
  }
}

window.addEventListener('scroll', heroParallax, { passive: true });

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ===== BACK TO TOP =====
const backTop = document.getElementById('backTop');

function updateBackTop() {
  if (window.scrollY > 500) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
}

backTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== COUNTDOWN TO SNEEKWEEK =====
function updateCountdown() {
  // Sneekweek 2025: opening night vrijdag 31 juli om 20:00
  const sneekweek = new Date('2025-07-31T20:00:00');
  const now = new Date();
  const diff = sneekweek - now;

  if (diff <= 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const pad = n => String(n).padStart(2, '0');

  const dEl = document.getElementById('days');
  const hEl = document.getElementById('hours');
  const mEl = document.getElementById('minutes');
  const sEl = document.getElementById('seconds');

  if (dEl) dEl.textContent = pad(days);
  if (hEl) hEl.textContent = pad(hours);
  if (mEl) mEl.textContent = pad(minutes);
  if (sEl) sEl.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== DJ FORM =====
const djForm = document.getElementById('djForm');

djForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = djForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  btn.textContent = 'Verstuurd! ✓';
  btn.style.background = '#27ae60';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    btn.disabled = false;
    djForm.reset();
  }, 4000);
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;

    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth'
    });
  });
});

// ===== IMAGE HOVER ZOOM =====
document.querySelectorAll('.drink-img, .over-image, .wk-image, .sw-photo').forEach(el => {
  el.addEventListener('mouseenter', function () {
    const img = this.querySelector('img');
    if (img) img.style.transform = 'scale(1.06)';
  });
  el.addEventListener('mouseleave', function () {
    const img = this.querySelector('img');
    if (img) img.style.transform = '';
  });
});

// ===== SOCIAL ITEMS STAGGER =====
const socialObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = entry.target.querySelectorAll('.social-item');
      items.forEach((item, i) => {
        item.style.transitionDelay = `${i * 0.07}s`;
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      });
      socialObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const socialGrid = document.querySelector('.social-grid');
if (socialGrid) {
  socialGrid.querySelectorAll('.social-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  socialObserver.observe(socialGrid);
}

// ===== INTRO BLOCK ANIMATION =====
const introObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeUp 0.9s ease both';
      introObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const introBlock = document.querySelector('.intro-block');
if (introBlock) {
  introBlock.style.opacity = '0';
  introObserver.observe(introBlock);
}

// ===== STAT COUNTER ANIMATION =====
function animateStats() {
  document.querySelectorAll('.stat strong').forEach(el => {
    // Just highlight them when visible
    el.style.color = 'var(--orange)';
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateStats();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.over-stats');
if (statsEl) statsObserver.observe(statsEl);

// ===== SNEEKWEEK BG SUBTLE ANIMATION =====
const sneekBg = document.querySelector('.sneekweek-bg img');
if (sneekBg) {
  window.addEventListener('scroll', () => {
    const section = document.getElementById('sneekweek');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const progress = -rect.top / rect.height;
    if (progress > 0 && progress < 1) {
      sneekBg.style.transform = `scale(1.1) translateY(${progress * 40}px)`;
    }
  }, { passive: true });
}

// ===== LINEUP CARD HOVER =====
document.querySelectorAll('.lineup-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-4px)';
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// Add transition to lineup cards
document.querySelectorAll('.lineup-card').forEach(card => {
  card.style.transition = 'background 0.3s ease, border-color 0.3s ease, transform 0.3s ease';
});

// ===== CURSOR GLOW ON HERO =====
const hero = document.querySelector('.hero');
if (hero && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty('--mx', `${x}%`);
    hero.style.setProperty('--my', `${y}%`);
  });
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

console.log('%cCafé de Kroon – Sneek 🍺', 'font-size: 18px; font-weight: bold; color: #FF6B00; background: #0d0d0d; padding: 10px 20px;');
console.log('%cWaar Sneek samenkomt.', 'font-size: 12px; color: #888; padding: 0 20px 10px;');
