# King's Gambit – Landing Page

Responsive landing page for **King's Gambit**, built from your Figma design.

## Tech stack

| Layer        | Choice              | Why |
|-------------|---------------------|-----|
| **Build**   | Vite                | Fast dev server, optimized production builds |
| **UI**      | React 18            | Components, easy to match Figma sections |
| **Styling** | Tailwind CSS        | Responsive utilities (`sm:`, `md:`, `lg:`), design tokens |
| **Deploy**  | Any static host     | Output is `dist/` (Netlify, Vercel, GitHub Pages, etc.) |

You have everything needed for a responsive, production-ready landing page.

## What’s included

- **Responsive base**: viewport meta, Tailwind breakpoints (sm/md/lg/xl), mobile-first CSS
- **Placeholder layout**: header with nav, hero section, CTA – replace with your Figma structure
- **Assets**: put Figma exports in `public/` (site root) or `src/assets/` (import in JS)
- **Design tokens**: add Figma colors/fonts/spacing in `tailwind.config.js` under `theme.extend`

## Quick start

```bash
npm install
npm run dev
```

Open **http://localhost:5173**. Edit `src/App.jsx` and `src/index.css`; the dev server hot-reloads.

## Working with your Figma design

### 1. Export assets from Figma

- **Images / logos**: Select frame or asset → right‑click → **Export** (PNG, SVG, or WebP).  
  Save into `public/` (e.g. `public/logo.svg`, `public/hero-image.png`) so they’re at `/logo.svg`, `/hero-image.png`.
- **Icons**: Prefer **SVG** and put in `public/` or `src/assets/`.

### 2. Get exact values from Figma

- **Colors**: Select element → Design panel → copy hex (e.g. `#1a1a1a`). Add to `tailwind.config.js` → `theme.extend.colors`.
- **Fonts**: Note font family and weights. Add Google Font (or other) link in `index.html`, then set in `tailwind.config.js` → `theme.extend.fontFamily`.
- **Spacing / sizes**: Use the same px values in Tailwind (e.g. `p-6` = 24px, or use arbitrary values like `p-[32px]`).

### 3. Match breakpoints

Figma often has **Desktop** and **Mobile** (sometimes **Tablet**). Map them like this:

- **Mobile**: default styles (no prefix).
- **Tablet**: `sm:` or `md:` (e.g. 640px, 768px).
- **Desktop**: `lg:` or `xl:` (e.g. 1024px, 1280px).

Adjust in `tailwind.config.js` → `theme.screens` if your design uses different widths.

### 4. Build sections as components (optional)

As you replicate more of the design, split sections into components, e.g.:

- `src/components/Hero.jsx`
- `src/components/Features.jsx`
- `src/components/Footer.jsx`

Import them in `App.jsx` to keep the page readable and reusable.

## Checklist before going live

- [ ] Replace placeholder copy and CTAs with final text from Figma.
- [ ] Add all images/logos to `public/` and use correct paths in JSX.
- [ ] Set real meta description and title in `index.html`.
- [ ] Add favicon (replace `public/favicon.svg` or add `favicon.ico`).
- [ ] Test on mobile and desktop (resize browser or use dev tools).
- [ ] Run `npm run build` and open `dist/` with `npm run preview` to test production build.
- [ ] Connect repo to Netlify/Vercel (or upload `dist/`) and set custom domain if needed.

## Build & preview

```bash
npm run build    # Output: dist/
npm run preview  # Serve dist/ locally
```

## Need a different stack?

- **No build step**: You can instead use a single `index.html` + CSS + JS; Tailwind can still be used via CDN or a separate build.
- **Different framework**: Same idea applies: use your Figma exports and tokens in whatever stack you prefer (e.g. Next.js, Astro, plain HTML).

If you share your Figma link or screenshots of key sections, the next step is to replace the placeholder Hero and nav with your actual layout and copy.
