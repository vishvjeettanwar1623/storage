'use client';
import { useState } from 'react';

export function Compass3D({ className = '' }: { className?: string }) {
  const [angle, setAngle] = useState(32);

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        setAngle(Math.round((Math.atan2(dy, dx) * 180) / Math.PI + 90));
      }}
      className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f2f1ed] p-6 ${className}`}
    >
      <div className="[perspective:700px]">
        <div
          style={{ transform: 'rotateX(22deg)' }}
          className="relative flex h-44 w-44 items-center justify-center rounded-full border-4 border-[#181816] bg-white shadow-[0_24px_40px_rgba(24,24,22,0.16)]"
        >
          <span className="absolute top-2.5 font-mono text-[10px] font-bold text-[#c44536]">N</span>
          <span className="absolute bottom-2.5 font-mono text-[10px] text-[#66635a]">S</span>
          <span className="absolute right-3 font-mono text-[10px] text-[#66635a]">E</span>
          <span className="absolute left-3 font-mono text-[10px] text-[#66635a]">W</span>
          <div
            style={{
              transform: `rotate(${angle}deg)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="flex h-32 w-4 flex-col items-center"
          >
            <div className="h-1/2 w-0 border-x-[6px] border-b-[60px] border-x-transparent border-b-[#c44536]" />
            <div className="h-1/2 w-0 border-x-[6px] border-t-[60px] border-x-transparent border-t-[#181816]" />
          </div>
          <span className="absolute h-3 w-3 rounded-full bg-white ring-2 ring-[#181816]" />
        </div>
      </div>
      <span className="font-mono text-xs text-[#524f47] tabular-nums">
        Bearing: {((angle % 360) + 360) % 360}°
      </span>
    </div>
  );
}
