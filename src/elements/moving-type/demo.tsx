import MovingType from './MovingType';

export function MovingTypeDemo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#e4dccb]">
      <div className="w-full">
        <MovingType title="PRESS EDITION" />
      </div>
      <span className="font-mono text-[11px] text-[#5a544e]">
        Click the headline to stamp the type blocks again
      </span>
    </div>
  );
}
