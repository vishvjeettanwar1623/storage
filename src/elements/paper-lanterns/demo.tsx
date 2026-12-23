import PaperLanterns from './PaperLanterns';

export function PaperLanternsDemo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#0e0d0c]">
      <div className="w-full">
        <PaperLanterns />
      </div>
      <span className="font-mono text-[11px] text-[#a9a193]">
        Hover or click any lantern to light and sway it
      </span>
    </div>
  );
}
