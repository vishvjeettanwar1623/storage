'use client';
import { useState } from 'react';

export function Dial3D({ className = '' }: { className?: string }) {
  const [value, setValue] = useState(62);
  const angle = -135 + (value / 100) * 270;

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-7 bg-[#eceae3] p-6 ${className}`}>
      <div className="relative flex h-48 w-48 items-center justify-center [perspective:700px]">
        <div
          style={{ transform: 'rotateX(22deg)', transformStyle: 'preserve-3d' }}
          className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#c9c5ba] bg-gradient-to-b from-[#faf9f6] to-[#dedbd1] shadow-[0_22px_36px_rgba(24,24,22,0.18)]"
        >
          <div
            style={{
              transform: `rotate(${angle}deg)`,
              transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="flex h-32 w-32 items-start justify-center rounded-full border border-black/10 bg-[#181816] pt-3 shadow-inner"
          >
            <span className="h-5 w-1.5 rounded-full bg-[#e36d5d]" />
          </div>
          <span className="pointer-events-none absolute font-mono text-lg font-bold text-white tabular-nums">
            {value}
          </span>
        </div>
      </div>

      <div className="flex w-56 flex-col gap-2">
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Dial value"
          className="w-full accent-[#181816]"
        />
        <div className="flex justify-between font-mono text-[10px] text-[#66635a]">
          <span>MIN</span><span>{value}%</span><span>MAX</span>
        </div>
      </div>
    </div>
  );
}
