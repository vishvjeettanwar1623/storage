import ChromaticType from './ChromaticType';

export function ChromaticTypeDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <ChromaticType text="OPTICS" />
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#f8f8f6]">
          Sweep across the headline to bend and split RGB channels
        </span>
      </div>
    </div>
  );
}
