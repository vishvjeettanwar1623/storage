import ShojiDoors from './ShojiDoors';

export function ShojiDoorsDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#0e0d0c]">
      <ShojiDoors leftText="ELEMENTS" rightText="ARCHIVE">
        <div className="max-w-md text-center">
          <span className="font-mono text-xs tracking-widest text-amber-400 uppercase">
            Welcome Inside
          </span>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#e9e2d3]">
            Quiet Craft
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Weighted wooden lattice shoji doors slide apart smoothly as you
            scroll down, revealing the room behind them.
          </p>
        </div>
      </ShojiDoors>
    </div>
  );
}
