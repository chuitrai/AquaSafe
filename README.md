<div align="center">
  <h1>AquaSafe</h1>
</div>

## Short description: 
...


Languages & tools: TypeScript, React, Vite

Prerequisites: `Node.js` (recommended >= 16)

## Quick — Run locally

1. Install dependencies:

   `npm install`

2. Create an environment file (if needed):

   - Copy a sample or create `.env.local` at the project root.
   - Add required environment variables (for example `GEMINI_API_KEY` if using Gemini APIs):

     `GEMINI_API_KEY=your_api_key_here`

3. Start the development server:

   `npm run dev`

4. Build for production:

   `npm run build`

5. Preview a production build locally (if available):

   `npm run preview`

## Project structure (key files)

- `index.html` — application entry HTML
- `index.tsx`, `App.tsx` — React entry and main layout
- `vite.config.ts`, `tsconfig.json` — Vite and TypeScript configuration
- `package.json` — scripts and dependencies
- `types.ts` — shared TypeScript types
- `components/` — UI components, including:
  - `Header.tsx` — site header
  - `MapSection.tsx`, `MonitoringMap.tsx` — map and sensor views
  - `MonitoringSidebar.tsx`, `MonitoringStats.tsx` — sidebar and stats
  - `MonitoringDashboard.tsx`, `AnalysisDashboard.tsx` — dashboards
  - `SensorChart.tsx`, `FloodTrendChart.tsx`, `ReliefGroupChart.tsx` — charts
  - `StatCard.tsx` — small metric card component

## Development & contribution notes

- Use `npm run dev` for fast development with hot-reload.
- Do not commit `.env.local` or other secret files to git.
- Follow types defined in `types.ts` when adding new features.



