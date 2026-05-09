# La Mina del Shawarma

Landing page for La Mina del Shawarma — delivery rápido en Caracas. Built from a Claude Design export, productionized with Vite + React 18.

## Stack

- **Vite 5** — dev server, bundler
- **React 18** — UI runtime
- **No CSS framework** — styles live inline inside `src/Site.jsx` (faithful to the original design)

## Local development

```bash
npm install
npm run dev
```

The dev server starts on http://localhost:5173.

## Production build

```bash
npm run build       # outputs to dist/
npm run preview     # serves the production build locally
```

## Project structure

```
.
├── _design/                ← Original Claude Design export (archived, not used by the build)
│   ├── La Mina del Shawarma.html
│   ├── La Mina del Shawarma-print.html
│   ├── ios-frame.jsx
│   └── site.jsx
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx            ← React entry; mounts <Site/> inside .app-shell
│   ├── Site.jsx            ← The full landing page (components + sections)
│   └── styles.css          ← Global resets, fonts, marquee keyframes, page shell
├── index.html              ← Vite entry, loads /src/main.jsx
├── package.json
├── vite.config.js
└── vercel.json             ← Vercel framework config
```

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo into Vercel (https://vercel.com/new).
3. Vercel auto-detects Vite via `vercel.json`. No manual config needed.
4. Click **Deploy**.

Or from the CLI:

```bash
npm i -g vercel
vercel        # follow prompts
vercel --prod # promote the latest preview to production
```

## Notes on the design

- The original Claude Design export rendered the site inside an iPhone preview frame (and a desktop browser-chrome mock). Those are preview shells used by Claude Design — they are **not** part of the deployed website. The deployed site is the `<Site/>` content itself, which is exactly what `_design/La Mina del Shawarma-print.html` already renders without any frame.
- The design is mobile-first. On wider viewports the layout is centered in a 440px column with subtle side borders — matching the desktop-mock behavior in the original export.
- Imagery is hot-linked from Unsplash (same URLs as the original). Replace with hosted assets in `/public` for full control.
