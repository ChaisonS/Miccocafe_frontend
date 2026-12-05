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
  breakfast: `01_breakfast_roll_(bacon_ham_avocado).png|02_meat_floss_breakfast_roll.png|03_ham_micco_platter.JPG|04_bacon_micco_platter.JPG|05_sausage_micco_platter.JPG|06_avocado_micco_platter.JPG|07_omelette_new.png|07_omelette.png|08_Strawberry_Jam_Fluffy_Pancake.png|09_blueberry_fluffy_pancakes.png|10_Custard_French_Toast.png|11_breakfast_waffle.png|12_breakfast_waffle_w_mixed_berries.png|13_chicken_salad_on_waffle.JPEG`,
  asianBreakfast: `01_bacon_breakfast_sandwich.JPG|02_ham_breakfast_sandwich.JPG|03_tuna_breakfast_sandwich.JPG|04_dan_bing.png|05_fan_tuan.png`,
  food: `01_garden_salad.png|02_grated_egg_salad.png|03_micco_salad.png|04_harvest_chicken_bowl.png|05_balsamic_avocado_toast.png|06__street_corn_avocado_toast.png|07_caprese_avocado_toast.png|08_chili_egg_avocado_toast.png|09_breakfast_avocado_toast.png|10_salmon_avocado_toast.png|11_Spicy_Chicken_Fajita_Panini.png|12_Pesto_Chicken_Panini.png|13_Chipotle_Chicken_Panini.png|14_Chicken_Salad_w_Lettuce_on_Croissant_specialty_sandwich.png|15_Ham_Swiss_Cheese_w_Lettuce_on_Croissant_specialty_sandwich.png|16_Turkey_Swiss_Cheese_w_Lettuce_on_Croissant_specialty_sandwich.png|17_egg_white_avocado_w_arugula_crossaint.png|18_BLT.png|19_Grilled_Cheese_Sandwich.png|21_Crispy_chicken_tenders_6pcs.jpg|22_crispy_chicken_tenders_combo_3pcs.jpg|23_garlic_waffle_fries.JPG|24_Onion_rings.jpg|25_french_fries.jpg|26_Sweet_potato_fries_with_plumb_powder.JPG`,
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

// Add any custom display names here for filenames that do not parse cleanly.
// Key = filename without extension and number prefix, lowercased with punctuation removed.
const MANUAL_MENU_NAMES = {
  earlgreymilktea: 'Earl Grey Milk Tea',
  jasminemilktea: 'Jasmine Milk Tea',
  rubyredmilktea: 'Ruby Red Milk Tea',
  roastedoolongmilktea: 'Roasted Oolong Milk Tea',
  whitepeachmilktea: 'White Peach Milk Tea',
  taromilktea: 'Taro Milk Tea',
  thaithea: 'Thai Tea',
  jasminegreentea: 'Jasmine Green Tea',
  taiteamatcha: 'Thai Tea Matcha',
  miccomatcha: 'Micco Matcha Latte',
  lavacakeuse: 'Lava Cake',
  chickensaladonwaffle: 'Chicken Salad on Waffle',
  omelettenew: 'Omelette',
  omelette: 'Ham Tomato Spinach Omelette',
};

const MANUAL_MENU_IMAGES = {
  chickensaladonwaffle: 'images/Menu/8_Food/23_chicken_salad_on_waffle.JPEG',
};

function folderItem(folder, filename) {
  const baseName = filename
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[_-]?/, '');

  const normalizedKey = baseName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

  const manualName = MANUAL_MENU_NAMES[normalizedKey];
  const manualImage = MANUAL_MENU_IMAGES[normalizedKey];

  const name = manualName || baseName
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
  const imagePath = manualImage || `images/Menu/${MENU_FOLDER_PATHS[folder]}/${imageFilename}`;

  return {
    name,
    desc: '',
    price: 'TBD',
    img: imagePath,
    imgAlt: name,
    tags: [],
    hot: hotMenuNames.has(name.toLowerCase()),
  };
}

function folderItems(folder) {
  return MENU_FOLDER_FILES[folder].split('|').map(filename => folderItem(folder, filename));
}

