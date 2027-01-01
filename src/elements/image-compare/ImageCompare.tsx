'use client';
import { useState } from 'react';

export function ImageCompare({ className = '' }: { className?: string }) {
  const [pos, setPos] = useState(50);

  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-4 bg-slate-950 p-6 ${className}`}>
      <style>{`
        @keyframes ic-drift { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(10px); } }
        @keyframes ic-twinkle { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
      `}</style>
      <div className="relative h-64 w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 shadow-2xl select-none">
        {/* Night layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070b1a] via-[#131d42] to-[#1e2952] p-6 text-white">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase backdrop-blur">Night</span>
          <div className="pointer-events-none absolute top-10 right-16 h-12 w-12 rounded-full bg-slate-100 shadow-[0_0_30px_rgba(226,232,240,0.65)]" />
          {[
            { l: '18%', t: '32%', d: '0s' },
            { l: '36%', t: '20%', d: '0.6s' },
            { l: '58%', t: '40%', d: '1.1s' },
            { l: '74%', t: '24%', d: '0.3s' },
            { l: '28%', t: '58%', d: '0.9s' },
          ].map((s, i) => (
            <span
              key={i}
              style={{ left: s.l, top: s.t, animation: `ic-twinkle 2.2s ease-in-out ${s.d} infinite` }}
              className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-white"
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-20 rounded-t-[100%] bg-slate-900/90" />
        </div>

        {/* Day layer clipped */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-sky-400 via-sky-200 to-amber-100 p-6 text-slate-900"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <span className="rounded-full bg-white/60 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase backdrop-blur">Day</span>
          <div className="pointer-events-none absolute top-10 left-20 h-14 w-14 rounded-full bg-amber-300 shadow-[0_0_40px_rgba(251,191,36,0.85)]" />
          <div
            style={{ animation: 'ic-drift 5s ease-in-out infinite' }}
            className="pointer-events-none absolute top-20 left-48 h-7 w-24 rounded-full bg-white/85 shadow-sm"
          />
          <div
            style={{ animation: 'ic-drift 6.5s ease-in-out reverse infinite' }}
            className="pointer-events-none absolute top-28 right-24 h-6 w-20 rounded-full bg-white/75 shadow-sm"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 rounded-t-[100%] bg-emerald-500/80" />
        </div>

        {/* Glowing divider */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[3px] bg-white shadow-[0_0_16px_rgba(255,255,255,0.95)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 shadow-xl ring-4 ring-white/30">
            ↔
          </div>
        </div>

        <input
          type="range"
          min={4}
          max={96}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare day and night"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase tabular-nums">
        Split: {pos}%
      </span>
    </div>
  );
}
