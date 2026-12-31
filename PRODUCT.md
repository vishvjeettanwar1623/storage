# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Frontend developers building interactive React websites and applications who want to preview effects live, inspect dependencies, and copy clean TypeScript source directly into their projects.

## Product Purpose

`elements` is a self-contained copy-paste component library hosting 21 interactive WebGL shaders, scroll-driven reveals, 3D scenes, backgrounds, and UI blocks. Success means a developer can quickly find an effect, verify how it behaves across dark/grid/light stages, check its package requirements, and copy the source files with zero runtime package lock-in.

## Positioning

A static, self-contained library with live previews, multi-file TypeScript source, and zero package lock-in — components are owned directly in the consumer's codebase rather than imported from a black-box dependency.

## Operating Context

Vite + React 19 + TypeScript + Tailwind CSS v4 web application with hash routing (`#/`, `#/components`, `#/components/<id>`, `#/docs`, `#/changelog`, `#/policy/<slug>`), `⌘K` command search, syntax-highlighted multi-file code viewer, and npm/pnpm/bun install snippets.

## Capabilities and Constraints

- 21 stored components under `src/elements/` organized into Text Animations, Animations, Components, Backgrounds, and UI Blocks.
- Preview stages support dark, grid, and light backgrounds with replay controls.
- Prepared for public deployment with custom branding and licensing notes (contact/data-controller details in legal pages are still to be finalized before public launch).
- Do not reference third-party vault or source-site names in the UI or copy.
- Optional packages (`three`, `@hugeicons/react`, `@hugeicons/core-free-icons`) are used only by the components that require them.

## Brand Commitments

- Name: `elements`
- Voice: plain, concise, exact, no hype.
- Custom branding and public-ready licensing attribution must be preserved across documentation and legal pages.

## Evidence on Hand

- 21 working interactive components registered in `src/registry/index.ts`.
- Lightweight CSS/SVG thumbnails in `src/components/CardThumbnail.tsx` for overview grids.
- Legal/policy pages in `src/components/PolicyPage.tsx` (Privacy, Terms, License, Cookies, Security).
- No customer testimonials, usage metrics, or external press claims exist — do not fabricate any.

## Product Principles

- Keep source code readable, standalone, and copy-pasteable with zero lock-in.
- Separate live component specimens cleanly from calm, quiet library chrome.
- Honor `prefers-reduced-motion` and clean up GPU/WebGL resources on unmount.
- Keep overview grids fast by avoiding simultaneous WebGL contexts.

## Accessibility & Inclusion

- Components and shell respect `prefers-reduced-motion: reduce`.
- Keyboard navigation (`⌘K` search, Escape, arrow keys, visible focus rings) and semantic ARIA attributes across navigation, tabs, and dialogs.
