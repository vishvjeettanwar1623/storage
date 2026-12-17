import Foldout from './Foldout';

const svgUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

const SPREAD_IMAGE = svgUrl(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1800" height="900" viewBox="0 0 1800 900">
    <rect width="1800" height="900" fill="#19191b"/>
    <line x1="600" y1="60" x2="600" y2="840" stroke="#2f2f34" stroke-width="2"/>
    <line x1="1200" y1="60" x2="1200" y2="840" stroke="#2f2f34" stroke-width="2"/>
    <circle cx="900" cy="450" r="190" fill="#2c3e35" opacity="0.7"/>
    <circle cx="900" cy="450" r="110" fill="#4cc38a" opacity="0.28"/>
    <text x="300" y="420" text-anchor="middle" fill="#ededed" font-family="Geist, sans-serif" font-size="40" font-weight="500">01</text>
    <text x="300" y="478" text-anchor="middle" fill="#85858b" font-family="monospace" font-size="22">Surface</text>
    <text x="900" y="440" text-anchor="middle" fill="#ededed" font-family="Geist, sans-serif" font-size="72" font-weight="500">Catalog</text>
    <text x="900" y="500" text-anchor="middle" fill="#a1a1a6" font-family="monospace" font-size="22">Three-panel folio</text>
    <text x="1500" y="420" text-anchor="middle" fill="#ededed" font-family="Geist, sans-serif" font-size="40" font-weight="500">03</text>
    <text x="1500" y="478" text-anchor="middle" fill="#85858b" font-family="monospace" font-size="22">Index</text>
  </svg>
`);

const COVER_IMAGE = svgUrl(`
  <svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
    <rect width="600" height="900" fill="#efe9de"/>
    <rect x="44" y="44" width="512" height="812" fill="none" stroke="#1f1b16" stroke-width="1.5" opacity="0.22"/>
    <rect x="220" y="290" width="160" height="160" rx="8" fill="#2c3e35"/>
    <text x="300" y="560" text-anchor="middle" fill="#1f1b16" font-family="Geist, sans-serif" font-size="44" font-weight="500">Folio 04</text>
    <text x="300" y="610" text-anchor="middle" fill="#6b6257" font-family="monospace" font-size="18">Drag flap to open</text>
  </svg>
`);

export function FoldoutDemo() {
  return (
    <div className="relative h-[420px] w-full">
      <Foldout
        image={SPREAD_IMAGE}
        cover={COVER_IMAGE}
        paperColor="#efe9de"
        creases={0.5}
        flex={1}
        tilt={0.95}
        shadow={0.6}
        intro={false}
      />
      <div className="pointer-events-none absolute right-0 bottom-2 left-0 text-center font-mono text-[11px] text-[#85858b]">
        Click or drag the flaps to fold open and closed
      </div>
    </div>
  );
}
