import MagneticField from './MagneticField';

export function MagneticFieldDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <MagneticField />
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <span className="bg-black/80 px-3 py-1 font-mono text-[11px] text-[#ffd60a]">
          Drag the second pole to bend the vector field lines
        </span>
      </div>
    </div>
  );
}
