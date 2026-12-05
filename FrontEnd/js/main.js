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

const customerPhotos = [
  {
    src: 'images/CustomerPhotos/LEXIPHOTO_1.JPG',
    alt: 'Customer photo by Lexi'
  },
  {
    src: 'images/CustomerPhotos/LEXIPHOTO_2.JPG',
    alt: 'Customer photo by Lexi'
  },
  {
    src: 'images/CustomerPhotos/LEXIPHOTO_3.JPG',
    alt: 'Customer photo by Lexi'
  },
  {
    src: 'images/CustomerPhotos/LEXIPHOTO_4.JPG',
    alt: 'Customer photo by Lexi'
  },
  {
    src: 'images/CustomerPhotos/LEXIPHOTO_5.JPG',
    alt: 'Customer photo by Lexi'
  }
];

const instagramStoryPhotos = [
  { src: 'images/CustomerPhotos/Carousel2/STORY_01.jpg', alt: 'Customer photo 01' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_01.1_NEW.jpg', alt: 'Customer photo 01.1' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_01.2_NEW.jpg', alt: 'Customer photo 01.2' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_02.jpg', alt: 'Customer photo 02' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_03.jpg', alt: 'Customer photo 03' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_04.jpg', alt: 'Customer photo 04' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_05.jpg', alt: 'Customer photo 05' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_06.jpg', alt: 'Customer photo 06' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_07.jpg', alt: 'Customer photo 07' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_08.jpg', alt: 'Customer photo 08' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_09.jpg', alt: 'Customer photo 09' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_10.jpg', alt: 'Customer photo 10' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_11.jpg', alt: 'Customer photo 11' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_12.jpg', alt: 'Customer photo 12' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_13.jpg', alt: 'Customer photo 13' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_14.jpg', alt: 'Customer photo 14' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_15.jpg', alt: 'Customer photo 15' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_16.jpg', alt: 'Customer photo 16' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_17.jpg', alt: 'Customer photo 17' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_17.1_NEW.jpg', alt: 'Customer photo 17.1' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_18.jpg', alt: 'Customer photo 18' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_19.jpg', alt: 'Customer photo 19' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_20.jpg', alt: 'Customer photo 20' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_21.jpg', alt: 'Customer photo 21' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_22.jpg', alt: 'Customer photo 22' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_23.jpg', alt: 'Customer photo 23' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_24.jpg', alt: 'Customer photo 24' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_25.jpg', alt: 'Customer photo 25' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_26.jpg', alt: 'Customer photo 26' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_27.jpg', alt: 'Customer photo 27' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_28.jpg', alt: 'Customer photo 28' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_29.jpg', alt: 'Customer photo 29' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_30.jpg', alt: 'Customer photo 30' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_31.jpg', alt: 'Customer photo 31' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_32.jpg', alt: 'Customer photo 32' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_33.jpg', alt: 'Customer photo 33' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_34.jpg', alt: 'Customer photo 34' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_35.jpg', alt: 'Customer photo 35' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_36.jpg', alt: 'Customer photo 36' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_37.jpg', alt: 'Customer photo 37' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_38.jpg', alt: 'Customer photo 38' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_39.jpg', alt: 'Customer photo 39' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_41.jpg', alt: 'Customer photo 41' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_42.jpg', alt: 'Customer photo 42' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_43.jpg', alt: 'Customer photo 43' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_44.jpg', alt: 'Customer photo 44' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_45.jpg', alt: 'Customer photo 45' },
  { src: 'images/CustomerPhotos/Carousel2/STORY_46.jpg', alt: 'Customer photo 46' }
];

