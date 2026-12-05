# Tackle Box

![CI](https://github.com/Magwerste/tackle-box/actions/workflows/ci.yml/badge.svg)

Tackle Box is an offline first Progressive Web App for anglers. Log every catch with a photo, the exact spot and the conditions, then look back over your map, personal bests and patterns.

Live app: https://tackle-box.pages.dev

Built for COMP10013 Dynamic Web Technologies at the University of the West of Scotland.

## Features

| Feature | Status |
| --- | --- |
| On device storage with IndexedDB (Dexie) | Done |
| Catch log with live updates | Done |
| Installable PWA with offline app shell | Done |
| Create, edit and delete catches (with Undo) | Done |
| Camera: catch photos, with file picker fallback | Done |
| Geolocation: pin catches to your location | Done |
| Map of your catches (Leaflet and OpenStreetMap) | Done |
| Dark theme and accessibility fixes | Done |

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| Map | Leaflet with OpenStreetMap tiles |
| Storage | Dexie (IndexedDB) with `dexie-react-hooks` |
| PWA | `vite-plugin-pwa` (Workbox) |
| Testing | Vitest with `fake-indexeddb` |
| Linting | oxlint |
| CI and hosting | GitHub Actions, Cloudflare Pages |

## Getting started

### Prerequisites

* Node.js 20.19 or newer (22 recommended, see `.nvmrc`)
* npm 10 or newer
* Git

### Install and run

```bash
git clone https://github.com/Magwerste/tackle-box.git
cd tackle-box
npm install
npm run dev
```

Open the URL Vite prints, usually http://localhost:5173.

### Testing on a phone

The camera and location APIs only work over HTTPS (or on localhost). To test on a phone, either use the deployed Cloudflare Pages URL or run the dev server on your network with `npm run dev -- --host` and open it through an HTTPS tunnel.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type check and build for production into `dist` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |
| `npm run typecheck` | Run the TypeScript compiler without emitting |
| `npm test` | Run the unit tests once |
| `npm run test:watch` | Run the unit tests in watch mode |

## Using the app

1. Open the app and install it: in Chrome on Android use the menu and choose **Install app**.
2. Tap the orange **+** button to log a catch.
3. Your catches appear on the **Log** tab, newest first, grouped by day.
4. Use **Use my location** when you log a catch, then open the **Map** tab to see where each one was caught.

All data is stored on your device. Nothing is sent to a server.

## Project structure

```
src/
  app/          Router and app layout (bottom nav and side rail)
  components/   Reusable UI components
  data/         Seed data such as the UK species list
  db/           Dexie schema, repository functions and tests
  hooks/        Custom hooks for the camera, location, photos and map
  pages/        One component per screen
  types/        Shared TypeScript models
  utils/        Formatting helpers
public/         Icons and static assets
.github/        CI workflow
```

## Deployment

The app is deployed on Cloudflare Pages, which serves it over HTTPS. Every push to `main` deploys to production and every pull request gets a preview URL. Cloudflare Pages serves `index.html` for unknown routes, so client side routing works on refresh without extra config.

To deploy your own copy, create a Cloudflare Pages project from the repository with these settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| `NODE_VERSION` variable | `22` |

## Credits

* The app icon uses the `fish` icon from [Lucide](https://lucide.dev), licensed under the ISC License. Copyright (c) Lucide Icons and Contributors. The interface icons also come from Lucide, through the `lucide-react` package.
* Map: [Leaflet](https://leafletjs.com) (BSD-2-Clause) draws the map. Map tiles and data are from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database Licence. The attribution is shown on the map.
* [React](https://react.dev) (MIT) for the interface and [React Router](https://reactrouter.com) (MIT) for navigation.
* [Tailwind CSS](https://tailwindcss.com) (MIT) for styling.
* [Dexie](https://dexie.org) and `dexie-react-hooks` (Apache-2.0) for IndexedDB storage and live queries.
* [Vite](https://vite.dev) (MIT) and [vite-plugin-pwa](https://vite-pwa-org.netlify.app) (MIT) for the build and the service worker.
* Colour contrast was checked with the formula in the [WCAG 2.2](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio) specification by the W3C.

## Contributing conventions

* Branches use kebab case with a type prefix: `feature/catch-form`, `fix/photo-size`, `setup/pwa-config`, `docs/user-guide`, `refactor/repository-layer`, `test/spots-repository`.
* Commits follow Conventional Commits, for example `feat: add catch delete with undo`.
