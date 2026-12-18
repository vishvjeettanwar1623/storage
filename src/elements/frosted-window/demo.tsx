import FrostedWindow from './FrostedWindow';

const ALPINE_DUSK = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="50%" stop-color="#1e3a4c"/>
        <stop offset="82%" stop-color="#3c6e71"/>
        <stop offset="100%" stop-color="#d4a373"/>
      </linearGradient>
      <radialGradient id="sun" cx="50%" cy="68%" r="32%">
        <stop offset="0%" stop-color="#fae5c3" stop-opacity="0.9"/>
        <stop offset="50%" stop-color="#d4a373" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#d4a373" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#sky)"/>
    <rect width="1280" height="720" fill="url(#sun)"/>
    <circle cx="640" cy="460" r="78" fill="#faedcd" opacity="0.92"/>
    <path d="M0 510 L210 340 L400 470 L660 300 L900 450 L1100 320 L1280 445 L1280 720 L0 720 Z" fill="#1b262c"/>
    <path d="M0 570 L185 435 L380 545 L605 395 L870 555 L1085 425 L1280 545 L1280 720 L0 720 Z" fill="#111618"/>
  </svg>
`)}`;

export function FrostedWindowDemo() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-xl border border-[#ededed]/[0.08]">
      <FrostedWindow
        image={ALPINE_DUSK}
        message="Clear the glass"
        frost={0.32}
        strength={1.2}
        meltRadius={0.2}
        refreeze={1.8}
        shimmer={0.55}
        introDuration={1.5}
      />
      <div className="pointer-events-none absolute right-0 bottom-3 left-0 text-center">
        <span className="rounded-md bg-black/60 px-2.5 py-1 font-mono text-[11px] text-[#ededed]">
          Move or drag across the pane to thaw the frost
        </span>
      </div>
    </div>
  );
}
