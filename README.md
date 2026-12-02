<<<<<<< HEAD
# Ashwithaa Sathish Kumar — Interactive 3D Portfolio

A responsive personal portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Three.js.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS (`#080B16` midnight navy, `#101626` charcoal, `#9B6CFF` electric violet, `#35D5FF` cyan glow)
- **Motion & 3D:** Framer Motion + lazy-loaded Three.js WebGL scenes (`HeroCanvas3D`, `ConstellationCanvas3D`, `AcademicCrystal3D`) with automatic `IntersectionObserver` pausing and reduced-motion/mobile fallbacks
- **Icons:** Lucide React + custom SVG brand marks

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Contact Form Configuration (Optional)

The contact form in `src/sections/ContactSection.tsx` validates all fields client-side. Because this is a static frontend site by default, if `VITE_CONTACT_ENDPOINT` is not defined, submitting the form explains the configuration required and offers one-click **Open Pre-filled Email** (`mailto:`) and **Copy Message** actions.

To enable direct form submission (e.g., via Formspree), add an environment variable in `.env` or your Vercel project settings:

```env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

## Deployment (Vercel)

`vercel.json` is included for SPA rewrites. Connect the repository to Vercel with:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
=======
# PORTFOLIO
>>>>>>> 605e04b4f40c14fe52463b259167a3bb97a2d9fc
