# Human-Written Code Style Guidelines

All code in this project must reflect the craftsmanship of a senior frontend and graphics software engineer, avoiding generic AI code patterns, cookie-cutter templates, or robotic commentary.

## Guidelines for Human-Like Code

1. **Avoid Robot Comments**:
   - Never write self-evident comments like `// State for modal`, `// Function to handle submit`, `// Return JSX`.
   - Only document mathematical formulas, Three.js shader/geometry calculations, or non-obvious business/Netlify quirks.
   
2. **Realistic Component & Variable Architecture**:
   - Clean, expressive variable and function names (`meshRef`, `clusterNodes`, `activeLens`, `lerpCoord`).
   - Split complex features into clean custom hooks or sub-components (`useLenisScroll`, `DataGlobeScene`, `LivePlayground`, `MagneticCursor`).

3. **Pragmatic React & Vite Patterns**:
   - Proper `useEffect` cleanup (Three.js geometries/materials/animation frames, GSAP timelines, Lenis scroll instances).
   - Responsive canvas handling with `ResizeObserver` and pixel ratio clamping (`Math.min(window.devicePixelRatio, 2)`).
   - High-performance CSS variable manipulation for smooth mouse spotlighting (`--mouse-x`, `--mouse-y`) avoiding unnecessary React re-renders.

4. **Production-Ready Visual Quality**:
   - Authentic analytical domain data (realistic SQL window queries, DAX formulas, ROC-AUC calculations).
   - Real interactive components (working playground, filterable dataset, modal previews).
   - Free zero-backend contact form ready for Netlify and static deployments.
