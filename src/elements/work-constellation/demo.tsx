import WorkConstellation from './WorkConstellation';

export function WorkConstellationDemo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#e4dccb]">
      <div className="w-full">
        <WorkConstellation />
      </div>
      <span className="font-mono text-[11px] text-[#5a544e]">
        Hover any node to highlight and open the project link
      </span>
    </div>
  );
}
