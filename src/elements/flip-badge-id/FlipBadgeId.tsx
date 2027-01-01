'use client';
import { useState } from 'react';

export function FlipBadgeId({ className = '' }: { className?: string }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`flex h-full min-h-[360px] w-full flex-col items-center justify-center bg-[#f1f0ec] p-6 [perspective:1000px] ${className}`}>
      <div className="mb-1 h-8 w-3 rounded-t-full bg-[#2f3b4a]" />
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        style={{
          transform: `rotateY(${flipped ? 180 : 0}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative h-64 w-48 cursor-pointer text-left"
      >
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#d6d3c9] bg-white p-5 shadow-[0_20px_40px_rgba(24,24,27,0.12)] [backface-visibility:hidden]">
          <div className="flex justify-center"><span className="h-2 w-10 rounded-full bg-[#d6d3c9]" /></div>
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2f3b4a] text-sm font-semibold text-white">AR</div>
            <h3 className="mt-3 text-base font-semibold text-[#18181b]">Alex Rivera</h3>
            <p className="text-xs text-[#6b685f]">Speaker Pass</p>
          </div>
          <span className="font-mono text-[10px] tracking-widest text-[#8a867c] uppercase">ID · 2048</span>
        </div>

        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-[#1f2933] p-5 text-[#f4f3ef] shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-mono text-[10px] tracking-widest text-white/50 uppercase">All Access</span>
          <div className="grid grid-cols-4 gap-1 rounded-lg bg-white p-3">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className={`h-4 rounded-[2px] ${i % 3 === 0 || i % 5 === 0 ? 'bg-[#1f2933]' : 'bg-[#e6e4de]'}`} />
            ))}
          </div>
          <span className="text-[11px] text-white/70">Tap badge to flip front</span>
        </div>
      </button>
    </div>
  );
}
