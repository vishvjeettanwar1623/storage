import KineticSlice from './KineticSlice';

export function KineticSliceDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <KineticSlice text="MOTION" slices={22} />
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <span className="bg-black/85 px-3 py-1 font-mono text-[11px] text-[#ffd60a]">
          Sweep horizontally to shear the sliced headline with spring lag
        </span>
      </div>
    </div>
  );
}
