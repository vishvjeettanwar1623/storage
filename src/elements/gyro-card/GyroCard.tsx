'use client';
import { useState } from 'react';

export function GyroCard({ className = '' }: { className?: string }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [back, setBack] = useState(false);

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ x: -py * 18, y: px * 24 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className={`flex h-full min-h-[340px] w-full flex-col items-center justify-start bg-[#f1f0ec] pt-0 pb-6 [perspective:1000px] ${className}`}
    >
      <div className="h-14 w-1.5 bg-[#181816]" />
      <button
        type="button"
        onClick={() => setBack((b) => !b)}
        style={{
          transformOrigin: 'top center',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (back ? 180 : 0)}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative h-64 w-48 cursor-pointer rounded-2xl text-left shadow-[0_24px_48px_rgba(24,24,22,0.18)]"
      >
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#d6d3ca] bg-white p-5 text-[#181816] [backface-visibility:hidden]">
          <div className="mx-auto h-2 w-10 rounded-full bg-[#e4e1d8]" />
          <div>
            <p className="font-mono text-[10px] tracking-widest text-[#c44536] uppercase">Speaker Pass</p>
            <p className="mt-1 text-xl font-bold leading-tight">Sora Patel</p>
            <p className="mt-1 text-xs text-[#66635a]">Design Engineering</p>
          </div>
          <div className="flex justify-between border-t border-[#ece9e0] pt-3 font-mono text-[10px] text-[#66635a]">
            <span>NO. 042</span>
            <span>2027</span>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#181816] p-5 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="mx-auto h-2 w-10 rounded-full bg-white/20" />
          <div className="grid grid-cols-5 gap-1 rounded-lg bg-white p-3">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className={`aspect-square ${(i * 7 + 3) % 3 === 0 ? 'bg-[#181816]' : 'bg-transparent'}`} />
            ))}
          </div>
          <p className="text-center font-mono text-[10px] text-white/60">Tap to return front</p>
        </div>
      </button>
    </div>
  );
}
