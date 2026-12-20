import InkInWater from './InkInWater';

export function InkInWaterDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <InkInWater name="ELEMENTS" />
      <div className="pointer-events-none absolute right-0 bottom-4 left-0 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e9e2d3]">
          Stir or click to drop ink — let go to watch it settle
        </span>
      </div>
    </div>
  );
}
