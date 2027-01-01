'use client';
import { useState } from 'react';

const STAGES = [
  { label: 'Draft', note: 'Editing copy & layout', bg: '#f4f2ec', fg: '#18181b' },
  { label: 'Review', note: 'Waiting on approval', bg: '#264653', fg: '#f8f7f3' },
  { label: 'Published', note: 'Live on production', bg: '#2f6e4e', fg: '#f8f7f3' },
];

export function PrismStepper({ className = '' }: { className?: string }) {
  const [idx, setIdx] = useState(0);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-8 bg-[#eceae3] p-6 ${className}`}>
      <div className="h-24 w-72 [perspective:900px]">
        <div
          style={{
            transform: `translateZ(-42px) rotateX(${-idx * 120}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative h-full w-full"
        >
          {STAGES.map((s, i) => (
            <div
              key={s.label}
              style={{
                backgroundColor: s.bg,
                color: s.fg,
                transform: `rotateX(${i * 120}deg) translateZ(42px)`,
                backfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-black/10 shadow-lg"
            >
              <span className="text-lg font-semibold tracking-tight">{s.label}</span>
              <span className="text-[11px] opacity-75">{s.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        {STAGES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${idx === i ? 'bg-[#18181b] text-white' : 'bg-white text-[#4f4c45]'}`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
