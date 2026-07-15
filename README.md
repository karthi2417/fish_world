# Fish World — Smart Fish Information Portal

A premium, ocean-themed, fully responsive fish information website built with **only HTML5, CSS3, and vanilla JavaScript** — no frameworks, no build step.

## Design concept
The site's identity, "The Descent," is built around real ocean depth zones (Sunlight → Twilight → Midnight → Abyssal). The signature element is the **Depth Gauge** in the hero — a bioluminescent marker that descends as you scroll, tying the whole visual language back to a real, documented fact about the ocean rather than a generic gradient hero.

- **Palette:** abyss navy, deep-sea blue, bioluminescent teal, warm coral accent
- **Type:** Fraunces (display serif) + Inter (body) + Space Mono (data/utility)
- **Style:** glassmorphism cards, ambient bubbles, swimming fish silhouettes, scroll-reveal animation

## Project structure
```
Fish-World/
│── index.html        Home
│── about.html         About Fish
│── categories.html    Fish Categories
│── species.html        Fish Species directory (50+ species, search + filter)
│── gallery.html         Masonry gallery + lightbox
│── quiz.html            10-question interactive quiz
│── favorites.html       Saved favorites (localStorage)
│── login.html            Login form
│── signup.html            Signup form
│── contact.html            Contact form + team + map placeholder
│── css/style.css            Design system + all styles
│── js/script.js              All interactivity
│── js/species_data.js         50-species dataset (as a JS constant)
│── js/quiz_data.js             10-question quiz bank
│── images/, assets/             Reserved for local media
```

## Features implemented
- Sticky glass navbar with mobile hamburger menu and active-link highlighting
- Scroll progress bar, back-to-top button, page loader
- Dark / light theme toggle, saved via `localStorage`
- Hero with animated caustics, floating bubbles, swimming fish, and the Depth Gauge
- Animated stat counters (IntersectionObserver-driven)
- Scroll-reveal animations across every section
- 50+ species directory with live search, category filters, and a detail modal
- Favorites system (add/remove, persisted in `localStorage`, badge counter in navbar)
- Masonry gallery with category filters and a keyboard/click-friendly lightbox
- 10-question multiple-choice quiz with scoring, explanations, and restart
- Login & signup forms with inline validation, password visibility toggles, and a live password-strength meter
- Contact form with validation, social links, and a map placeholder (swap in a real embed + API key)
- FAQ accordion, testimonials, blog/discoveries section, team section, newsletter form, ripple-effect buttons

## Notes on images
Fish photos use `picsum.photos` deterministic placeholders (seeded by species name) so every card has a distinct, stable image without needing local assets or API keys. Replace the `img` URLs in `js/species_data.js` with real photography before shipping to production — see the `images/` folder for where to host them locally.

## Running it
No build step required. Open `index.html` directly in a browser, or serve the folder with any static server:
```
npx serve Fish-World
```

## Accessibility & performance notes
- Semantic landmarks (`header`, `nav`, `section`, `footer`) throughout
- Visible focus states, `aria-label`s on icon-only controls, `prefers-reduced-motion` respected
- Lazy-loaded images, mobile-first responsive breakpoints down to 360px
