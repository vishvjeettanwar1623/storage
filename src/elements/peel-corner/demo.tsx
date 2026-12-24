import PeelCorner from './PeelCorner';

export function PeelCornerDemo() {
  return (
    <div className="h-full w-full overflow-hidden">
      <PeelCorner title="Peel the corner">
        <div className="flex h-full flex-col items-center justify-center text-center">
          <span className="font-mono text-xs tracking-widest text-amber-400 uppercase">
            Hidden Layer
          </span>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#e9e2d3]">
            Page Peeled Back
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
            Grab or click the bottom-right corner to fold the page over using
            dynamic polygon clipping and a mirrored SVG flap.
          </p>
        </div>
      </PeelCorner>
    </div>
  );
}
