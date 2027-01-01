import HalftoneHeadline from './HalftoneHeadline';

export function HalftoneHeadlineDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <HalftoneHeadline text="PRESS" cell={12} />
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <span className="bg-black/80 px-3 py-1 font-mono text-[11px] text-[#f8f8f6]">
          Move pointer to invert halftone ink dots inside the lens
        </span>
      </div>
    </div>
  );
}
