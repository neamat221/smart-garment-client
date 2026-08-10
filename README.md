# Smart Garment — Frontend (smart-garment-client)

React 19 + Vite + React Router + Tailwind CSS v4.

## Setup

```bash
npm install
cp .env.example .env    # VITE_API_URL, defaults to http://localhost:5000/api
npm run dev              # http://localhost:5173
npm run build             # production build → dist/
```

Start the backend (`smart-garment-server`) first so login, inspection, and
dashboard calls have something to talk to.

## Structure

```
src/
  components/   Navbar, Footer, ImageUploader, PredictionCard, Loading, ProtectedRoute
  pages/        Home, Login, Register, Dashboard, Inspection, History, Reports, Profile
  routes/       router.jsx (React Router config)
  context/      AuthContext.jsx (login state, JWT persisted to localStorage)
  services/     api.js (axios client + all endpoint calls)
```

## Design

Indigo-dye blue (`--thread`) as the primary, loom green / rust for
good/defective status, gold for warnings. Space Grotesk for display type,
Inter for body, JetBrains Mono for data (confidence %, scores). The hero
strip on Home uses a subtle "scanline" sweep as a nod to the AI inspection
process.
