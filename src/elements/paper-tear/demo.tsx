import PaperTear from './PaperTear';

export function PaperTearDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#0e0d0c]">
      <PaperTear name="RIPPED" role="Scroll to tear apart">
        <div className="max-w-md text-center">
          <span className="font-mono text-xs tracking-widest text-rose-400 uppercase">
            Underneath
          </span>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#e9e2d3]">
            Torn Reveal
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Deterministic SVG-grain paper splits along a jagged polygon seam
            with pale fiber edges peeking past the printed sheet.
          </p>
        </div>
      </PaperTear>
    </div>
  );
}
