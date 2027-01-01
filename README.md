# LazyDev

> **Building UI, minus the busywork.**

LazyDev is a curated React 19 + TypeScript + Tailwind CSS v4 component library featuring **68** live, copy-paste-ready elements across five categories:

- **Text Animations** (12) — WebGL shaders, halftone dots, kinetic slices, particle lettering
- **Animations** (19) — Scroll reveals, ink & paper physics, electric arcs, ripples, ribbons
- **Components** (19) — Interactive inputs, docks, tabs, swatches, isometric figures
- **Backgrounds** (8) — Full-bleed WebGL & canvas ambient shaders
- **UI Blocks** (10) — Activity feed, command palette, consent bar, dropzone, kanban, pricing, and more

Every element ships as standalone source files you can inspect, preview fullscreen, and copy directly into your own codebase.

---

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment template (optional — falls back to localStorage if unset)
cp .env.example .env

# Start dev server
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run lint` | Run `oxlint` using `.oxlintrc.json` |
| `npm run preview` | Serve the production build locally |

---

## Environment Variables & Analytics

LazyDev tracks global anonymous visit and component-copy counts with **Supabase**. If environment variables are omitted, the app gracefully falls back to per-browser `localStorage`.

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

### Supabase Setup

1. Create a Supabase project.
2. Create `public.site_stats` and `public.component_copies` with Row Level Security enabled (public `SELECT` only).
3. Add the atomic `increment_visit()` and `increment_copy(target_id)` RPC functions (`SECURITY DEFINER`, locked `search_path = ''`, `GRANT EXECUTE` to `anon, authenticated`).
4. Apply the hardened validation migration in [supabase/migrations/001_harden_increment_copy.sql](supabase/migrations/001_harden_increment_copy.sql) so invalid `target_id` values are rejected.

> **Security note:** Never expose a `service_role` or secret key in `.env` variables prefixed with `VITE_`. Use only the public publishable key.

---

## Project Structure

```text
├── public/
│   ├── _headers          # Security & caching headers (Netlify / Cloudflare)
│   ├── _redirects        # SPA fallback rule (Netlify / Cloudflare)
│   ├── favicon.svg       # LazyDev monogram icon
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/       # Shell UI: Navbar, Sidebar, Hero, Catalog, Analytics, CodeViewer
│   ├── data/             # Static data (legal policies)
│   ├── elements/         # 68 standalone element folders (<Component>.tsx, demo.tsx, index.ts)
│   ├── lib/              # Supabase client & analytics helpers
│   ├── registry/         # Lightweight metadata index + lazy import.meta.glob loaders
│   ├── types/            # Shared TypeScript interfaces
│   ├── App.tsx           # Client-side History API router & layout shell
│   ├── index.css         # Tailwind v4 theme tokens & motion keyframes
│   └── main.tsx          # Entry point
├── supabase/migrations/  # Database hardening SQL
├── .env.example          # Environment variable template
├── .oxlintrc.json        # Pinned Oxlint configuration
├── index.html            # SEO, Open Graph & Twitter metadata
└── vercel.json           # Vercel SPA rewrites & security headers
```

---

## Deployment

- **Vercel:** Ready out of the box via `vercel.json` (SPA fallback, immutable `/assets/*` caching, security headers). Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Project Settings → Environment Variables.
- **Netlify / Cloudflare Pages:** Uses `public/_redirects` and `public/_headers`. Build command: `npm run build`. Output directory: `dist`.

Before launching on a custom domain, replace `https://lazydev.example` in `public/robots.txt` and `public/sitemap.xml` with your production URL.

---

## License

The application shell is licensed under the **MIT License**. Individual third-party dependencies (`react`, `lucide-react`, `prism-react-renderer`, `sonner`, `@supabase/supabase-js`, `tailwindcss`) carry their respective open-source licenses.
