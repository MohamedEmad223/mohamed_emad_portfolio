# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server with HMR
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build locally
- `npm run lint` — run ESLint over the repo

There is no test setup in this project.

## Architecture

This is a single-page personal portfolio built with React 19 + Vite. [src/main.jsx](src/main.jsx) mounts the default `Portfolio` export from [src/App.jsx](src/App.jsx) into `#root`. `App.jsx` owns the shared state (language, active nav, form, scroll) and composes one component per page section.

File layout under `src/`:

- [theme.js](src/theme.js) — the `P` color palette, exposed as CSS variables by `App.jsx`.
- [index.css](src/index.css) — all layout, type, hover, responsive and motion styles.
- [config.js](src/config.js) — standalone values like `WHATSAPP_NUMBER`.
- [data/content.js](src/data/content.js) — the `t` i18n object plus the index-coupled constants (`sectionIds`, `projColors`, `storePlatforms`, `skillGroups`).
- [data/socials.js](src/data/socials.js) — the `socials` array (binds icon components to links).
- [hooks/useInView.js](src/hooks/useInView.js) — IntersectionObserver hook that reports whether an element is on screen (pauses video/WebGL).
- [components/](src/components/) — `ui.jsx` (shared `Section` + `STitle`), `icons.jsx` (brand SVGs + store badges), and `ChromeRing` (the hero WebGL shader), `Sketch` (hand-drawn background doodles, placed per section in its `SCENES` map), and one file per section: `Nav`, `Hero`, `About`, `Experience`, `Projects`, `StoreApps`, `Skills`, `Contact`, `Footer`, `ScrollToTop`.

Key things to understand before editing:

- **Content is data, not markup.** All page content (experiences, projects, store apps, skills, socials, contact info) lives in plain arrays/objects in `data/`. To change what the site says, edit those structures rather than the JSX — the section components just `.map()` over them. The main content store is the `t` object (see i18n below).

- **Bilingual (Arabic / English), RTL-aware.** The `t` object holds parallel `ar` and `en` content trees with identical shapes. `App.jsx`'s `lang` state toggles between them; `L = t[lang]` is the active tree, passed down to every section as a prop. Layout direction flips via `L.dir` (`rtl`/`ltr`), and the CSS uses logical properties (`inset-inline-end`, `text-align: start`) so layouts mirror automatically. When adding content, add it to **both** `ar` and `en` and keep array lengths aligned — index-based lookups depend on it.

- **Index-coupled arrays.** Several constants in `data/content.js` are positionally matched by array index: `sectionIds` ↔ `L.nav` (nav buttons), `projColors` ↔ `L.projects`, `storePlatforms` ↔ `L.storeApps`. Adding an item to one means adding to its counterpart at the same index.

- **Styling lives in `src/index.css`** as plain classes; there is no CSS framework. Colors come from the `P` palette in `theme.js`, used as `var(--accent)`, `var(--ink)` etc.; add a token there instead of hardcoding hex values. Inline styles are only for per-item values (project color, app panel color, video crop). Orange (`accent`) is a fill or a color on dark, never text on silver (contrast). Fonts (Anybody for display, Alexandria for body and all Arabic) load in `index.html`.

- **Per-item media config** sits beside its component, index-coupled with the content: `projVideos` in `Projects.jsx` (recording + optional screen `crop`) and `appLooks` in `StoreApps.jsx` (icon, panel color, logo zoom, screenshots from `assets/store/<name>-1..3.webp`).

- **Icons** come from `lucide-react`, imported individually per component. Note that `lucide-react` v1 **removed all brand icons** — GitHub and the social logos (`Github`, `Linkedin`, `Facebook`, `Instagram`, `XIcon`) are therefore defined as custom inline-SVG components in `components/icons.jsx` (paths from simple-icons), as are `GooglePlayBadge` and `AppStoreBadge`. Do not try to import brand logos from lucide; add a custom SVG to that file following the same pattern.

- **Scroll behavior**: a single scroll listener in `App.jsx`'s `useEffect` drives the active-nav highlight (scrollspy) and the scroll-to-top button. Reveal effects are CSS scroll-driven animations (`animation-timeline: view()`); unsupported browsers and reduced-motion users see everything immediately.

## Known issue

The FinTech project has no demo recording yet (`null` in `projVideos`), so its phone shows an icon and name instead.
