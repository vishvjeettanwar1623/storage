import LenticularPrint from './LenticularPrint';

const svgDataUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

const SAMPLE_FRAMES = [
  svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <rect width="900" height="600" fill="#18181a"/>
      <line x1="60" y1="60" x2="840" y2="60" stroke="#3f3f46" stroke-width="2"/>
      <line x1="60" y1="540" x2="840" y2="540" stroke="#3f3f46" stroke-width="2"/>
      <circle cx="450" cy="260" r="130" fill="#e07a5f"/>
      <text x="60" y="510" fill="#f4f1ea" font-family="Geist, sans-serif" font-size="68" font-weight="500">01 / North</text>
      <text x="840" y="100" text-anchor="end" fill="#a1a1a6" font-family="monospace" font-size="22">58.9° N</text>
    </svg>
  `),
  svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <rect width="900" height="600" fill="#0f1b24"/>
      <line x1="60" y1="60" x2="840" y2="60" stroke="#2c4a5e" stroke-width="2"/>
      <line x1="60" y1="540" x2="840" y2="540" stroke="#2c4a5e" stroke-width="2"/>
      <rect x="310" y="140" width="280" height="240" rx="16" fill="none" stroke="#52a9ff" stroke-width="6"/>
      <rect x="360" y="190" width="180" height="140" rx="8" fill="#52a9ff" opacity="0.22"/>
      <text x="60" y="510" fill="#e6edf5" font-family="Geist, sans-serif" font-size="68" font-weight="500">02 / Tide</text>
      <text x="840" y="100" text-anchor="end" fill="#8fbfe6" font-family="monospace" font-size="22">14:20 UTC</text>
    </svg>
  `),
  svgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <rect width="900" height="600" fill="#161f1a"/>
      <line x1="60" y1="60" x2="840" y2="60" stroke="#2e4236" stroke-width="2"/>
      <line x1="60" y1="540" x2="840" y2="540" stroke="#2e4236" stroke-width="2"/>
      <polygon points="450,120 620,380 280,380" fill="#4cc38a" opacity="0.82"/>
      <text x="60" y="510" fill="#edf5f0" font-family="Geist, sans-serif" font-size="68" font-weight="500">03 / Ridge</text>
      <text x="840" y="100" text-anchor="end" fill="#8ecfa9" font-family="monospace" font-size="22">2,140 m</text>
    </svg>
  `),
];

export function LenticularPrintDemo() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-lg">
      <LenticularPrint
        images={SAMPLE_FRAMES}
        lenses={96}
        maxTilt={24}
        flipAngle={17}
        sheen={0.78}
        ghosting={0.04}
        aberration={0.45}
        radius={14}
        shadow={0.6}
        idleSway
        intro
      />
      <div className="pointer-events-none absolute right-0 bottom-2 left-0 text-center font-mono text-[11px] text-[#85858b]">
        Tilt, drag, or click to step between plates
      </div>
    </div>
  );
}
