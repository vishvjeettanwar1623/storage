import SnowCap from './SnowCap';

export function SnowCapDemo() {
  return (
    <div className="flex flex-col items-center justify-center gap-12 py-10">
      <div className="flex flex-wrap items-center justify-center gap-8">
        <SnowCap depth={12} overhang={3.5} buildTime={6}>
          <button
            type="button"
            className="btn-primary inline-flex h-11 cursor-pointer items-center rounded-lg px-5 text-[14px] font-medium"
          >
            Brush snow off
          </button>
        </SnowCap>

        <SnowCap depth={10} overhang={2.5} radius={8}>
          <span className="inline-flex h-10 items-center rounded-lg border border-[#ededed]/[0.12] bg-[#19191b] px-4 font-mono text-[12px] text-[#ededed]">
            build 2026.12
          </span>
        </SnowCap>
      </div>

      <SnowCap depth={14} overhang={4} lumpiness={0.58} buildTime={7}>
        <div className="w-[300px] rounded-xl border border-[#ededed]/[0.08] bg-[#19191b] p-6 text-center">
          <h3 className="text-[16px] font-medium text-[#ededed]">Surface cap</h3>
          <p className="mt-2 text-[13px] leading-5 text-[#a1a1a6]">
            Sweep your pointer along the top edge to knock the snow loose, then
            watch it accumulate again.
          </p>
        </div>
      </SnowCap>
    </div>
  );
}
