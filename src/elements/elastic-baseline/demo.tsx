import { ElasticBaseline } from './ElasticBaseline';

export function ElasticBaselineDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0c0c]">
      <ElasticBaseline text="PLUCK ME" />
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <span className="border-2 border-[#0c0c0c] bg-[#f8f8f6] px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0c0c0c] uppercase">
          Strum vertically or click to pluck the baseline
        </span>
      </div>
    </div>
  );
}
