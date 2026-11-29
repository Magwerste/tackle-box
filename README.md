# Tackle Box

![CI](https://github.com/Magwerste/tackle-box/actions/workflows/ci.yml/badge.svg)

Tackle Box is an offline first Progressive Web App for anglers. Log every catch with a photo, the exact spot and the conditions, then look back over your map, personal bests and patterns.

Built for COMP10013 Dynamic Web Technologies at the University of the West of Scotland.

## Features

| Feature | Status |
| --- | --- |
| On device storage with IndexedDB (Dexie) | Done |
| Catch log with live updates | Done |
| Installable PWA with offline app shell | Done |
| Create, edit and delete catches (with Undo) | Done |
| Camera: catch photos, with file picker fallback | Done |
| Geolocation: pin catches to your location | Done (saved spots and map planned) |
| Weather conditions on save (Open-Meteo) | Planned |
| Stats and personal bests | Planned |

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| Storage | Dexie (IndexedDB) with `dexie-react-hooks` |
| PWA | `vite-plugin-pwa` (Workbox) |
| Testing | Vitest with `fake-indexeddb` |
| Linting | oxlint |
| CI and hosting | GitHub Actions, Vercel |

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

The camera and location APIs only work over HTTPS (or on localhost). To test on a phone, either use the deployed Vercel URL or run the dev server on your network with `npm run dev -- --host` and open it through an HTTPS tunnel.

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
3. Your catches appear on the **Log** tab, newest first.
4. Use **Map**, **Stats** and **More** for your spots, personal bests, gear and settings.

All data is stored on your device. Nothing is sent to a server.

## Project structure

```
src/
  app/          Router and app layout (bottom nav and side rail)
  components/   Reusable UI components
  data/         Seed data such as the UK species list
  db/           Dexie schema, repository functions and tests
  pages/        One component per screen
  types/        Shared TypeScript models
  utils/        Formatting helpers
public/         Icons and static assets
.github/        CI workflow
```

## Deployment

The app is deployed on Vercel. Every push to `main` deploys to production and every pull request gets a preview URL. `vercel.json` rewrites all routes to `index.html` so client side routing works on refresh.

To deploy your own copy, import the repository in Vercel and keep the default Vite settings (build command `npm run build`, output directory `dist`).

## Contributing conventions

* Branches use kebab case with a type prefix: `feature/catch-form`, `fix/photo-size`, `setup/pwa-config`, `docs/user-guide`, `refactor/repository-layer`, `test/spots-repository`.
* Commits follow Conventional Commits, for example `feat: add catch delete with undo`.
