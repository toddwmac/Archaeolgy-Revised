# Project: STRATA / AI Archaeology Research Report

## Stack
- Vite 7 + React 19 + TypeScript 5.9
- Tailwind CSS 4.1 with `@tailwindcss/vite` plugin
- `vite-plugin-singlefile` (inlines all JS/CSS into a single `index.html`)
- `framer-motion`, `lucide-react`, `tailwind-merge`, `clsx`
- Path alias: `@/` maps to `src/`

## Commands
- `npm run dev` — start dev server
- `npm run build` — build for production (outputs single `dist/index.html` ~415 KB)
- `npm run preview` — preview production build locally

## Deployment
- GitHub Pages via Actions: push to `main` triggers `.github/workflows/deploy.yml`
- Workflow builds and deploys `dist/` to `gh-pages` branch
- After first deploy, manually set Pages source to `gh-pages` branch root in repo Settings

## Code Notes
- Single-page app, no router. Navigation uses anchor links (`#field-notes`, `#atlas`, `#dublin`, `#sources`)
- Utility: `src/utils/cn.ts` — classname merge helper using `clsx` + `tailwind-merge`
- Print styles in `src/index.css` hide header/buttons/links at `@media print`
- Reduced-motion support in `src/index.css` via `prefers-reduced-motion`
- External resources: Google Fonts (CSS import) and a Pexels background image URL
