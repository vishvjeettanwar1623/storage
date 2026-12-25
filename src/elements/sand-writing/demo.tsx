import SandWriting from './SandWriting';

export function SandWritingDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#17110c]">
      <div className="pointer-events-none sticky top-3 z-10 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e8dcc8]">
          Scroll down inside the frame to blow the sand between years
        </span>
      </div>
      <SandWriting />
    </div>
  );
}
