import ShatterGlass from './ShatterGlass';

export function ShatterGlassDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <ShatterGlass />
      <div className="pointer-events-none absolute right-0 bottom-4 left-0 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e9e2d3]">
          Click anywhere on the glass pane to shatter &amp; reveal the next card
        </span>
      </div>
    </div>
  );
}
