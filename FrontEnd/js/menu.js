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

const SOURCE_MENU = window.MENU_DATA || [];
const sourceById = new Map(SOURCE_MENU.map(category => [category.id, category]));

const MENU_FOLDER_FILES = {
  coffee: `01_americano.JPG|02_latte.JPG|03_flavored latte.JPG|04_cappucino.png|05_cortado.jpg|06_coconut latte.JPG|07_mocha.png|08_caramel macchiato.png|09_brown_sugar_oatmilk_espresso.JPG|10_affogato.png|11_tiramisu cold brew.png|12_Hot cocoa.png`,
  tea: `01_da_hong_pao.JPG|02_earl_grey_black_tea.JPG|03_jasmine_greentea.JPG|04_ruby_red_tea.JPG|05_roasted_oolong_tea.JPG|06_white_peach_tea.JPG|07_summer_fruit_tea.JPG|08_earlgreymilktea.png|09_jasminemilktea.png|10_ruby_red_milk_tea.png|11_roasted_oolong_milk_tea.png|12_white_peach_milk_tea.png|13_Taro_milk_tea.png|14_thai_tea.png`,
  matcha: `01_matcha_tea.JPG|02_matcha_latte.JPG|03_micco_matcha.JPG|04_brown_sugar_matcha_latte.JPG|05_strawberry_matcha_latte.JPG|06_mango_matcha_latte.JPG|07_peach_matcha_yakult.JPG|08_Tai_Tea_Matcha.JPG`,
  frozen: `01_GrapeSlushie.JPG|02_mango_coconut_smoothie.JPG|03_pina_coconut_smoothie.JPG|04_ThaiTeaFrappe.JPG|05_MatchaFrappe.JPG|06_coffee_frappe.JPG|07_chocolate_frappe.JPG`,
  miccoSpecials: `01_CrèmeBrûléeBrownSugarBobaLatte.JPG|02_mango_sago.JPG|03_GreenBeanSlush.JPG|04_black_tea_float.JPG|05_mango_float.JPG|06_coffee_float.JPG|07_espresso_float.JPG|08_golden_mango_ade.JPEG|09_pineapple_paradise_ade.JPEG|10_okinawa_sparkling_lemonade.JPEG|11_pink_citrus_ade.JPEG|12_purple_berry_ade.JPEG`,
  breakfast: `01_breakfast_roll_(bacon_ham_avocado).png|02_meat_floss_breakfast_roll.png|03_ham_micco_platter.JPG|04_bacon_micco_platter.JPG|05_sausage_micco_platter.JPG|06_avocado_micco_platter.JPG|07_omelette.png|08_Strawberry_Jam_Fluffy_Pancake.png|09_blueberry_fluffy_pancakes.png|10_Custard_French_Toast.png|11_breakfast_waffle.png|12_breakfast_waffle_w_mixed_berries.png`,
  asianBreakfast: `01_bacon_breakfast_sandwich.JPG|02_ham_breakfast_sandwich.JPG|03_tuna_breakfast_sandwich.JPG|04_dan_bing.png|05_fan_tuan.png`,
  food: `01_garden_salad.png|02_grated_egg_salad.png|03_micco_salad.png|04_harvest_chicken_bowl.png|05_balsamic_avocado_toasts.png|06__street_corn_avocado_toast.png|07_caprese_avocado_toasts.png|08_chili_egg_avocado_toasts.png|09_breakfast_avocado_toasts.png|10_salmon_avocado_toast.png|11_Spicy_Chicken_Fajita_Panini.png|12_Pesto_Chicken_Panini.png|13_Chipotle_Chicken_Panini.png|14_Chicken_Salad_w_Lettuce_on_Croissant_specialty_sandwich.png|15_Ham_Swiss_Cheese_w_Lettuce_on_Croissant_specialty_sandwich.png|16_Turkey_Swiss_Cheese_w_Lettuce_on_Croissant_specialty_sandwich.png|17_egg_white_avocado_w_arugula_crossaint.png|18_BLT.png|19_Grilled_Cheese_Sandwich.png|21_Crispy_chicken_tenders_6pcs.jpg|22_crispy_chicken_tenders_combo_3pcs.jpg|23_chicken_salad_on_waffle.JPEG|23_garlic_waffle_fries.JPG|24_Onion_rings.jpg|25_french_fries.jpg|26_Sweet_potato_fries_with_plumb_powder.JPG`,
  dessert: `01_Mixed_Berries_Waffle_Sundae.png|02_Matcha_Waffle_Sundae.png|03_Salted_Caramel_Brownie_Waffle_Sundae.png|04_Banana_and_Strawberry_Waffle_Sundae.png|05_lava_cake_USE.JPEG|06_Nutella_Strawberry_Rectangle_Waffle.png|07_Strawberry_Banana_Rectangle_Waffle.png`,
  asianDessert: `01_peanut_douhua.JPG|02_boba_douhua.JPG|03_SnowPearSoup.JPG|04_taro_coconut_sago.png|05_red_bean_taro_ball_shaved_ice.JPG|06_boba_taro_ball_shaved_ice.JPG|07_grass_jelly_taro_ball_shaved_ice.JPG|08_peanut_shaved_ice.png|09_pineapple_taro_ball_shaved_ice.JPG|10_Hot_Grass_Jelly_2.jpg`,
};

