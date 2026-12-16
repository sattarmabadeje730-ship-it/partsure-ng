# PartSure NG (demo)
Front-end MVP concept. All vehicles, parts, sellers and prices are demo data. Forms save to localStorage only.
## Run
`npm install && npm run dev` (build: `npm run build`)
## Project structure
- `index.html`: HTML page shell
- `src/main.jsx` and `src/App.jsx`: JavaScript entry point and app routing
- `src/components/` and `src/pages/`: reusable UI and page views
- `src/styles/`: CSS tokens, global styles and animations
- `src/data/`: demo vehicles and parts
- `src/assets/images/products/`: product photos
- `src/three/`: brake-scene rendering

UI icons and illustrations are inline SVGs in their related components and pages.
## Notes
- Hero uses a layered SVG brake disc with GSAP ScrollTrigger (pinned, scrubbed) on desktop; static and calm on mobile or with reduced motion. No 3D model is used.
- Add an optimized `.glb` in `public/models/` to upgrade the hero to Three.js.
- Needs a backend: real inventory, vehicle catalogue, quote delivery, dealer onboarding and verification.
