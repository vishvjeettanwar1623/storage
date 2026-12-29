import WoodblockPrint from './WoodblockPrint';

const SAMPLE_ARTWORK = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900">
    <rect width="720" height="900" fill="#efe9de"/>
    <path d="M0 560 Q180 420 360 490 T720 430 V900 H0 Z" fill="#9c968b"/>
    <path d="M0 640 L160 420 L290 540 L440 310 L620 560 L720 500 V900 H0 Z" fill="#4f5256"/>
    <path d="M0 720 Q200 660 390 710 T720 670 V900 H0 Z" fill="#1e1c1a"/>
    <rect x="250" y="610" width="22" height="190" fill="#141210"/>
    <rect x="448" y="610" width="22" height="190" fill="#141210"/>
    <rect x="210" y="635" width="300" height="18" fill="#141210"/>
    <rect x="190" y="595" width="340" height="24" rx="4" fill="#141210"/>
  </svg>
`)}`;

export function WoodblockPrintDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#0e0d0c]">
      <div className="pointer-events-none sticky top-3 z-10 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e9e2d3]">
          Scroll down inside the frame to print each ink block
        </span>
      </div>
      <WoodblockPrint src={SAMPLE_ARTWORK} title="Mountain Gate" />
    </div>
  );
}
