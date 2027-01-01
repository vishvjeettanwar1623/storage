'use client';
import { useState } from 'react';

const PRESETS = [
  { id: 'paper', name: 'Paper', note: 'Warm off-white canvas' },
  { id: 'ink', name: 'Ink', note: 'High-contrast dark mode' },
  { id: 'stone', name: 'Stone', note: 'Muted editorial neutral' },
];

export function CardTray({ className = '' }: { className?: string }) {
  const [selected, setSelected] = useState('ink');

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#eceae3] p-6 [perspective:1000px] ${className}`}>
      <div
        style={{ transform: 'rotateX(22deg)', transformStyle: 'preserve-3d' }}
        className="flex gap-3 rounded-2xl border border-[#d4d0c5] bg-[#e2dfd7] p-4 shadow-[0_24px_48px_rgba(24,24,20,0.14)]"
      >
        {PRESETS.map((p) => {
          const active = selected === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p.id)}
              style={{
                transform: active ? 'translate3d(0, -18px, 32px)' : 'translate3d(0, 0, 0)',
                transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`flex h-36 w-28 flex-col justify-between rounded-xl border p-4 text-left shadow-md sm:w-32 ${active ? 'border-[#18181b] bg-[#18181b] text-white' : 'border-[#d6d3c9] bg-white text-[#18181b]'}`}
            >
              <span className="text-sm font-semibold">{p.name}</span>
              <span className="text-[11px] opacity-70">{p.note}</span>
            </button>
          );
        })}
      </div>
      <span className="text-xs text-[#66635a]">Selected preset: <strong className="capitalize text-[#18181b]">{selected}</strong></span>
    </div>
  );
}
