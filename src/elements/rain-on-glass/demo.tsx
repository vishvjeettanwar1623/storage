import { RainOnGlass } from './RainOnGlass';

export function RainOnGlassDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080a10]">
      <RainOnGlass />
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <span className="border-2 border-[#0c0c0c] bg-[#f8f8f6] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0c0c0c] uppercase">
          Procedural window rain · bokeh refraction
        </span>
      </div>
    </div>
  );
}
