# Aryan Sharma — Data Analyst Portfolio (React + Vite)

A modern, high-performance portfolio crafted for an entry-level Data Analyst featuring interactive 3D graphics in Three.js, smooth GSAP animations, Lenis smooth scrolling, glowing borders, an optical chromatic aberration magnifying glass cursor, an interactive live data playground, and a zero-cost Netlify contact form.

---

## 🚀 Tech Stack & Features

- **Framework**: React 18 + Vite
- **Smooth Scroll**: Lenis (`lenis`) linked to GSAP ScrollTrigger
- **3D Graphics**: Three.js (`three`) interactive Data Globe & K-Means 3D Scatter Clusters with particle morphing
- **Animations**: GSAP 3 (`gsap`) with ScrollTrigger KPI counter tickers and card reveals
- **Cursor**: Magnetic cursor with **Chromatic Aberration Magnifying Glass Lens** on text hover (matching design reference)
- **Interactive Playground**: Live filterable data widget with real-time recalculating charts
- **Case Studies**: Problem $\rightarrow$ Insight $\rightarrow$ Business Impact tabs with SQL code snippets
- **Contact Form**: Native Netlify Forms (`data-netlify="true"` / AJAX fetch) with free inbox routing

---

## 📦 Local Development

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Build for production
npm run build
```

---

## 🌐 Deploying to Netlify

1. Push this project to GitHub.
2. Link your repository in [Netlify](https://app.netlify.com/).
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Deploy!
5. To receive form submissions directly to your email:
   - Go to your site dashboard in Netlify.
   - Navigate to **Site Configuration** > **Forms** > **Form notifications**.
   - Click **Add notification** > **Email notification** and enter your desired email.
   - All submissions from the portfolio will now be delivered directly to your inbox free of charge.

---

## 📂 Project Structure

```
Aryan/
├── .agents/
│   └── rules/
│       └── human-written-code.md   # Guidelines for human-written code
├── AGENTS.md                       # Workspace coding standard
├── public/
│   └── assets/
│       ├── favicon.svg             # Favicon
│       ├── certificates/           # Vector SVG certificates (Google, MSFT, IBM)
│       └── projects/               # High-res SVG analytics dashboard previews
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Glass navigation & mobile menu
│   │   ├── MagneticCursor.jsx      # Magnetic & chromatic magnifying lens cursor
│   │   ├── Data3DScene.jsx         # Three.js Data Globe & K-Means Cluster switcher
│   │   ├── Hero.jsx                # Hero section with headline & live metric card
│   │   ├── StatsTicker.jsx         # GSAP ScrollTrigger KPI counters
│   │   ├── About.jsx               # Analytical philosophy & spotlight cards
│   │   ├── DataToolkit.jsx         # Grouped functional data pipelines
│   │   ├── FeaturedProjects.jsx    # Problem -> Insight -> Impact case studies
│   │   ├── LivePlayground.jsx      # Interactive filterable dataset & charts
│   │   ├── Certifications.jsx      # Verified credentials & inspection lightbox
│   │   ├── ContactForm.jsx         # Netlify form with topic pills & AJAX
│   │   └── Footer.jsx              # Footer & scroll-to-top
│   ├── data/
│   │   └── portfolioData.js        # Realistic datasets, SQL queries & KPIs
│   ├── hooks/
│   │   ├── useLenis.js             # Lenis smooth scroll + GSAP synchronization
│   │   └── useSpotlight.js         # Dynamic mouse spotlight effect
│   ├── App.jsx                     # Root application
│   ├── index.css                   # Global tokens, glowing borders & lens styles
│   └── main.jsx                    # React entrypoint
├── index.html                      # SEO metadata & Netlify build-time form hook
├── package.json
└── vite.config.js
```
