'use client';
import { useState } from 'react';

const DATA = {
  Q1: [42, 68, 54, 82, 60],
  Q2: [58, 74, 88, 64, 92],
  Q3: [72, 62, 79, 95, 76],
};
const LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
type Quarter = keyof typeof DATA;

export function PrismStats({ className = '' }: { className?: string }) {
  const [quarter, setQuarter] = useState<Quarter>('Q2');
  const [hover, setHover] = useState<number | null>(3);
  const vals = DATA[quarter];

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-between bg-[#f5f4f0] p-6 text-[#181816] ${className}`}>
      <div className="flex w-full max-w-md items-center justify-between">
        <div>
          <p className="text-sm font-semibold">3D Output Volume</p>
          <p className="text-xs text-[#66635a] tabular-nums">
            {hover !== null ? `${LABELS[hover]}: ${vals[hover]} units` : 'Hover a column'}
          </p>
        </div>
        <div className="flex gap-1 rounded-full border border-[#d6d3ca] bg-white p-1">
          {(Object.keys(DATA) as Quarter[]).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuarter(q)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${q === quarter ? 'bg-[#181816] text-white' : 'text-[#524f47]'}`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="flex h-48 w-full max-w-md items-end justify-around gap-4 pb-2 [perspective:800px]">
        {vals.map((v, i) => {
          const isHot = hover === i;
          return (
            <button
              key={LABELS[i]}
              type="button"
              onMouseEnter={() => setHover(i)}
              className="group relative flex flex-col items-center outline-none"
            >
              <div
                style={{
                  height: `${v * 1.45}px`,
                  transform: `rotateX(-10deg) rotateY(-28deg) ${isHot ? 'translateY(-6px)' : ''}`,
                  transformStyle: 'preserve-3d',
                  transition: 'height 480ms cubic-bezier(0.16,1,0.3,1), transform 220ms ease',
                }}
                className="relative w-10"
              >
                {/* Front */}
                <div className={`absolute inset-0 ${isHot ? 'bg-[#c44536]' : 'bg-[#2c3038]'}`} style={{ transform: 'translateZ(14px)' }} />
                {/* Side */}
                <div className={`absolute inset-y-0 right-0 w-7 origin-right ${isHot ? 'bg-[#993226]' : 'bg-[#1c1f24]'}`} style={{ transform: 'translateZ(14px) rotateY(90deg)' }} />
                {/* Top */}
                <div className={`absolute inset-x-0 top-0 h-7 origin-top ${isHot ? 'bg-[#e36d5d]' : 'bg-[#464c59]'}`} style={{ transform: 'translateZ(14px) rotateX(-90deg)' }} />
              </div>
              <span className="mt-4 font-mono text-[10px] text-[#66635a]">{LABELS[i]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