function normalizeMenuKeyword(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const FOOD_SECTIONS = [
  { label: 'Salads', keywords: ['salad', 'garden salad', 'micco salad', 'grated egg salad', 'harvest chicken bowl'] },
  { label: 'Avocado Toast', keywords: ['avocado toast', 'avocado'] },
  { label: 'Panini', keywords: ['panini'] },
  { label: 'Specialty Sandwiches', keywords: ['sandwich', 'croissant', 'crossaint', 'blt', 'ham swiss', 'turkey swiss', 'chicken salad', 'egg white avocado with arugula', 'chicken salad with lettuce on croissant', 'egg white avocado with arugula crossaint'] },
];

const FOOD_SECTION_OVERRIDES = {
  'chicken salad with lettuce on croissant specialty sandwich': 'Specialty Sandwiches',
  'egg white avocado with arugula croissant': 'Specialty Sandwiches',
  'egg white avocado with arugula crossaint': 'Specialty Sandwiches',
};

function buildFoodSections(items) {
  const groups = FOOD_SECTIONS.map(section => ({ ...section, items: [] }));
  const leftovers = [];

  items.forEach(item => {
    const haystack = normalizeMenuKeyword(item.name);
    const exactOverride = FOOD_SECTION_OVERRIDES[haystack];
    const targetSection = exactOverride
      ? groups.find(section => section.label === exactOverride)
      : groups.find(section =>
          section.keywords.some(keyword => {
            const parts = normalizeMenuKeyword(keyword).split(' ');
            const includesAllParts = parts.every(part => haystack.includes(part));
            const isPlainSalad = section.label === 'Salads' && /sandwich|croissant|crossaint/.test(haystack);
            return includesAllParts && !isPlainSalad;
          })
        );

    if (targetSection) {
      targetSection.items.push(item);
      return;
    }

    leftovers.push(item);
  });

  const validGroups = groups.filter(group => group.items.length);
  if (leftovers.length) validGroups.push({ label: 'Fried', items: leftovers });
  return validGroups;
}

const MENU_DEFINITIONS = [
  { id: 'coffee', label: 'Coffee', folder: 'coffee' },
  { id: 'tea-milk-tea', label: 'Tea/Milk Tea', folder: 'tea' },
  { id: 'matcha', label: 'Matcha', folder: 'matcha' },
  { id: 'frozen', label: 'Frozen Drinks', folder: 'frozen' },
  { id: 'micco-special', label: 'Micco Special', folder: 'miccoSpecials' },
  { id: 'breakfast', label: 'Breakfast', folder: 'breakfast', hours: '8:30 AM – 5:30 PM' },
  { id: 'asian-breakfast', label: 'Asian Breakfast', folder: 'asianBreakfast', hours: '8:30 AM – 5:30 PM' },
  { id: 'food', label: 'Food', folder: 'food', hours: '8:30 AM – 5:30 PM' },
  { id: 'dessert', label: 'Dessert', folder: 'dessert' },
  { id: 'asian-dessert', label: 'Asian Dessert', folder: 'asianDessert' },
  { id: 'new-items', label: 'New Items', items: [] },
];

const MENU = MENU_DEFINITIONS.map(definition => {
  const sourceCategories = definition.sources
    ? definition.sources.map(sourceId => sourceById.get(sourceId)).filter(Boolean)
    : [];

  const items = definition.folder
    ? folderItems(definition.folder)
    : sourceCategories.flatMap(category => category.items);

  return {
    id: definition.id,
    label: definition.label,
    eyebrow: definition.label,
    hours: definition.hours || '',
    items,
    sections: definition.id === 'food' ? buildFoodSections(items) : undefined,
  };
});

const MENU_PDF_URL = 'menu.pdf';


/* ============================================================
   TEMPLATE: single menu item card → HTML string
   ============================================================ */
function menuItemTemplate(item, index = 0) {
  const tags = item.hot ? [...(item.tags || []), 'hot'] : (item.tags || []);
  const tagsHTML = tags.length
    ? `<div class="menu-item__tags">${tags.map(t => `<span class="menu-tag">${t === 'hot' ? 'Ice | Hot' : t}</span>`).join('')}</div>`
    : '';

  return `
    <div class="menu-item">
      <div class="menu-item__image">
        <img src="${item.img}" alt="${item.imgAlt}" loading="${index < 6 ? 'eager' : 'lazy'}" decoding="async" />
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

let selectedFoodSection = 'Salads';

function getActiveFoodSection(category) {
  if (!category || category.id !== 'food' || !category.sections || !category.sections.length) {
    return null;
  }

  const hasSelectedSection = category.sections.some(section => section.label === selectedFoodSection);
  if (!hasSelectedSection) {
    selectedFoodSection = category.sections[0].label;
  }

  return category.sections.find(section => section.label === selectedFoodSection) || category.sections[0];
}

function renderFoodSubsectionControls(category) {
  const controls = document.getElementById('menu-subsection-controls');
  if (controls) {
    controls.innerHTML = '';
  }
}

function renderCategoryItems(category) {
  if (category.id === 'food' && category.sections && category.sections.length) {
    const activeSection = getActiveFoodSection(category);
    return `
      <div class="menu-section">
        <h3 class="menu-section__title">${activeSection.label}</h3>
        <div class="menu-section__grid">${activeSection.items.map(menuItemTemplate).join('')}</div>
      </div>
    `;
  }

  return category.items.map(menuItemTemplate).join('');
}

function updateDropdownActive() {
  document.querySelectorAll('.menu-dropdown__item').forEach(item => {
    item.classList.toggle('active', item.dataset.section === selectedFoodSection);
  });
}

function selectFoodSection(label, foodIndex) {
  selectedFoodSection = label;

  if (currentIndex !== foodIndex) {
    switchCategory(foodIndex);
  } else {
    const grid = document.getElementById('menu-grid');
    const category = MENU[foodIndex];
    if (!category) return;

    grid.innerHTML = renderCategoryItems(category);
    animateInWhenReady(Array.from(grid.querySelectorAll('.menu-item')), 'right');
  }

  updateDropdownActive();
}

function renderCategory(category) {
  document.getElementById('menu-eyebrow').textContent = category.eyebrow;
  document.getElementById('menu-title').textContent = category.label;
  const hoursEl = document.getElementById('menu-hours');
  if (hoursEl) hoursEl.textContent = category.hours || '';

  const grid = document.getElementById('menu-grid');
  grid.innerHTML = renderCategoryItems(category);
  renderFoodSubsectionControls(category);
  updateDropdownActive();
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
  const fromX = direction === 'right' ? 40 : -40;
  // Set starting position instantly (no transition yet)
  cards.forEach(card => {
    card.style.willChange = 'transform, opacity';
    card.style.transition = 'none';
    card.style.opacity    = '0';
    card.style.transform  = `translate3d(${fromX}px, 0, 0)`;
  });
  // Force reflow so browsers register the starting state
  cards[0]?.offsetHeight;
  // Animate in with a stagger (only the first 12 cards are staggered)
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.style.transition = 'opacity 320ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)';
      card.style.opacity    = '1';
      card.style.transform  = 'translate3d(0, 0, 0)';
      setTimeout(() => { card.style.willChange = 'auto'; }, 400);
    }, Math.min(i, 12) * STAGGER_MS);
  });
}

// Wait (briefly) for the first row of images to be decoded so they don't
// pop in or stutter while the cards are flying in.
function animateInWhenReady(cards, direction) {
  const imgs = cards.slice(0, 6).map(card => card.querySelector('img')).filter(Boolean);
  const decoded = Promise.all(
    imgs.map(img => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()))
  );
  const timeout = new Promise(resolve => setTimeout(resolve, 350));
  Promise.race([decoded, timeout]).then(() => animateIn(cards, direction));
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

  // Swap content
  const category = MENU[newIndex];
  renderCategory(category);

  currentIndex = newIndex;

  // Animate new cards in
  const newCards = Array.from(grid.querySelectorAll('.menu-item'));
  animateInWhenReady(newCards, direction);
  updateDropdownActive();
}


/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const tabBar  = document.querySelector('.menu-tabs');

  MENU.forEach((category, i) => {
    const btn = document.createElement('button');
    btn.className   = 'menu-tab' + (i === 0 ? ' active' : '');
    btn.textContent = category.label;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0);

    if (category.sections && category.sections.length) {
      const wrap = document.createElement('div');
      wrap.className = 'menu-tab-wrap';

      const dropdown = document.createElement('div');
      dropdown.className = 'menu-tab-dropdown';

      category.sections.forEach(section => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'menu-dropdown__item';
        item.dataset.section = section.label;
        item.textContent = section.label;
        item.addEventListener('click', () => {
          selectFoodSection(section.label, i);
          wrap.classList.remove('open');
        });
        dropdown.appendChild(item);
      });

      btn.addEventListener('click', () => {
        if (currentIndex !== i) {
          switchCategory(i);
        }
        wrap.classList.toggle('open');
      });

      wrap.appendChild(btn);
      wrap.appendChild(dropdown);
      tabBar.appendChild(wrap);
    } else {
      btn.addEventListener('click', () => switchCategory(i));
      tabBar.appendChild(btn);
    }
  });

  document.addEventListener('click', (event) => {
    document.querySelectorAll('.menu-tab-wrap.open').forEach(wrap => {
      if (!wrap.contains(event.target)) {
        wrap.classList.remove('open');
      }
    });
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
  renderCategory(first);

  // Fly first cards in from the right on page load
  const grid = document.getElementById('menu-grid');
  const firstCards = Array.from(grid.querySelectorAll('.menu-item'));
  animateInWhenReady(firstCards, 'right');
  updateDropdownActive();
});