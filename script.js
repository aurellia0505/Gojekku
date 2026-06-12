/* ============================================
   script.js — Gojekku Portfolio
   Crystal Faron Theme Interactions
   ============================================ */

(function () {
  'use strict';

  // ---- Navbar: scroll state ----
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ---- Mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const spans     = navToggle ? navToggle.querySelectorAll('span') : [];

  function openNav() {
    navLinks.classList.add('open');
    document.body.style.overflow = 'hidden';
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  }

  function closeNav() {
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.contains('open') ? closeNav() : openNav();
    });
  }

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.style.color = '';
            if (a.getAttribute('href') === '#' + id) {
              a.style.color = 'var(--cyan)';
            }
          });
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach(s => sectionObserver.observe(s));

  // ---- Reveal on scroll ----
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach(el => revealObserver.observe(el));

  // ---- Metric bars animation ----
  const metricCards = document.querySelectorAll('.metric-card');
  const metricObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector('.metric-fill');
          if (fill) {
            fill.style.animation = 'none';
            void fill.offsetWidth; // reflow
            fill.style.animation = 'fillBar 1.5s cubic-bezier(0.4,0,0.2,1) both';
          }
          metricObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  metricCards.forEach(c => metricObserver.observe(c));

  // ---- Smooth scroll offset for sticky nav ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ---- Crystal steps hover ripple effect ----
  document.querySelectorAll('.crystal-steps span').forEach((step, i) => {
    step.style.transitionDelay = (i * 80) + 'ms';
  });

  // ---- Parallax prisms (subtle) ----
  const prisms = document.querySelectorAll('.hero-prism');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    prisms.forEach((prism, i) => {
      const speed = (i + 1) * 0.08;
      prism.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });

  // ---- HMW cards stagger ----
  document.querySelectorAll('.hmw-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 80) + 'ms';
  });

  // ---- Persona cards stagger ----
  document.querySelectorAll('.persona-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 100) + 'ms';
  });

  // ---- Info cards stagger ----
  document.querySelectorAll('.info-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 120) + 'ms';
  });

  // ---- Footer year update ----
  const yearEl = document.querySelector('.footer-bottom p');
  if (yearEl) {
    const yr = new Date().getFullYear();
    yearEl.innerHTML = yearEl.innerHTML.replace('2025', yr);
  }

  console.log('%cGojekku Portfolio 🚀 Crystal Faron Theme', 'color:#00B4D8; font-weight:700; font-size:14px');
})();