---
name: Siege Connect Web
description: VPN service that is friendly, simple, and accessible
---

<!-- The tokens and components have been documented from the actual codebase! --># Design System: Siege Connect Web

## 1. Overview

**Creative North Star: "The Premium, Friendly VPN"**

The aesthetic philosophy draws inspiration from Apple, Stripe, and Vercel—delivering a premium, modern experience. It balances an expressive Material Design 3 Expressive language with an interface that feels incredibly friendly and simple to use. It explicitly rejects the overly technical aesthetic of OpenVPN GUI, boring corporate grey software, and outdated 2015 landing page templates.

**Key Characteristics:**
- Premium and friendly feel
- Strong, confident use of color
- Refined typography pairing
- Smooth, responsive interactions

## 2. Colors

**The Committed Rule.** One saturated color (red) carries 30–60% of the surface, establishing a strong and memorable identity. 

**Core Tokens:**
- `--bg-primary`: `#080305` (Deep red/black canvas)
- `--bg-secondary`: `#13060a` (Slightly lighter contrast)
- `--accent-red`: `#ff1a40` (Primary call to action)
- `--bg-glass`: `rgba(19, 6, 10, 0.6)` (Used for frosted cards)
- `--ink-primary`: `#ffffff`
- `--ink-secondary`: `#a89498`

## 3. Typography

**Direction:** Serif display for a premium, expressive feel, paired with a clean sans-serif for high legibility in the body.

- **Display Font:** `Playfair Display`, Georgia, serif (Used for headings `h1`-`h6` for a sophisticated touch)
- **Body Font:** `Inter`, system-ui, sans-serif (Used for high legibility across paragraphs, UI elements, and buttons)

## 4. Elevation

Surfaces are flat by default. Shadows and elevation are used sparingly as a responsive reaction to user states (hover, focus, active).

## 5. Components

- **Header & Footer:** Global navigation with smooth scrolling and i18n switching.
- **Hero:** Contains a radial gradient burst (`hero-burst`), staggered entrance animations, and primary CTA buttons with hover scaling.
- **PingChecker:** An interactive, visually engaging glass card simulating real-time node latency tests with bouncing dots and realistic delays.
- **Features:** A responsive CSS grid presenting product benefits with high-contrast icons and subtle border-glow on hover.
- **Pricing:** Tiered glass cards, where the "Popular" plan uses a strong accent treatment.
- **ParticlesBackground:** A canvas-based generative background injecting subtle red/white floating particles for ambient depth.

## 6. Do's and Don'ts

### Do:
- **Do** maintain a friendly, simple, and accessible interface.
- **Do** ensure responsive, smooth feedback on hover and focus states.

### Don't:
- **Don't** use a highly-technical, purely functional aesthetic like classic OpenVPN GUI.
- **Don't** default to typical, boring corporate grey software patterns.
- **Don't** use cheap or generic templates reminiscent of 2015 landing pages.
