import { AuroraVeil } from './AuroraVeil';

export function AuroraVeilDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#06090e]">
      <AuroraVeil />
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <span className="border-2 border-[#0c0c0c] bg-[#f8f8f6] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0c0c0c] uppercase">
          Move pointer to drift the ribbons
        </span>
      </div>
    </div>
  );
}
