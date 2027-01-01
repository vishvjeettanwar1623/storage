import { NeonFlickerType } from './NeonFlickerType';

export function NeonFlickerTypeDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#09080a]">
      <NeonFlickerType text="VOLTAGE" />
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <span className="border-2 border-[#0c0c0c] bg-[#f8f8f6] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0c0c0c] uppercase">
          Click to surge the neon tubes
        </span>
      </div>
    </div>
  );
}
