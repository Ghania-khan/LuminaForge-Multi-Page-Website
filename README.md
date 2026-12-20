# LuminaForge — Advanced Multi-Page Digital Agency Website

**Frontend Development Internship — Task 3**  
**Author:** Ghania Khan  
**Brand:** LuminaForge Digital Agency

---

## Overview

A premium, fully responsive three-page digital agency website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** only. No frameworks, no libraries (except Google Fonts).

The site features a dark/light theme system, advanced form validation, scroll animations, glassmorphism design, and a professional commercial aesthetic.

---

## Brand Identity

| Element | Details |
|---------|---------|
| **Brand Name** | LuminaForge |
| **Tagline** | Crafting Digital Experiences That Define Tomorrow |
| **Color Palette** | Dark Navy `#0a0e1a`, Purple `#8b5cf6`, Electric Blue `#3b82f6`, Indigo `#6366f1` |
| **Typography** | Space Grotesk (display) + Inter (body) |
| **Style** | Premium dark theme, glassmorphism, elegant gradients, modern UI |

---

## Project Structure

```
GhaniaKhan_Task3_Advanced_Multi_Page_Website/
├── index.html          # Home page
├── about.html          # About page
├── contact.html        # Contact page
├── style.css           # All styles (responsive, themes, animations)
├── script.js           # All interactivity (theme, form, menu, animations)
├── assets/             # Additional assets folder
├── screenshots/        # Project screenshots
└── README.md           # This file
```

---

## Pages

### 1. Home (`index.html`)
- Hero with animated gradient background & floating elements
- Services (4 cards): Web Development, UI/UX Design, Software Development, Digital Solutions
- Why Choose Us section
- Process timeline (Discover → Design → Develop → Deliver)
- Animated statistics counters
- Featured projects
- Testimonials (clearly labelled as fictional demo content)
- FAQ accordion
- Final CTA

### 2. About (`about.html`)
- About hero
- Company introduction
- Mission & Vision cards
- Core values (4 cards)
- Team member cards with placeholder portraits
- Animated statistics
- Company timeline
- CTA section

### 3. Contact (`contact.html`)
- Contact introduction
- Contact information cards (Email, Location, Hours — placeholders)
- Professional contact form with advanced validation
- FAQ section
- CTA

---

## Features

### Navigation
- Sticky navbar with glassmorphism
- Active page indication
- Theme toggle (dark/light) with localStorage persistence
- Animated hamburger menu (mobile)
- Mobile menu closes on: navigation, outside click, Escape key

### Theme System
- Full dark/light mode support
- Smooth CSS variable transitions
- Preference saved in `localStorage`
- Persists across all pages and page refreshes

### Form Validation (Contact)
| Field | Rules |
|-------|-------|
| Full Name | Required, min 3 characters |
| Email | Required, valid email format |
| Subject | Required, min 3 characters |
| Message | Required, min 10 characters |

- Real-time validation on blur/input
- Individual error messages below fields
- Red error borders / green success borders
- Character counter for message (max 500)
- Loading-style submit button interaction
- Professional success notification (demo — no email sent)
- Form clears after successful demonstration submission

### Interactions & Animations
- Scroll reveal (Intersection Observer)
- Animated number counters
- Smooth scrolling
- Card hover effects
- Button animations
- FAQ accordion
- Back-to-top button
- Respects `prefers-reduced-motion`

### Footer
- Consistent across all pages
- Logo + brand description
- Quick links, Services, Contact details
- Social icon placeholders (clearly marked)
- Dynamic copyright year

### Responsive Design
- Desktop, Laptop, Tablet, Mobile
- CSS Grid + Flexbox
- No horizontal overflow
- Mobile-first navigation
- Readable typography at all breakpoints

---

## How to Run

1. **Extract** the ZIP archive (if applicable).
2. Open the project folder.
3. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
4. Or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

No build step, no dependencies, no package manager required.

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Requires modern CSS features (CSS variables, backdrop-filter, Grid, Flexbox).

---

## Technical Notes

- **Semantic HTML5** throughout
- **Accessible** labels, ARIA attributes, focus states
- **Vanilla JS** — DOM manipulation, Event listeners, localStorage, Intersection Observer
- **No** React, Bootstrap, Tailwind, jQuery, or other frameworks
- All assets are self-contained or loaded from Google Fonts CDN
- Form is front-end only (demo). No backend; success message explicitly states no email was sent

---

## Screenshots

Screenshots of the website are available in the `screenshots/` folder:

- `home-dark.png` — Home page (dark theme)
- `home-light.png` — Home page (light theme)
- `about.png` — About page
- `contact.png` — Contact page
- `mobile-menu.png` — Mobile navigation
- `form-validation.png` — Form validation states

*(Screenshots can be captured by opening the site in a browser and using the OS screenshot tool or browser DevTools device mode.)*

---

## Author

**Ghania Khan**  
Frontend Development Internship — Task 3  
December 2026

---

## License

This project is created for educational / internship submission purposes.  
Demo content (testimonials, team members, project names) is fictional.  
Social links and contact details are placeholders.
