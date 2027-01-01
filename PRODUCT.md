# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Frontend developers building interactive React websites and applications who want to preview effects live, inspect dependencies, and copy clean TypeScript source directly into their projects.

## Product Purpose

**LazyDev** (*"Building UI, minus the busywork"*) is a self-contained copy-paste React component library at `https://lazydev-ui.vercel.app` hosting **107 registered elements** — animations, WebGL shaders, lightweight CSS backgrounds, interactive components, and UI blocks. Success means a developer can quickly find an effect, preview it live (including fullscreen), check its package requirements, and copy clean TypeScript source directly into their app with zero runtime lock-in.

## Positioning

A static, self-contained library with live previews, lazy-loaded per-element source files, and zero package lock-in — components are owned directly in the consumer's codebase rather than imported from a black-box dependency.

## Operating Context

Vite + React 19 + TypeScript 7.1 + Tailwind CSS v4 web application with History API clean routing (`/`, `/components`, `/components/<id>`, `/docs`, `/policy/<slug>`, plus a dedicated 404 page), `Find faster here` (`⌘K`) command search, syntax-highlighted code viewer, and fullscreen preview mode.

## Capabilities and Constraints

- 107 registered elements under `src/elements/` organized into `New`, `Text Animations`, `Animations`, `Components`, `Backgrounds`, and `UI Blocks`.
- Live previews use `<PreviewErrorBoundary>` so WebGL failures never crash the page.
- Self-hosted fonts via `@fontsource/anton`, `@fontsource/barlow`, and `@fontsource/martian-mono` (no external font CDN).
- Aggregate anonymous visit and copy counts are tracked via Supabase RPCs (`increment_visit`, hardened whitelisted `increment_copy`) with graceful `localStorage` fallback.
- Contact email: `charizard.pvt@gmail.com`. Security contact: `/.well-known/security.txt`.
- Do not fabricate metrics, testimonials, or press claims.

## Brand Commitments

- Name: **LazyDev**
- Tagline: *Building UI, minus the busywork.*
- Voice: plain, concise, exact, no hype.
- Visual identity: high-contrast Street Poster system (poster yellow `#ffd60a`, ink `#0c0c0c`, off-white `#f8f8f6`, signal orange `#ff4d1a`, crisp black borders, hard offset shadows).

## Accessibility & Inclusion

- Components and shell respect `prefers-reduced-motion: reduce`.
- Keyboard navigation (`⌘K` search, Escape, arrow keys, visible focus rings) and semantic ARIA attributes across navigation, tabs, and dialogs.
