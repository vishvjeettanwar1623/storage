import InkBleed from './InkBleed';

export function InkBleedDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#e4dccb]">
      <InkBleed title="Scroll to bleed">
        <div className="max-w-md text-center">
          <span className="font-mono text-xs tracking-widest text-stone-400 uppercase">
            Chapter II
          </span>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#e9e2d3]">
            Ink &amp; Fiber
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-300">
            A single ink drop falls to the center and spreads organically along
            simulated paper fibers with stray droplets ahead of the edge.
          </p>
        </div>
      </InkBleed>
    </div>
  );
}
