'use client';
import { useState } from 'react';

export function VoxelGrid({ className = '' }: { className?: string }) {
  const [heights, setHeights] = useState([22, 34, 48, 28, 38, 56, 30, 42, 26, 44, 60, 36, 18, 32, 46, 24]);

  const bump = (idx: number) => {
    setHeights((prev) => prev.map((h, i) => (i === idx ? (h >= 72 ? 20 : h + 18) : h)));
  };

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f2f1ed] p-6 ${className}`}>
      <div className="[perspective:900px]">
        <div
          style={{ transform: 'rotateX(52deg) rotateZ(-40deg)', transformStyle: 'preserve-3d' }}
          className="grid grid-cols-4 gap-3"
        >
          {heights.map((h, i) => (
            <button
              key={i}
              type="button"
              onClick={() => bump(i)}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative h-10 w-10 cursor-pointer outline-none"
              aria-label={`Column ${i + 1} height ${h}`}
            >
              <div
                style={{
                  transform: `translateZ(${h}px)`,
                  transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className={`absolute inset-0 border border-black/15 shadow-sm ${h > 50 ? 'bg-[#c44536]' : 'bg-[#2c3038]'}`}
              />
              <div className="absolute inset-0 bg-[#dcd9d0]" />
            </button>
          ))}
        </div>
      </div>
      <span className="text-xs text-[#66635a]">Click any voxel block to raise or reset</span>
    </div>
  );
}
