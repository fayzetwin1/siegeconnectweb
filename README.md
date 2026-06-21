# 🛡️ SiegeConnect Web

Welcome to the **SiegeConnect** landing page repository! This is the primary public-facing portal for the SiegeConnect VPN service, designed to be lightning-fast, highly secure, and visually stunning.

> **Creative North Star:** "The Premium, Friendly VPN" 
> 
> We explicitly reject the "boring corporate grey" or overly technical hacker aesthetic. The design is inspired by modern interfaces like Stripe and Vercel, utilizing deep reds, sleek glassmorphism, and smooth micro-interactions.

---

## 🛠️ Tech Stack

This project is built for maximum performance and modern developer ergonomics:

- **Framework:** [React 19](https://react.dev/) via [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & Native HTML5 Canvas
- **Icons:** [Lucide React](https://lucide.dev/)
- **Styling:** Vanilla CSS with custom properties (CSS variables) for absolute control and zero dependency bloat.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or pnpm

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

3. Run linting:
   ```bash
   npm run lint
   ```

4. Build for production:
   ```bash
   npm run build
   ```
   *Note: We use `tsc -b` to strictly check TypeScript types before Vite bundles the assets. The build will fail if there are any TS errors.*

## 📂 Project Architecture

```
src/
├── components/          # Isolated UI components (React + CSS)
│   ├── Hero/            # Main landing section
│   ├── PingChecker/     # Interactive node latency simulator
│   ├── Features/        # Benefits grid
│   ├── Pricing/         # Tiered pricing cards
│   ├── FAQ/             # Accordion questions
│   └── ParticlesBackground/ # High-performance canvas animation
├── LanguageContext.tsx  # Global i18n state management (RU/EN)
├── App.tsx              # Main layout & Code Splitting boundary
├── main.tsx             # React entry point
└── index.css            # Global design tokens and root styles
```

## 🎨 Design System & CSS Conventions

Before modifying the UI, please read the [DESIGN.md](./DESIGN.md) document. 

- **Colors:** We manage theming strictly via CSS variables in `index.css`. The primary accent is `--accent-red` (`#ff1a40`). Do not hardcode hex values in components.
- **Z-Index:** Stack order is globally managed. Use `--z-background`, `--z-base`, `--z-content`, and `--z-overlay`.
- **Animations:** Heavy animations (like the floating dots) are offloaded to `<canvas>` using `fillRect` to save CPU cycles. UI transitions utilize `framer-motion` for scroll reveals (`whileInView`).

## ⚡ Performance Optimizations

The application has been audited for performance:
- **Code Splitting:** All sections below the fold are asynchronously loaded via `React.lazy()` and `Suspense` in `App.tsx`.
- **Canvas Throttling:** The particle background limits the maximum rendering count to prevent battery drain on 4K displays.
- **Preloading:** Critical assets (like the logo) are preloaded via `<link rel="preload">` in the `index.html` head.

## 🔒 Security Hardening

- The app uses a strict **Content-Security-Policy (CSP)** defined in `index.html`. If you add new external fonts, scripts, or APIs, you *must* update the CSP meta tag.
- All external links must use `rel="noopener noreferrer"` to prevent cross-origin context hijacking.