const MENU_FOLDER_PATHS = {
  coffee: '1_Coffee',
  tea: '2_Tea',
  matcha: '3_Matcha',
  frozen: '4_FrozenDrinks',
  miccoSpecials: '5_MiccoSpecials',
  breakfast: '6_Breakfast',
  asianBreakfast: '7_AsianBreakfast',
  food: '8_Food',
  dessert: '9_Dessert',
  asianDessert: '10_AsianDessert',
};

const hotMenuNames = new Set([
  'americano', 'latte', 'flavored latte', 'cortado', 'coconut latte', 'mocha',
  'caramel macchiato', 'brown sugar oatmilk espresso', 'da hong pao',
  'earl grey black tea', 'jasmine green tea', 'ruby red tea', 'roasted oolong tea',
  'white peach tea', 'earl grey milk tea', 'jasmine milk tea', 'ruby red milk tea',
  'roasted oolong milk tea', 'white peach milk tea', 'taro milk tea', 'thai tea',
  'matcha tea', 'matcha latte', 'micco matcha latte', 'brown sugar matcha latte',
  'strawberry matcha latte', 'thai tea matcha', 'micco matcha', 'tai tea matcha'
]);

function folderItem(folder, filename) {
  const name = filename
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[_-]?/, '')
    .replace(/[()]/g, '')
    .replace(/[_-]+/g, ' ')
    .replace(/([\p{Ll}])([\p{Lu}])/gu, '$1 $2')
    .replace(/\bw\b/gi, 'with')
    .split(' ')
    .map(word => word ? word[0].toUpperCase() + word.slice(1) : word)
    .join(' ');
  const imageFilename = ['03_flavored latte.JPG', '06_coconut latte.JPG'].includes(filename)
    ? '02_latte.JPG'
    : filename;
  return {
    name,
    desc: '',
    price: 'TBD',
    img: `images/Menu/${MENU_FOLDER_PATHS[folder]}/${imageFilename}`,
    imgAlt: name,
    tags: [],
    hot: hotMenuNames.has(name.toLowerCase()),
  };
}

function folderItems(folder) {
  return MENU_FOLDER_FILES[folder].split('|').map(filename => folderItem(folder, filename));
}

const MENU_DEFINITIONS = [
  { id: 'coffee', label: 'Coffee', folder: 'coffee' },
  { id: 'tea-milk-tea', label: 'Tea/Milk Tea', folder: 'tea' },
  { id: 'matcha', label: 'Matcha', folder: 'matcha' },
  { id: 'frozen', label: 'Frozen Drinks', folder: 'frozen' },
  { id: 'micco-special', label: 'Micco Special', folder: 'miccoSpecials' },
  { id: 'breakfast', label: 'Breakfast', folder: 'breakfast' },
  { id: 'asian-breakfast', label: 'Asian Breakfast', folder: 'asianBreakfast' },
  { id: 'food', label: 'Food', folder: 'food' },
  { id: 'dessert', label: 'Dessert', folder: 'dessert' },
  { id: 'asian-dessert', label: 'Asian Dessert', folder: 'asianDessert' },
  { id: 'new-items', label: 'New Items', sources: ['frozen'] },
];

const MENU = MENU_DEFINITIONS.map(definition => {
  const sourceCategories = definition.sources
    ? definition.sources.map(sourceId => sourceById.get(sourceId)).filter(Boolean)
    : [];

  return {
    id: definition.id,
    label: definition.label,
    eyebrow: definition.label,
    items: definition.folder
      ? folderItems(definition.folder)
      : sourceCategories.flatMap(category => category.items),
  };
});

const MENU_PDF_URL = 'menu.pdf';


/* ============================================================
   TEMPLATE: single menu item card → HTML string
   ============================================================ */
function menuItemTemplate(item) {
  const tags = item.hot ? [...(item.tags || []), 'hot'] : (item.tags || []);
  const tagsHTML = tags.length
    ? `<div class="menu-item__tags">${tags.map(t => `<span class="menu-tag">${t === 'hot' ? 'Ice | Hot' : t}</span>`).join('')}</div>`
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

function switchCategory(newIndex) {
  if (newIndex === currentIndex) return;

  const direction = newIndex > currentIndex ? 'right' : 'left';
  const grid      = document.getElementById('menu-grid');
  const oldCards  = Array.from(grid.querySelectorAll('.menu-item'));

  // Update tab active state
  document.querySelectorAll('.menu-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === newIndex);
    tab.setAttribute('aria-selected', i === newIndex);
  });

  // Start the outgoing animation without blocking the next click.
  animateOut(oldCards);

  // Swap content
  const category = MENU[newIndex];
  document.getElementById('menu-eyebrow').textContent = category.eyebrow;
  document.getElementById('menu-title').textContent   = category.label;
  grid.innerHTML = category.items.map(menuItemTemplate).join('');

  currentIndex = newIndex;

  // Animate new cards in
  const newCards = Array.from(grid.querySelectorAll('.menu-item'));
  animateIn(newCards, direction);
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

  const pdfLink = document.createElement('a');
  pdfLink.className = 'menu-tab menu-tab--pdf';
  pdfLink.href = MENU_PDF_URL;
  pdfLink.target = '_blank';
  pdfLink.rel = 'noopener';
  pdfLink.textContent = 'Full Menu PDF';
  tabBar.appendChild(pdfLink);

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
