import BurnThrough from './BurnThrough';

export function BurnThroughDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#0e0d0c]">
      <BurnThrough name="IGNITE" role="Scroll-driven WebGL reveal">
        <div className="max-w-md text-center">
          <span className="font-mono text-xs tracking-widest text-amber-400 uppercase">
            Revealed Beneath
          </span>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#e9e2d3]">
            Ashes &amp; Embers
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            The procedural FBM noise mask burns outward from the center with
            scorched edges, char, and flickering ember light as you scroll.
          </p>
        </div>
      </BurnThrough>
    </div>
  );
}
