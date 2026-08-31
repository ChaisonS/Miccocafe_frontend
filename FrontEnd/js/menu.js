/* ============================================================
   MICCO CAFE — menu.js
   Tab-based menu with card flip-out / fly-in animation
   ============================================================

   Each category has:
     id       {string}  - unique key, used for the tab
     label    {string}  - display name shown on the tab
     eyebrow  {string}  - small label above the section title
     items    {array}   - list of menu item objects

   Each menu item object has:
     name     {string}  - dish name
     desc     {string}  - short description
     price    {string}  - e.g. "$8.05"
     img      {string}  - image URL
     imgAlt   {string}  - descriptive alt text
     tags     {string[]} - optional badges, e.g. ["popular"]

   To add an item: push an object into the right category's items[].
   To add a category: push a new category object into MENU below,
     everything else (tab, animation, rendering) is automatic.
   ============================================================ */

const MENU = window.MENU_DATA || [];


/* ============================================================
   TEMPLATE: single menu item card → HTML string
   ============================================================ */
function menuItemTemplate(item) {
  const tagsHTML = item.tags && item.tags.length
    ? `<div class="menu-item__tags">${item.tags.map(t => `<span class="menu-tag">${t}</span>`).join('')}</div>`
    : '';

  return `
    <div class="menu-item">
      <div class="menu-item__image">
        <img src="${item.img}" alt="${item.imgAlt}" loading="lazy" />
      </div>
      <div class="menu-item__body">
        <div class="menu-item__info">
          <h4>${item.name}</h4>
          ${tagsHTML}
        </div>
        <span class="menu-item__price">${item.price}</span>
      </div>
    </div>
  `;
}


/* ============================================================
   ANIMATION: flip current cards out, then fly new ones in
   direction: 'left' | 'right' (which way new cards come FROM)
   ============================================================ */
const FLIP_DURATION  = 180;   // ms — how long exit animation takes
const STAGGER_MS     = 20;    // ms between each card flying in

function animateOut(cards) {
  return new Promise(resolve => {
    if (!cards.length) { resolve(); return; }
    cards.forEach((card, i) => {
      card.style.transition = `opacity ${FLIP_DURATION}ms ease, transform ${FLIP_DURATION}ms ease`;
      card.style.transitionDelay = `${i * 30}ms`;
      card.style.opacity    = '0';
      card.style.transform  = 'rotateY(90deg) scale(0.85)';
    });
    setTimeout(resolve, FLIP_DURATION + cards.length * 30 + 40);
  });
}

function animateIn(cards, direction) {
  const fromX = direction === 'right' ? '60px' : '-60px';
  // Set starting position instantly (no transition yet)
  cards.forEach(card => {
    card.style.transition = 'none';
    card.style.opacity    = '0';
    card.style.transform  = `translateX(${fromX}) rotateY(-25deg)`;
  });
  // Force reflow so browsers register the starting state
  cards[0]?.offsetHeight;
  // Now animate each card in with a stagger
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.style.transition = `opacity 420ms ease, transform 420ms cubic-bezier(0.22, 1, 0.36, 1)`;
      card.style.opacity    = '1';
      card.style.transform  = 'translateX(0) rotateY(0deg)';
    }, i * STAGGER_MS);
  });
}


/* ============================================================
   RENDER: switch to a category
   ============================================================ */
let currentIndex = 0;
let isAnimating  = false;

async function switchCategory(newIndex) {
  if (newIndex === currentIndex || isAnimating) return;
  isAnimating = true;

  const direction = newIndex > currentIndex ? 'right' : 'left';
  const grid      = document.getElementById('menu-grid');
  const oldCards  = Array.from(grid.querySelectorAll('.menu-item'));

  // Update tab active state
  document.querySelectorAll('.menu-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === newIndex);
    tab.setAttribute('aria-selected', i === newIndex);
  });

  // Animate old cards out
  await animateOut(oldCards);

  // Swap content
  const category = MENU[newIndex];
  document.getElementById('menu-eyebrow').textContent = category.eyebrow;
  document.getElementById('menu-title').textContent   = category.label;
  grid.innerHTML = category.items.map(menuItemTemplate).join('');

  currentIndex = newIndex;

  // Animate new cards in
  const newCards = Array.from(grid.querySelectorAll('.menu-item'));
  animateIn(newCards, direction);

  const lastDelay = (newCards.length - 1) * STAGGER_MS + 420;
  setTimeout(() => { isAnimating = false; }, lastDelay);
}


/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const tabBar  = document.querySelector('.menu-tabs');

  // Build tabs
  MENU.forEach((category, i) => {
    const btn = document.createElement('button');
    btn.className   = 'menu-tab' + (i === 0 ? ' active' : '');
    btn.textContent = category.label;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0);
    btn.addEventListener('click', () => switchCategory(i));
    tabBar.appendChild(btn);
  });

  // Render first category (no animation on first load)
  const first = MENU[0];
  document.getElementById('menu-eyebrow').textContent = first.eyebrow;
  document.getElementById('menu-title').textContent   = first.label;
  const grid = document.getElementById('menu-grid');
  grid.innerHTML = first.items.map(menuItemTemplate).join('');

  // Fly first cards in from the right on page load
  const firstCards = Array.from(grid.querySelectorAll('.menu-item'));
  animateIn(firstCards, 'right');
});
