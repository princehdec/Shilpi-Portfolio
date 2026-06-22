# PROJECT-BRIEF — Shilpi Sharma Portfolio

## Purpose

This is a **portfolio + lead-generation website** for Shilpi Sharma, an interior designer based in Lucknow, India. Visitors browse past work (renders, CAD drawings, 3D models) and can submit a contact form to enquire about new projects. A built-in cost estimator wizard helps potential clients get a rough price range before reaching out.

- **Live domain**: https://thedesignfairy.in/
- **Target audience**: Homeowners, developers, and businesses in Lucknow/India looking for interior design or 3D visualisation services.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Build tool | **Vite 5** (dev server on port 8766, production build) |
| Framework | **React 18** (JSX, single-page application) |
| 3D rendering | **Three.js v0.164** via `@react-three/fiber` + `@react-three/drei` |
| Animations | **GSAP 3.12** (with ScrollTrigger), **Framer Motion 11** |
| Styling | **Vanilla CSS** (custom properties, no Tailwind or CSS-in-JS) |
| Forms | **Web3Forms** (third-party form-to-email service) |
| Image optimization | **Sharp** (dev dependency, used for one-time PNG/JPEG compression) |
| Package manager | **npm** |

---

## Pages / Routes

This is a **single-page application** (SPA) with all content on one scrollable page.

### 1. Main Page (`/` — `index.html` → `src/App.jsx`)
Thirteen sections, all anchor-linked from the fixed navigation bar:

| # | Section ID | Purpose |
|---|-----------|---------|
| 1 | Hero (`HeroSequence` component) | Full-screen 3D GLB scroll-sequence with text overlays — loads 3 camera-phase models (living room, mini house, modern villa) and syncs them to scroll via GSAP |
| 2 | `#about` | About the designer — editorial layout with pull quote, image, bio text, and stat counters (50+ drawings, 5 tools, graduation countdown) |
| 3 | `#process` | "How I Work" — 5-step timeline showing the design workflow from sketch to walkthrough |
| 4 | `#featured` | Featured renders — editorial masonry grid of project tiles with hover overlays |
| 5 | `#compare` | Before/After slider comparing CAD plans to V-Ray renders (drag to reveal) |
| 6 | `#gallery` | Full project gallery with category filters (bedrooms, living rooms, kitchens, bathrooms, commercial, architecture) + case studies |
| 7 | `#technical` | Technical drawings — plans, elevations, isometrics in an auto-fill grid |
| 8 | `#persona` | Dark cinematic section — designer photo, philosophy, and craft focus |
| 9 | `#skills` | Software & design skills with progress bars and capability chips |
| 10 | `#experience` | Vertical timeline — education (M.Voc), studio projects, work experience |
| 11 | `#estimate` | Multi-step cost estimator wizard (BHK → rooms → package → price estimate → lead submission) |
| 12 | `#contact` | Contact form (name, email, subject, message) + social links + email/phone |

**Floating UI elements on the main page:**
- Lightbox overlay (click any project image to enlarge)
- Sticky download buttons (Resume PDF, Portfolio PDF)
- Back to top button
- Scroll progress bar
- Dark/light theme toggle
- Mobile hamburger menu
- WhatsApp button (to be added — see prompts 2.1)

### 2. Resume Page (`/resume.html`)
Standalone A4 print-ready HTML resume — uses the same fonts (Cormorant Garamond + Inter) but has its own inline CSS. Not part of the React SPA.

---

## Visitor Flow

```
Landing (3D hero scroll)
  ↓
Read about the designer (#about)
  ↓
See how she works (#process)
  ↓
Browse featured renders (#featured)  ──click──→  Lightbox full-view
  ↓
Compare plans vs renders (#compare) ──drag──→   Side-by-side reveal
  ↓
Browse full gallery (#gallery)       ──filter──→ Category-specific view
  ↓
View technical drawings (#technical)
  ↓
See skills & experience (#skills, #experience)
  ↓
Get instant cost estimate (#estimate) ──complete──→ Lead submitted via Web3Forms
  ↓
Contact form (#contact)               ──submit──→  Lead submitted via Web3Forms
```

Both the cost estimator and the contact form submit to the same Web3Forms endpoint.

---

## Contact Form Submission Flow

**Service**: [Web3Forms](https://web3forms.com/) — a third-party form-to-email service.

**Access key**: `0e981b2d-d96e-4355-94c1-57d5ce22a50f` (hardcoded in `src/initInteractions.js`)

**Endpoint**: `https://api.web3forms.com/submit` (POST, JSON)

**Contact form fields sent**: `name`, `email`, `subject`, `message`, `from_name`

**Cost estimator fields sent**: `name`, `email`, `phone`, `whatsapp_optin`, `property`, `bhk`, `rooms`, `package`, `estimate_range`, `message`

**Fallback email**: shilpi@thedesignfairy.in (shown on error, no SMTP fallback)

**No database** — submissions go directly to the site owner's email via Web3Forms. No data is stored on the server.

---

## Color Palette

Defined as CSS custom properties in `:root` (`src/index.css` line 1):

| Variable | Light Mode | Dark Mode | Role |
|----------|-----------|-----------|------|
| `--cream` | `#f6f1ea` | `#1a1715` | Section backgrounds |
| `--ivory` | `#fbf8f3` | `#120f0d` | Page background |
| `--charcoal` | `#1f1d1b` | `#f1ebe0` | Primary text |
| `--muted` | `#6b655d` | `#9a9086` | Secondary text |
| `--line` | `#e5ddd2` | `#2a2621` | Borders, dividers |
| `--accent` | `#b08455` | `#d4a574` | Highlights, CTA |
| `--accent-dark`| `#8c6a44` | `#b08455` | Hover states |
| `--shadow` | `rgba(31,29,27,0.25)` | `rgba(0,0,0,0.6)` | Box shadows |

**Theme**: Light by default, dark mode toggle with localStorage persistence.

---

## Typography

| Role | Font | Styles |
|------|------|--------|
| Headings (h1-h4) | **Cormorant Garamond** (serif) | 300, 400, 500 weights; italic available |
| Body, UI, navigation | **Inter** (sans-serif) | 300, 400, 500 weights |

Both loaded from Google Fonts in `index.html`. Cormorant Garamond is also loaded in `resume.html` for consistency.

---

## Key Files

| File | Role |
|------|------|
| `index.html` | Vite entry + SEO meta tags + font loading |
| `src/main.jsx` | React root render |
| `src/App.jsx` | Main component — all 13 page sections (~2283 lines) |
| `src/index.css` | All styles — light/dark themes, responsive breakpoints (~3095 lines) |
| `src/components/HeroSequence.jsx` | 3D hero — three.js/fiber canvas, GSAP scroll animation, Framer Motion overlays |
| `src/initInteractions.js` | All vanilla JS — scroll reveal, filters, lightbox, before/after slider, theme toggle, hamburger menu, stat counters, contact form, cost estimator (~641 lines) |
| `resume.html` | Standalone A4 print-ready resume |
| `vite.config.js` | Vite config (React plugin only) |
| `.gitignore` | Ignores `node_modules/`, `dist/`, personal PDFs |
| `public/*.glb` | 3D model files (living_room 27 MB, mini_house 1.9 MB, modern_villa 13 MB) |
| `robots.txt` / `sitemap.xml` | SEO crawler files |

---

*Last updated: 22 June 2026*
