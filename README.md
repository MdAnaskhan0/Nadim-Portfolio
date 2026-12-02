# Towhed Ahmed Nadim – Portfolio (React + Vite + Tailwind CSS v4)

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build -> dist/
    npm run preview    # test the build locally

## Where things live
- `src/data.json`  – all text content (about, roles, 34 projects, skills, education)
- `src/App.jsx`    – page layout and sections
- `src/fx.jsx`     – the animations: `Bus` (power rail), `Head` (terminal tags), `Plant` (PLC ladder + conveyor)
- `src/index.css`  – Tailwind theme colours/fonts and the wire-flow keyframes
- `src/assets/photo.png` – profile photo

## Tweaks
- Conveyor speed: `dt * 90` in `Plant` (fx.jsx) and `.belt { animation-duration }` in index.css (keep 24 / seconds = speed)
- Demo timing: `11000` (run) and `3500` (stopped) in `Plant`
- Colours: the `@theme` block in index.css
