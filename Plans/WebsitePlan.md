Micco Cafe — Static Frontend Build Plan

Inspired by: offstreetcafe.com

Overview

A static, multi-page HTML/CSS/JS website for a cafe. No backend, no ordering, no forms that submit — just a beautiful browsable site. Visitors can explore the menu, read about the cafe, see photos, and find location/hours.


Pages

1. index.html — Home


Hero: Full-viewport image slideshow (CSS or lightweight JS) with cafe name overlaid and a tagline. CTA button → Menu page.
Welcome blurb: Short "What makes us unique" paragraph with a "Learn More → About" link.
Hours strip: Quick bar showing open hours and phone number.
Photo gallery grid: 6-image masonry or uniform grid of cafe interior/food shots.
Testimonials: 2–3 customer quotes displayed as cards.
Meet the team: A short paragraph about the kitchen staff with a photo.


2. menu.html — Menu


Categorized menu sections: Breakfast, Lunch, Drinks, Sides.
Each item: name + short description + price.
No ordering functionality — read-only.
Sticky category nav so users can jump between sections.


3. about.html — About


Story of the cafe (family-owned, years in business, values).
Staff / cooks section with photo and bio.
Philosophy: local sourcing, scratch-made food, community focus.


4. catering.html — Catering


What catering options are available.
General pricing tiers or package descriptions.
Contact info / how to inquire (just a mailto: link or phone number — no form submission).


5. visit.html — Visit


Address, hours, phone.
Embedded Google Maps iframe (static embed, no API key needed).
Parking info, accessibility notes.



Design System

Color Palette

Cream and white base with warm neutral accents:

NameHexUsePure White#FFFFFFCards, nav background, content panelsSoft Cream#FAF7F2Page backgroundWarm Cream#F0EAE0Section dividers, alternating backgroundsLatte#C9B99AAccent lines, borders, subtle highlightsEspresso#2B1B0EHeadlines, nav textWarm Taupe#7A6A5ABody text, captions, secondary text

Typography


Display: Cormorant Garamond (Google Fonts) — for headings and the Micco Cafe wordmark. Elegant, airy, and sophisticated — suits a cream-and-white palette without feeling heavy.
Body: Jost (Google Fonts) — geometric, clean, modern body text that contrasts nicely with the display serif.
Utility: Courier Prime — for prices on the menu page. Gives a handwritten-menu feel.


Layout


Max content width: 1100px, centered.
Mobile-first, responsive breakpoints at 768px and 1024px.
Nav: horizontal on desktop, hamburger menu on mobile (pure CSS toggle or minimal JS).


Signature Element

The "Micco Cafe" wordmark rendered large in Cormorant Garamond over a full-bleed cream-toned hero photo. The type is set at a generous tracking (letter-spacing) so the name breathes across the image — no drop shadow, just the letterforms sitting quietly and confidently over the scene. The overall feeling is refined stillness, like a high-end brunch spot that doesn't need to shout.


File Structure

micco-cafe/
├── index.html
├── menu.html
├── about.html
├── catering.html
├── visit.html
├── css/
│   └── styles.css
├── js/
│   └── main.js          # hero slideshow + mobile nav toggle
└── images/
    └── (placeholder image references or Unsplash URLs)


Tech Stack


Pure HTML5 + CSS3 + vanilla JS (no frameworks, no build tools).
Google Fonts via <link> in <head>.
Google Maps embed via <iframe> on Visit page.
No npm, no bundler, no backend — open index.html in a browser and it just works.



What's Intentionally Excluded


Online ordering (no cart, no checkout)
Contact form submissions (use mailto: or phone instead)
Login / accounts
CMS or dynamic content
Any third-party ordering integrations



Build Order


styles.css — tokens, reset, nav, footer, shared components
index.html — home page with hero, gallery, testimonials
menu.html — full menu with category nav
about.html — story + staff section
visit.html — hours, map embed, address
catering.html — packages / contact info
main.js — hero slideshow + mobile nav
Final: responsive QA pass across mobile/tablet/desktop