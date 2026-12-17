import FoldingFan from './FoldingFan';

export function FoldingFanDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#0e0d0c]">
      <div className="pointer-events-none sticky top-3 z-10 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e9e2d3]">
          Scroll down inside the frame to unfold the fan
        </span>
      </div>
      <FoldingFan />
    </div>
  );
}
