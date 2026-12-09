# Landslide Watch NER — Frontend Prototype

A React + Vite frontend concept for an experimental landslide monitoring and early-warning dashboard for Northeast India.

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Included screens

- Operations dashboard
- Monitoring locations with site details
- Interactive Northeast India coverage map (OpenStreetMap)
- Alert management (acknowledge / resolve in local UI state)
- Rainfall analysis
- Model insights
- Data sources
- Reports and print view
- Settings

## Important project notes

- This is a **frontend demonstration prototype**. Values in `src/data.js` are illustrative sample data, not live sensor readings or verified operational risk assessments.
- Alert status changes are held in React state only and reset when the page reloads. No backend, database, authentication, SMS or email notifications are connected.
- The risk labels are demonstration categories, not calibrated probabilities or official warnings.
- Replace sample values with validated API responses from your own backend and ML pipeline before claiming real-time functionality.
- The map uses OpenStreetMap tiles and needs an internet connection. Follow the tile provider's usage policy for production.
- Update timestamps and data-source labels when connecting real data.

## Where to customize

- `src/data.js` — sample sites, alert records, rainfall series
- `src/App.jsx` — page components and interactions
- `src/styles.css` — colors, spacing and responsive layout
