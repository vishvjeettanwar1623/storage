'use client';
import { useState } from 'react';

export function DepthDashboard({ className = '' }: { className?: string }) {
  const [depth, setDepth] = useState(28);
  const [tilt, setTilt] = useState({ rx: 10, ry: -14 });

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTilt({
          rx: 12 - ((e.clientY - r.top) / r.height) * 16,
          ry: ((e.clientX - r.left) / r.width) * 26 - 13,
        });
      }}
      className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f2f1ed] p-6 [perspective:1100px] ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 260ms ease-out',
        }}
        className="relative h-48 w-80 rounded-2xl border border-[#d6d3ca] bg-white p-4 shadow-xl"
      >
        <div
          style={{ transform: `translateZ(${depth}px)` }}
          className="absolute top-5 left-5 h-36 w-16 rounded-xl border border-[#dfdcd3] bg-[#f7f6f2] p-2.5 shadow-md"
        >
          <div className="h-2 w-8 rounded bg-[#181816]" />
          <div className="mt-3 h-1.5 w-10 rounded bg-[#cfcbc0]" />
          <div className="mt-2 h-1.5 w-8 rounded bg-[#cfcbc0]" />
        </div>
        <div
          style={{ transform: `translateZ(${depth * 1.4}px)` }}
          className="absolute top-5 right-5 h-16 w-48 rounded-xl border border-[#dfdcd3] bg-white p-3 shadow-lg"
        >
          <p className="text-[10px] text-[#66635a]">Latency</p>
          <p className="font-mono text-lg font-bold text-[#181816] tabular-nums">18 ms</p>
        </div>
        <div
          style={{ transform: `translateZ(${depth * 1.8}px)` }}
          className="absolute right-5 bottom-5 flex h-16 w-48 items-end gap-1.5 rounded-xl bg-[#181816] p-3 shadow-xl"
        >
          {[35, 62, 48, 84, 70, 92, 58].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-[#e5e2d9]" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>

      <label className="flex w-64 items-center gap-3 text-xs text-[#524f47]">
        <span>Z-Depth</span>
        <input type="range" min={0} max={42} value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="flex-1 accent-[#181816]" />
      </label>
    </div>
  );
}
