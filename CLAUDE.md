# CLAUDE.md

This file provides guidance to Claude Code when working with the Eilerman Endocrinology website.

## Project Overview

Professional consulting website for Dr. Bradley Eilerman, M.D., M.H.I. — targeting attorneys, pharmaceutical companies, and healthcare organizations for expert witness, pharma consulting, and speaking engagements.

| Detail | Value |
|--------|-------|
| **Stack** | Vite 5 + React 18 + TypeScript 5 + Tailwind CSS 3 |
| **Domain** | eilermanendocrinology.com |
| **Hosting** | GitHub Pages (auto-deploys on push to `master`) |
| **Repo** | github.com/beilerman/eilermanendocrinology |
| **Contact form** | FormSubmit.co (sends to eilermanendocrinology@gmail.com) |

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server (port 3000)
npm run build        # Production build (also validates TypeScript)
npm run preview      # Preview production build
```

No test runner or linter configured. Use `npm run build` for TypeScript validation.

## Architecture

```
src/
├── App.tsx                     # React Router setup, layout wrapper
├── main.tsx                    # Entry point
├── index.css                   # Tailwind directives, component classes, animations
├── components/
│   ├── Header.tsx              # Fixed nav with glassmorphism on scroll
│   ├── Footer.tsx              # Dark footer with gold accent line
│   └── ScrollToTop.tsx         # Resets scroll position on route change
└── pages/
    ├── Home.tsx                # Hero, CATALYST callout, expertise, services, testimonials
    ├── About.tsx               # Credentials, positions, education, certifications
    ├── Services.tsx            # Expert witness, pharma consulting, speaking
    ├── Expertise.tsx           # Detailed clinical areas + case types
    ├── Publications.tsx        # Research papers, clinical trials
    ├── Fees.tsx                # Fee schedule, travel, payment terms, engagement process
    └── Contact.tsx             # Functional contact form + info
```

Static assets in `public/images/` (logo, headshot, hero images). CNAME file in `public/` for custom domain.

## Design System

**Fonts:**
- Headings: Playfair Display (loaded from Google Fonts)
- Body: Inter (loaded from Google Fonts)
- Global rule: all `h1-h6` use `font-serif` (Playfair Display)

**Color palette** (defined in `tailwind.config.js`):
- **Navy** (primary): `navy-900` (#102a43) through `navy-50` (#f0f4f8)
- **Gold** (accent): `gold-500` (#d4982b) — used for CTAs, highlights, icons
- **Burgundy** (tertiary): rarely used, available in config

**Component classes** (defined in `src/index.css` `@layer components`):
- `.btn-primary` / `.btn-secondary` — buttons with hover lift and shadow
- `.section-heading` / `.section-subheading` — page section titles
- `.card` — white card with hover lift (`-translate-y-1`) and shadow
- `.input-field` / `.label` — form elements
- `.hero-animate` — staggered fade-in for hero section children
- `.stagger-children` — staggered animation for stat counters
- `.mobile-menu-enter` — slide-in animation for mobile nav

**Consistent patterns:**
- Cards use `rounded-xl` (not `rounded-lg`)
- Hover effects: `hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`
- Icon containers: `rounded-xl` backgrounds (navy-100 or gold-100)
- Section padding: `py-24` for main content, `py-16-20` for secondary
- Hero sections: `bg-navy-900 text-white py-20` with `hero-animate` class

## Making Changes

| Change Type | Where to Edit |
|-------------|---------------|
| Navigation links | `Header.tsx` `navLinks` array |
| Page content/copy | Corresponding file in `src/pages/` |
| Colors or fonts | `tailwind.config.js` |
| Button/card/input styles | `src/index.css` `@layer components` |
| Animations | `src/index.css` (keyframes) and `tailwind.config.js` (animation config) |
| Contact email | `Footer.tsx`, `Contact.tsx` (display + FormSubmit.co endpoint) |
| SEO metadata | `index.html` (meta tags, Schema.org JSON-LD) |
| Add a new page | Create in `src/pages/`, add route in `App.tsx`, add to `navLinks` in `Header.tsx` |

## Contact Form

The contact form in `Contact.tsx` submits via AJAX to FormSubmit.co:
```
POST https://formsubmit.co/ajax/eilermanendocrinology@gmail.com
```
- First submission requires email confirmation from FormSubmit.co
- Error state shows fallback direct email link
- No backend needed — works on static hosting

## Deployment

Push to `master` triggers `.github/workflows/` GitHub Pages deployment. The build runs `tsc && vite build` and deploys the `dist/` folder.

**CNAME:** `public/CNAME` contains `eilermanendocrinology.com` — do not delete this file or the custom domain breaks.

## Gotchas

- **Commit directly to master** — this project uses master for deployment, no branch protection
- **ScrollToTop is required** — without `ScrollToTop.tsx` in `App.tsx`, React Router doesn't reset scroll on navigation
- **FormSubmit.co confirmation** — changing the contact email requires re-confirming with FormSubmit.co (they send a verification email on first submission to a new address)
- **Logo inversion in footer** — `brightness-0 invert` CSS filter makes the logo white; if the logo changes, verify it still renders correctly inverted
- **Gold color is custom** — not Tailwind's default amber; the palette is a warmer true-gold (#d4982b base). Don't use Tailwind `amber-*` classes
- **No test suite** — validate all changes with `npm run build` and visual inspection in browser
- **Google Fonts loaded in index.html** — both Inter and Playfair Display are loaded via a single Google Fonts `<link>` tag; if adding weights, update that URL
