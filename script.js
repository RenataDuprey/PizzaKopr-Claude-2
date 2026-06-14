/* =========================================
   PIZZAKOPR – script.js
   ========================================= */

'use strict';

/* --- NAV: scroll class + mobile menu --- */
const nav       = document.getElementById('nav');
const burger    = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

const onScroll = () => {
  const scrolled = window.scrollY > 40;
  nav.classList.toggle('scrolled', scrolled);
  document.getElementById('float-call').classList.toggle('visible', scrolled);
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

burger.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

/* Close mobile menu on link click */
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* Close on outside click */
document.addEventListener('click', e => {
  if (!nav.contains(e.target) && !mobileMenu.hidden) {
    mobileMenu.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

/* --- HERO: Ken Burns on load --- */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => document.querySelector('.hero')?.classList.add('loaded'), 100);
});

/* --- REVEAL ON SCROLL (IntersectionObserver) --- */
const revealEls = document.querySelectorAll('.reveal, .reveal-scale');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        /* Stagger cards in grids */
        const delay = entry.target.closest('.services__grid, .gallery__grid')
          ? Array.from(entry.target.parentNode.children).indexOf(entry.target) * 80
          : 0;
        setTimeout(() => entry.target.classList.add('revealed'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
} else {
  /* Fallback: show all immediately */
  revealEls.forEach(el => el.classList.add('revealed'));
}

/* --- SMOOTH ANCHOR SCROLL with nav offset --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* --- ACTIVE NAV LINK on scroll --- */
const sections  = document.querySelectorAll('main section[id]');
const navLinks  = document.querySelectorAll('.nav__links a');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.removeAttribute('aria-current'));
      const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
      if (active) active.setAttribute('aria-current', 'page');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

/* --- LAZY IMAGE FADE-IN --- */
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  img.style.opacity = '0';
  img.style.transition = 'opacity .5s ease';
  if (img.complete) {
    img.style.opacity = '1';
  } else {
    img.addEventListener('load', () => { img.style.opacity = '1'; });
  }
});