// NYC Mami on the Move (@nyc_mami_on_the_move_nynjpact)
// Folder: images/CustomerPhotos/Carousel3/
const influencerPhotos = [
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_1.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_2.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_3.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_4.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_5.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_6.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_7.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_8.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_9.jpg', alt: 'Photo by Google' },
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_10.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_11.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_12.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_13.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_14.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_15.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_16.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_17.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_18.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_19.jpg', alt: 'Photo by Google'},
  { src: 'images/CustomerPhotos/Carousel3/Google_pic_20.jpg', alt: 'Photo by Google'},

];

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

  /* ── 5. INDEPENDENT PHOTO SLOTS ────────────────────── */
  const photoSets = { customerPhotos, instagramStoryPhotos, influencerPhotos };
  document.querySelectorAll('.photo-slot').forEach((slot) => {
    const photos = photoSets[slot.dataset.photoSet] || [];
    const viewport = slot.querySelector('.photo-slot__viewport');
    const track = slot.querySelector('.photo-slot__track');
    if (!viewport || !track || photos.length === 0) return;

    let currentPhoto = 0;
    let startX = 0;
    let dragged = false;
    let isAnimating = false;
    let activeImage;
    let nextImage;

    photos.forEach((photo) => {
      const card = document.createElement('div');
      card.className = 'photo-slot__card';
      const image = document.createElement('img');
      image.className = 'photo-slot__slide';
      image.src = photo.src;
      image.alt = photo.alt;
      image.loading = 'lazy';
      image.draggable = false;
      const fold = document.createElement('span');
      fold.className = 'photo-slot__fold';
      fold.setAttribute('aria-hidden', 'true');
      card.append(image, fold);
      track.append(card);
    });
    const images = [...track.querySelectorAll('.photo-slot__slide')];
    activeImage = images[0];
    activeImage.classList.add('is-current');
    activeImage.parentElement.classList.add('is-current');
    if (images[1]) {
      images[1].parentElement.style.opacity = '1';
      images[1].parentElement.style.transform = 'translate(0, 0) rotate(0)';
    }

    const advancePhoto = (direction) => {
      if (isAnimating || images.length < 2) return;
      isAnimating = true;
      const nextIndex = (currentPhoto + direction + photos.length) % photos.length;
      nextImage = images[nextIndex];
      const activeCard = activeImage.parentElement;
      const nextCard = nextImage.parentElement;
      nextImage.style.transition = 'none';
      nextImage.style.opacity = '1';
      nextCard.style.transition = 'none';
      nextCard.style.transform = 'translate(0, 0) rotate(0)';
      nextCard.style.opacity = '1';
      requestAnimationFrame(() => {
        activeCard.style.transition = 'transform 0.4s cubic-bezier(.55,.06,.68,.19), opacity 0.4s ease';
        nextCard.style.transition = 'transform 0.4s cubic-bezier(.22,.61,.36,1)';
        activeCard.style.transform = 'translate(-115%, 35%) rotate(-12deg)';
        activeCard.style.opacity = '0';
      });
      window.setTimeout(() => {
        activeCard.style.transition = 'none';
        activeCard.style.transform = 'translateX(105%) rotate(8deg)';
        activeCard.style.opacity = '0';
        activeImage.classList.remove('is-current');
        activeCard.classList.remove('is-current');
        nextCard.style.cssText = '';
        nextImage.classList.add('is-current');
        nextCard.classList.add('is-current');
        activeImage = nextImage;
        currentPhoto = nextIndex;
        isAnimating = false;
      }, 430);
    };

    viewport.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      startX = event.clientX;
      viewport.dataset.startY = event.clientY;
      dragged = false;
      activeImage.parentElement.style.transition = 'none';
      viewport.setPointerCapture(event.pointerId);
    });
    viewport.addEventListener('pointermove', (event) => {
      if (isAnimating || !viewport.hasPointerCapture(event.pointerId)) return;
      const distance = event.clientX - startX;
      const verticalDistance = event.clientY - Number(viewport.dataset.startY);
      if (Math.abs(distance) < 4 && Math.abs(verticalDistance) < 4) return;
      dragged = true;
      const progress = Math.min(Math.max((-distance + verticalDistance) / (viewport.clientWidth * 1.2), 0), 1);
      const nextIndex = (currentPhoto + 1) % photos.length;
      nextImage = images[nextIndex];
      nextImage.style.transition = 'none';
      nextImage.parentElement.style.transition = 'none';
      nextImage.parentElement.style.transform = 'translate(0, 0) rotate(0)';
      nextImage.style.opacity = '1';
      activeImage.parentElement.style.transform = `translate(${distance}px, ${verticalDistance}px) rotate(${(-distance + verticalDistance) / viewport.clientWidth * -8}deg)`;
      activeImage.style.opacity = String(1 - progress * 0.35);
    });
    viewport.addEventListener('pointerup', (event) => {
      if (isAnimating) return;
      const distance = event.clientX - startX;
      const verticalDistance = event.clientY - Number(viewport.dataset.startY);
      if (-distance + verticalDistance > 50) {
        advancePhoto(1);
      } else {
        activeImage.parentElement.style.transition = 'none';
        activeImage.parentElement.style.transform = '';
        activeImage.style.opacity = '1';
        if (nextImage && dragged) nextImage.parentElement.style.cssText = '';
        if (!dragged) advancePhoto(1);
      }
      viewport.releasePointerCapture(event.pointerId);
    });
    viewport.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        advancePhoto(1);
      }
    });
  });

  /* ── 6. HERO CONTENT ENTRANCE ───────────────────────── */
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

  /* ── 7. PAGE HERO ENTRANCE (inner pages) ────────────── */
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

  /* ── 8. SCROLL REVEAL ───────────────────────────────── */
  /*
     Add the class "reveal" to any element you want to animate in.
     Cards below are auto-detected; for one-off elements add class="reveal" in HTML.
  */
  const REVEAL_SELECTORS = [
    '.testimonial-card',
    '.staff-card',
    '.photo-slot',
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

  /* ── 9. MENU STICKY NAV (menu page) ────────────────── */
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
