<div align="center">

# LAZY DEV

**Building UI, minus the busywork.**

A curated library of **107 live React components**, animations, WebGL shaders, lightweight CSS backgrounds, and UI blocks — preview interactively, open fullscreen, and copy clean TypeScript source with zero lock-in.

[**Visit LazyDev → lazydev-ui.vercel.app**](https://lazydev-ui.vercel.app)

![Elements](https://img.shields.io/badge/elements-107-ffd60a?style=flat-square&labelColor=0c0c0c)
![Zero Dependencies](https://img.shields.io/badge/zero--dep-90-ff4d1a?style=flat-square&labelColor=0c0c0c)
![React 19](https://img.shields.io/badge/React-19-0c0c0c?style=flat-square&labelColor=ffd60a)
![TypeScript](https://img.shields.io/badge/TypeScript-7.1-0c0c0c?style=flat-square&labelColor=ffd60a)
![License: MIT](https://img.shields.io/badge/license-MIT-0c0c0c?style=flat-square&labelColor=f8f8f6)

</div>

---

![LazyDev hero showcasing the live silk shader background and navigation](docs/screenshots/home.png)

## Preview

| Full Catalog (`107` Elements) | Live Component Preview & Source |
| :---: | :---: |
| ![LazyDev catalog grid with live previews](docs/screenshots/catalog.png) | ![Swipe Cards interactive preview and installation sidebar](docs/screenshots/component.png) |

| Documentation (Bento Layout) |
| :---: |
| ![LazyDev docs page with requirements, install snippet, usage example, and motion highlights](docs/screenshots/docs.png) |

---

## What's Inside

Every element is self-contained with its own TypeScript source — **90 of 107** require **zero external npm packages**.

| Category | Count | Highlights |
| --- | :---: | --- |
| **New** | 8 | Ultra-lightweight, GPU-composited CSS animated backgrounds (`Aurora Mesh`, `Retro Grid Drift`, `Dot Wave Field`, `Prism Beams`, `Kinetic Stripes`, `Star Drift`) |
| **Text Animations** | 12 | WebGL shader headlines, `Halftone Headline`, `Kinetic Slice`, `Particle Name`, `Ink In Water`, `Moving Type` |
| **Animations** | 29 | Scroll reveals, `Chromatic Lens`, `Audio Orb`, `Metaball Drop`, `Gravity Well`, `Warp Portal`, `Ink Bleed`, `Red Thread`, `Paper Tear` |
| **Components** | 27 | `Swipe Cards`, `Morphing Pill`, `Avatar Stack`, `Credit Card Tilt`, `Floating Menu`, `Progress Rings`, isometric figures, inputs, docks |
| **Backgrounds** | 16 | Full-bleed WebGL & canvas ambient surfaces (`Ocean Swell`, `Nebula Cloud`, `Cyber Grid Horizon`, `Fluid Marbling`, `Liquid Gold`, `Aurora Veil`) |
| **UI Blocks** | 15 | `Spotlight Bento`, `Step Wizard`, `Command Palette`, `File Dropzone`, `Kanban Board`, `Pricing Toggle`, `Notification Bell`, `Image Compare` |

---

## How to Use

1. Open **[lazydev-ui.vercel.app](https://lazydev-ui.vercel.app)**.
2. Browse by category or click **Find faster here** (`⌘K` / `Ctrl+K`) to jump straight to any element.
3. Interact with the live preview — or hit **Fullscreen** to inspect full-viewport animations.
4. Switch to the **Code** tab, copy the `.tsx` source file(s), and paste them into your own app (for example, inside `src/components/`).
5. Only install an extra package when the **Installation** panel lists one (`lucide-react` for the 17 icon-backed UI blocks/components).

---

## Built for Speed, Accessibility & Ownership

- **Zero lock-in:** You own the source files — no runtime UI framework to upgrade or fight.
- **Lazy-loaded previews:** Components and raw source code load on demand per route so initial page loads stay fast (`index` bundle ~`168 kB` / `46 kB` gzip).
- **Motion-aware:** Shaders, canvas loops, and CSS animations respect `prefers-reduced-motion: reduce`, pause off-screen via `IntersectionObserver`, and clean up GPU resources on unmount.
- **Self-hosted typography:** `Anton`, `Barlow`, and `Martian Mono` are bundled locally — zero external font CDN calls or layout shift.
- **Resilient previews:** Every live preview is isolated behind an error boundary so an unsupported WebGL device never breaks the page.
- **Global stats with no accounts:** Anonymous aggregate visit and top-copied counters are backed by hardened Supabase RPCs (public read-only policies + strict element-ID whitelist) with local caching fallback.
- **Security & standards:** Strict CSP, HSTS, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy`, `robots.txt`, `sitemap.xml`, `llms.txt`, `.well-known/ard.json`, and `.well-known/security.txt`.

---

## Compatibility

- **React 19**
- **TypeScript 5+** (built on TypeScript 7.1)
- **Tailwind CSS v4**
- **WebGL / WebGL2** for shader-based animations and backgrounds

---

## Contact & Policies

- **Website:** [https://lazydev-ui.vercel.app](https://lazydev-ui.vercel.app)
- **Email:** charizard.pvt@gmail.com
- **Security reports:** [/.well-known/security.txt](https://lazydev-ui.vercel.app/.well-known/security.txt)
- **Policies:** [Privacy](https://lazydev-ui.vercel.app/policy/privacy) · [Terms](https://lazydev-ui.vercel.app/policy/terms) · [Cookies](https://lazydev-ui.vercel.app/policy/cookies) · [Security](https://lazydev-ui.vercel.app/policy/security)

---

## License

Licensed under the [MIT License](LICENSE).
