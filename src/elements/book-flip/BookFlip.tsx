'use client';
import { useState } from 'react';

const PAGES = [
  { front: 'Cover', sub: 'Field Manual', back: '01 · Clarity' },
  { front: '02 · Motion', sub: 'Natural curves', back: '03 · Depth' },
  { front: '04 · Space', sub: 'Quiet grids', back: 'Colophon' },
];

export function BookFlip({ className = '' }: { className?: string }) {
  const [turned, setTurned] = useState(1);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-7 bg-[#eceae3] p-6 ${className}`}>
      <div className="relative h-56 w-80 [perspective:1200px]">
        <div className="absolute top-0 left-1/2 h-56 w-40 rounded-r-xl border border-[#d4d0c5] bg-[#faf9f6] p-5 text-[#181816] shadow-inner">
          <p className="font-mono text-[10px] text-[#66635a]">END</p>
          <p className="mt-2 text-sm font-semibold">Back cover</p>
        </div>

        {PAGES.map((p, i) => {
          const isFlipped = i < turned;
          return (
            <button
              key={p.front}
              type="button"
              onClick={() => setTurned(isFlipped ? i : i + 1)}
              style={{
                transform: `rotateY(${isFlipped ? -178 : 0}deg)`,
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                zIndex: isFlipped ? i + 1 : PAGES.length - i + 5,
                transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="absolute top-0 left-1/2 h-56 w-40 cursor-pointer text-left"
            >
              <div className="absolute inset-0 flex flex-col justify-between rounded-r-xl border border-[#cfcbc0] bg-white p-5 shadow-md [backface-visibility:hidden]">
                <span className="font-mono text-[10px] text-[#66635a]">0{i + 1}</span>
                <div>
                  <p className="text-base font-bold text-[#181816]">{p.front}</p>
                  <p className="text-xs text-[#66635a]">{p.sub}</p>
                </div>
              </div>
              <div className="absolute inset-0 flex flex-col justify-between rounded-l-xl border border-[#cfcbc0] bg-[#f6f4ee] p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span className="font-mono text-[10px] text-[#66635a]">VERSO</span>
                <p className="text-sm font-semibold text-[#181816]">{p.back}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setTurned((t) => Math.max(0, t - 1))} className="rounded-full border border-[#cfcbc0] bg-white px-3.5 py-1 text-xs font-medium">← Prev</button>
        <span className="font-mono text-[11px] text-[#524f47] tabular-nums">{turned} / {PAGES.length}</span>
        <button type="button" onClick={() => setTurned((t) => Math.min(PAGES.length, t + 1))} className="rounded-full border border-[#cfcbc0] bg-white px-3.5 py-1 text-xs font-medium">Next →</button>
      </div>
    </div>
  );
}
