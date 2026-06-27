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

const MENU = [

  {
    id: 'coffee',
    label: 'Coffee',
    eyebrow: 'Espresso Bar',
    items: [
      {
        name: 'Iced Brown Sugar Oatmilk Espresso',
        desc: 'Shaken espresso with oatmilk and brown sugar, topped with cinnamon. 16 oz.',
        price: '$8.05',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Iced brown sugar oatmilk espresso',
        tags: ['#1 most liked'],
      },
      {
        name: 'Iced Latte',
        desc: 'Chilled espresso with milk. 16 oz.',
        price: '$6.30',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Iced latte',
      },
      {
        name: 'Iced Coconut Latte',
        desc: 'Chilled espresso with coconut milk for a rich, mildly sweet drink. 16 oz.',
        price: '$7.50',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Iced coconut latte',
      },
      {
        name: 'Iced Mocha',
        desc: 'Espresso, chocolate, and milk topped with cold foam, cocoa powder, and chocolate drizzle. 16 oz.',
        price: '$8.05',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Iced mocha with cold foam',
      },
      {
        name: 'Cold Brew Tiramisu',
        desc: "La Colombe's medium roast with house-made tiramisu cream, topped with cocoa powder and a ladyfinger.",
        price: '$9.20',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Cold brew tiramisu coffee',
      },
      {
        name: 'Hot Latte',
        desc: 'Espresso with steamed milk and a smooth layer of foam. 12 oz / 16 oz.',
        price: '$6.30 – $6.90',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Hot latte with latte art',
      },
      {
        name: 'Hot Caramel Macchiato',
        desc: 'Steamed milk topped with espresso and caramel drizzle. 12 oz / 16 oz.',
        price: '$8.05 – $8.70',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Caramel macchiato',
      },
      {
        name: 'Hot Mocha',
        desc: 'Espresso, mocha, and steamed milk topped with whipped cream and chocolate drizzle. 12 oz / 16 oz.',
        price: '$8.05 – $8.60',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Hot mocha with whipped cream',
      },
      {
        name: 'Hot Americano',
        desc: 'Espresso diluted with hot water. 12 oz / 16 oz.',
        price: '$4.90 – $6.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Hot americano',
      },
    ],
  },

  {
    id: 'brew-tea',
    label: 'Brew Tea',
    eyebrow: 'Placeholder Items Below:',
    items: [
      {
        name: 'Thai Iced Tea',
        desc: 'Classic Thai-style strongly brewed black tea sweetened and poured over ice with creamy milk.',
        price: '$6.50',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Thai iced tea',
        tags: ['popular'],
      },
      {
        name: 'Oolong Milk Tea',
        desc: 'Fragrant high-mountain oolong brewed and blended with creamy milk. Hot or iced.',
        price: '$6.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Oolong milk tea',
      },
      {
        name: 'Jasmine Green Tea',
        desc: 'Delicate jasmine-scented green tea, brewed to order. Light, floral, and refreshing.',
        price: '$5.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Jasmine green tea',
      },
      {
        name: 'Lemon Black Tea',
        desc: 'Brisk black tea over ice with freshly squeezed lemon. Clean and bright.',
        price: '$5.50',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Lemon iced black tea',
      },
    ],
  },

  {
    id: 'milk-tea',
    label: 'Milk Tea',
    eyebrow: 'Placeholder Items Below:',
    items: [
      {
        name: 'Classic Milk Tea',
        desc: 'Taiwanese black tea with creamy milk, sweetened to your preference. Add tapioca pearls.',
        price: '$6.50',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Classic milk tea with boba',
        tags: ['popular'],
      },
      {
        name: 'Taro Milk Tea',
        desc: 'Creamy taro blended with milk tea. Naturally sweet and earthy, with tapioca pearls.',
        price: '$7.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Taro milk tea',
      },
      {
        name: 'Brown Sugar Boba Milk',
        desc: 'Fresh milk layered with caramelized brown sugar syrup and chewy tiger pearls.',
        price: '$7.50',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Brown sugar boba milk',
        tags: ['popular'],
      },
      {
        name: 'Wintermelon Milk Tea',
        desc: 'Subtly sweet wintermelon syrup with milk tea and boba. A Taiwanese classic.',
        price: '$6.75',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Wintermelon milk tea',
      },
    ],
  },

  {
    id: 'matcha',
    label: 'Matcha',
    eyebrow: 'Placeholder Items Below:',
    items: [
      {
        name: 'Iced Strawberry Matcha Latte',
        desc: 'Ceremonial matcha layered over strawberry milk for a vibrant, refreshing drink. 16 oz.',
        price: '$9.60',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Iced strawberry matcha latte',
        tags: ['#2 most liked'],
      },
      {
        name: 'Iced Mango Matcha Latte',
        desc: 'Bright mango and earthy matcha layered over milk and ice. Tropical and energizing. 16 oz.',
        price: '$9.60',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Iced mango matcha latte',
        tags: ['#3 most liked'],
      },
      {
        name: 'Iced Matcha Latte',
        desc: 'Ceremonial grade matcha whisked and poured over milk and ice. Pure and clean. 16 oz.',
        price: '$8.40',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Iced matcha latte',
      },
      {
        name: 'Hot Matcha Latte',
        desc: 'Whisked ceremonial matcha with steamed oat or whole milk. Earthy and smooth.',
        price: '$7.50',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Hot matcha latte',
      },
    ],
  },

  {
    id: 'frozen',
    label: 'Frozen Drinks',
    eyebrow: 'Placeholder Items Below:',
    items: [
      {
        name: 'Frozen Taro Milk Tea',
        desc: 'Blended taro milk tea with ice — thick, creamy, and ice cold.',
        price: '$7.50',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Frozen taro milk tea',
      },
      {
        name: 'Frozen Matcha Latte',
        desc: 'Ceremonial matcha blended smooth with milk and ice. Rich and refreshing.',
        price: '$8.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Frozen matcha latte',
      },
      {
        name: 'Frozen Coffee',
        desc: 'Espresso blended with milk and ice into a smooth, slushy coffee drink.',
        price: '$7.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Frozen blended coffee',
      },
      {
        name: 'Mango Sago',
        desc: 'Fresh mango purée blended with coconut milk and chewy sago pearls, served cold.',
        price: '$8.55',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Mango sago drink',
        tags: ['popular'],
      },
    ],
  },

  {
    id: 'micco-special',
    label: 'Micco Special',
    eyebrow: 'Placeholder Items Below:',
    items: [
      {
        name: 'Micco Breakfast',
        desc: 'Our signature morning plate — ask your server about today\'s combination.',
        price: 'Market price',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Micco breakfast plate',
        tags: ['house special'],
      },
      {
        name: 'Fan Tuan',
        desc: 'Taiwanese sticky rice roll packed with pickled cabbage, meat floss, and crunchy you tiao. Warm and satisfying.',
        price: '$9.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Taiwanese fan tuan rice roll',
        tags: ['popular'],
      },
      {
        name: 'Dan Bing',
        desc: 'Classic Taiwanese egg crepe — thin, soft, and wrapped around egg with your choice of filling.',
        price: '$9.30',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Dan bing Taiwanese egg crepe',
        tags: ['popular'],
      },
      {
        name: 'Pesto Chicken Panini',
        desc: 'Grilled chicken with house-made pesto, melted cheese, and fresh greens on toasted bread.',
        price: '$18.75',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Pesto chicken panini',
      },
    ],
  },

  {
    id: 'waffles',
    label: 'Waffles',
    eyebrow: 'Placeholder Items Below:',
    items: [
      {
        name: 'Classic Waffle',
        desc: 'Golden, crisp Belgian-style waffle served with butter, maple syrup, and powdered sugar.',
        price: '$10.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Classic waffle',
      },
      {
        name: 'Matcha Waffle',
        desc: 'Crispy matcha-flavored waffle with red bean paste, mochi, and a dusting of powdered sugar.',
        price: '$12.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Matcha waffle with red bean',
        tags: ['popular'],
      },
      {
        name: 'Strawberry Waffle',
        desc: 'Light waffle topped with fresh strawberries, whipped cream, and strawberry compote.',
        price: '$12.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Strawberry waffle with cream',
      },
      {
        name: 'Taro Waffle',
        desc: 'Taro-infused waffle batter served with taro cream, coconut drizzle, and fresh fruit.',
        price: '$12.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Taro waffle',
      },
    ],
  },

  {
    id: 'shaved-ice',
    label: 'Taro Ball Shaved Ice',
    eyebrow: 'Placeholder Items Below:',
    items: [
      {
        name: 'Grass Jelly & Taro Ball Shaved Ice',
        desc: 'Fluffy shaved ice topped with smooth grass jelly and handmade fresh taro and yam balls. Refreshing and satisfying.',
        price: '$15.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Grass jelly taro ball shaved ice',
        tags: ['popular'],
      },
      {
        name: 'Mango Shaved Ice',
        desc: 'Snowy shaved ice piled with fresh mango, mango sauce, and condensed milk.',
        price: '$13.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Mango shaved ice',
      },
      {
        name: 'Strawberry Matcha Shaved Ice',
        desc: 'Matcha-flavored shaved ice layered with fresh strawberries and sweetened condensed milk.',
        price: '$13.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Strawberry matcha shaved ice',
      },
      {
        name: 'Red Bean Shaved Ice',
        desc: 'Classic Taiwanese baobing — shaved ice topped with sweetened red beans, mochi, and condensed milk.',
        price: '$12.00',
        img: 'https://tbp.engin.umich.edu/media/member_photos/kjbxsci-150_-_Copy.thumbnail.jpg',
        imgAlt: 'Red bean shaved ice',
      },
    ],
  },

];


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
          <p class="menu-item__desc">${item.desc}</p>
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
const FLIP_DURATION  = 320;   // ms — how long exit animation takes
const STAGGER_MS     = 55;    // ms between each card flying in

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
