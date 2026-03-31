/* =========================================
   WANDERVISTA — script.js
   ========================================= */

'use strict';

/* -------- SCROLL PROGRESS BAR -------- */
const scrollProgress = document.getElementById('scroll-progress');
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + '%';
}

/* -------- NAVBAR SCROLL EFFECT -------- */
const navbar = document.getElementById('navbar');
function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/* -------- PARALLAX HERO BACKGROUND -------- */
const heroBg = document.getElementById('hero-bg');
function updateParallax() {
  if (!heroBg) return;
  const scrollY = window.scrollY;
  const heroH = document.getElementById('hero').offsetHeight;
  if (scrollY < heroH) {
    heroBg.style.transform = `scale(1.08) translateY(${scrollY * 0.3}px)`;
  }
}

/* -------- MOUSE PARALLAX (floating elements) -------- */
const floatEls = document.querySelectorAll('.float-el');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  floatEls.forEach((el, i) => {
    const depth = 0.01 + (i % 4) * 0.008;
    el.style.transform = `translate(${dx * 25 * depth * 100}px, ${dy * 20 * depth * 100}px)`;
  });
});

/* -------- HAMBURGER MENU -------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* -------- SMOOTH SCROLL REVEAL -------- */
const revealEls = document.querySelectorAll('.reveal, .reveal-up, .reveal-delay');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

/* -------- ANIMATED STAT COUNTERS -------- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current = Math.min(Math.round(increment * step), target);
    if (target >= 1000) {
      el.textContent = current.toLocaleString();
    } else {
      el.textContent = current;
    }
    if (step >= steps) clearInterval(timer);
  }, duration / steps);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(n => statsObserver.observe(n));

/* -------- TESTIMONIAL SLIDER -------- */
const testiTrack = document.getElementById('testi-track');
const testiDots  = document.getElementById('testi-dots');
const testiPrev  = document.getElementById('testi-prev');
const testiNext  = document.getElementById('testi-next');
const testiCards = testiTrack ? testiTrack.querySelectorAll('.testi-card') : [];

let currentTesti = 0;
let testiInterval;

function showTesti(index) {
  testiCards.forEach((c, i) => c.classList.toggle('active', i === index));
  document.querySelectorAll('.testi-dot').forEach((d, i) => d.classList.toggle('active', i === index));
  currentTesti = index;
}

function buildDots() {
  testiCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.addEventListener('click', () => { showTesti(i); resetAutoplay(); });
    testiDots.appendChild(dot);
  });
}

function resetAutoplay() {
  clearInterval(testiInterval);
  testiInterval = setInterval(() => {
    showTesti((currentTesti + 1) % testiCards.length);
  }, 5000);
}

if (testiCards.length) {
  buildDots();
  testiPrev.addEventListener('click', () => {
    showTesti((currentTesti - 1 + testiCards.length) % testiCards.length);
    resetAutoplay();
  });
  testiNext.addEventListener('click', () => {
    showTesti((currentTesti + 1) % testiCards.length);
    resetAutoplay();
  });
  resetAutoplay();
}

/* -------- DRAG-TO-SCROLL GALLERY -------- */
const galleryWrap  = document.querySelector('.gallery-scroll-wrap');
const galleryTrack = document.getElementById('gallery-track');

if (galleryWrap) {
  let isDown = false, startX, scrollLeft;

  galleryWrap.addEventListener('mousedown', e => {
    isDown = true;
    galleryWrap.classList.add('active');
    startX     = e.pageX - galleryWrap.offsetLeft;
    scrollLeft = galleryWrap.scrollLeft;
  });
  galleryWrap.addEventListener('mouseleave', () => { isDown = false; });
  galleryWrap.addEventListener('mouseup',    () => { isDown = false; });
  galleryWrap.addEventListener('mousemove',  e => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - galleryWrap.offsetLeft;
    const walk = (x - startX) * 1.6;
    galleryWrap.scrollLeft = scrollLeft - walk;
  });

  // Auto-scroll the gallery slowly
  let autoScrollDir = 1;
  let autoScrollPos = 0;
  function autoScroll() {
    if (!isDown) {
      autoScrollPos += 0.6 * autoScrollDir;
      const maxScroll = galleryTrack.scrollWidth - galleryWrap.clientWidth;
      if (autoScrollPos >= maxScroll) autoScrollDir = -1;
      if (autoScrollPos <= 0)         autoScrollDir =  1;
      galleryWrap.scrollLeft = autoScrollPos;
    }
    requestAnimationFrame(autoScroll);
  }
  autoScroll();
}

/* -------- NAVBAR ACTIVE LINK HIGHLIGHT -------- */
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks  = document.querySelectorAll('.nav-links a');
function updateActiveLink() {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 160) current = s.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--sky)';
    }
  });
}

/* -------- PACKAGE CARD TILT (subtle 3D hover) -------- */
document.querySelectorAll('.pkg-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-8px) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* -------- WHY CARD BOUNCE -------- */
document.querySelectorAll('.why-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .35s ease, border-bottom-color .35s ease';
    card.style.transform = 'translateY(-8px) scale(1.025)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    setTimeout(() => { card.style.transition = ''; }, 300);
  });
});

/* -------- DESTINATION CARD STAGGER LOAD -------- */
const destCards = document.querySelectorAll('.dest-card');
const destObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 80);
      destObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
destCards.forEach(c => {
  c.style.opacity = '0';
  c.style.transform = 'translateY(24px)';
  c.style.transition = 'opacity .6s ease, transform .6s ease';
  destObserver.observe(c);
});

/* -------- NEWSLETTER FORM -------- */
const newsletterBtn = document.querySelector('.newsletter-form button');
const newsletterInput = document.querySelector('.newsletter-form input');
if (newsletterBtn && newsletterInput) {
  newsletterBtn.addEventListener('click', () => {
    const email = newsletterInput.value.trim();
    if (!email || !email.includes('@')) {
      newsletterInput.style.borderColor = '#ef4444';
      setTimeout(() => newsletterInput.style.borderColor = '', 1500);
      return;
    }
    newsletterBtn.textContent = '✓';
    newsletterBtn.style.background = 'var(--green)';
    newsletterInput.value = '';
    newsletterInput.placeholder = 'You\'re subscribed! 🎉';
    setTimeout(() => {
      newsletterBtn.textContent = '→';
      newsletterBtn.style.background = '';
      newsletterInput.placeholder = 'your@email.com';
    }, 3000);
  });
}

/* -------- SEARCH BUTTON RIPPLE -------- */
const searchBtn = document.querySelector('.btn-search');
if (searchBtn) {
  searchBtn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      background:rgba(255,255,255,.4);
      width:10px; height:10px;
      left:${e.clientX - rect.left - 5}px;
      top:${e.clientY - rect.top - 5}px;
      transform:scale(0);
      animation:rippleAnim .5s ease-out forwards;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

/* -------- INJECT RIPPLE KEYFRAME -------- */
const style = document.createElement('style');
style.textContent = `@keyframes rippleAnim { to { transform:scale(40); opacity:0; } }`;
document.head.appendChild(style);

/* -------- SCROLL EVENT (combined) -------- */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateScrollProgress();
      updateNavbar();
      updateParallax();
      updateActiveLink();
      ticking = false;
    });
    ticking = true;
  }
});

/* -------- INITIAL CALLS -------- */
updateNavbar();
updateScrollProgress();
