/* ============================================================
   MICCO CAFE — main.js
   ============================================================
   EASY EDITING GUIDE
   ------------------
   SLIDESHOW SPEED:   change SLIDE_INTERVAL (milliseconds)
   ANIMATION SPEED:   change REVEAL_DURATION / STAGGER_DELAY
   SCROLL OFFSET:     change NAV_OBSERVER_ROOT_MARGIN
   ============================================================ */

const SLIDE_INTERVAL   = 5000;   // ms between hero slides
const REVEAL_DURATION  = 200;    // ms for fade-in animations
const STAGGER_DELAY    = 40;     // ms between staggered card reveals
const NAV_OBSERVER_ROOT_MARGIN = '-30% 0px -60% 0px';

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. MOBILE NAV TOGGLE ───────────────────────────── */
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileNav = document.querySelector('.nav__mobile');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      // Animate hamburger → ✕
      hamburger.classList.toggle('is-open', isOpen);
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── 2. MARK ACTIVE NAV LINK ────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── 3. NAV SCROLL SHADOW ───────────────────────────── */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('nav--scrolled', window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 4. HERO SLIDESHOW ──────────────────────────────── */
  const slides = document.querySelectorAll('.hero__slide');
  const dots   = document.querySelectorAll('.hero__dot');
  let current  = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  if (slides.length > 0) {
    goTo(0);
    timer = setInterval(() => goTo(current + 1), SLIDE_INTERVAL);

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        clearInterval(timer);
        goTo(i);
        timer = setInterval(() => goTo(current + 1), SLIDE_INTERVAL);
      });
    });

    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mouseenter', () => clearInterval(timer));
      hero.addEventListener('mouseleave', () => {
        timer = setInterval(() => goTo(current + 1), SLIDE_INTERVAL);
      });
    }
  }

  /* ── 5. HERO CONTENT ENTRANCE ───────────────────────── */
  const heroContent = document.querySelector('.hero__content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(28px)';
    heroContent.style.transition = `opacity 1s ease 0.3s, transform 1s ease 0.3s`;
    requestAnimationFrame(() => {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    });
  }

  /* ── 6. PAGE HERO ENTRANCE (inner pages) ────────────── */
  const pageHero = document.querySelector('.page-hero');
  if (pageHero) {
    [...pageHero.children].forEach((child, i) => {
      child.style.opacity    = '0';
      child.style.transform  = 'translateY(20px)';
      child.style.transition = `opacity 0.7s ease ${i * 120}ms, transform 0.7s ease ${i * 120}ms`;
      requestAnimationFrame(() => {
        child.style.opacity   = '1';
        child.style.transform = 'translateY(0)';
      });
    });
  }

  /* ── 7. SCROLL REVEAL ───────────────────────────────── */
  /*
     Add the class "reveal" to any element you want to animate in.
     Cards below are auto-detected; for one-off elements add class="reveal" in HTML.
  */
  const REVEAL_SELECTORS = [
    '.testimonial-card',
    '.staff-card',
    '.value-item',
    '.visit-note',
    '.gallery__item',
    '.intro__text',
    '.intro__image',
    '.about-story__text',
    '.about-story__image',
    '.team__text',
    '.team__image',
    '.visit-block',
    '.hours-strip',
    '.reveal',              // generic opt-in class
    '.section-header',
  ];

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el    = entry.target;
        const delay = parseInt(el.dataset.revealDelay || '0', 10);
        setTimeout(() => {
          el.classList.add('is-revealed');
        }, delay);
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.08 });

    // Auto-stagger siblings in grids
    const gridParents = document.querySelectorAll(
      '.testimonials__grid, .staff__grid, .gallery, .values__grid, .visit-notes__grid'
    );
    gridParents.forEach(parent => {
      [...parent.children].forEach((child, i) => {
        child.dataset.revealDelay = i * STAGGER_DELAY;
      });
    });

    document.querySelectorAll(REVEAL_SELECTORS.join(',')).forEach(el => {
      el.classList.add('will-reveal');
      revealObserver.observe(el);
    });
  }

  /* ── 8. MENU STICKY NAV (menu page) ────────────────── */
  const menuSections = document.querySelectorAll('.menu-section');
  const catLinks     = document.querySelectorAll('.menu-cat-link');
  if (menuSections.length > 0 && catLinks.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          catLinks.forEach(link =>
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`)
          );
        }
      });
    }, { rootMargin: NAV_OBSERVER_ROOT_MARGIN });
    menuSections.forEach(sec => observer.observe(sec));
  }

});
