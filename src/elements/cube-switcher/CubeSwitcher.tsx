'use client';
import { useState } from 'react';

const FACES = [
  { label: 'Starter', price: '$12', note: 'For solo builders & quick experiments', rot: 0 },
  { label: 'Pro', price: '$29', note: 'Unlimited projects & priority builds', rot: -90 },
  { label: 'Team', price: '$79', note: 'Shared design tokens & 10 seats', rot: -180 },
  { label: 'Scale', price: '$149', note: 'Custom SLA & dedicated support', rot: -270 },
];

export function CubeSwitcher({ className = '' }: { className?: string }) {
  const [idx, setIdx] = useState(0);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-8 bg-[#efeee9] p-6 ${className}`}>
      <div className="h-44 w-64 [perspective:900px]">
        <div
          style={{
            transform: `translateZ(-128px) rotateY(${FACES[idx].rot}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative h-full w-full"
        >
          {FACES.map((face, i) => (
            <div
              key={face.label}
              style={{
                transform: `rotateY(${i * 90}deg) translateZ(128px)`,
                backfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#d6d3c9] bg-white p-6 text-[#171714] shadow-[0_14px_30px_rgba(23,23,20,0.08)]"
            >
              <span className="text-xs font-semibold tracking-wider text-[#66635a] uppercase">{face.label}</span>
              <div>
                <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums">{face.price}</span>
                <span className="ml-1 text-xs text-[#66635a]">/mo</span>
              </div>
              <p className="text-xs text-[#524f47]">{face.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5 rounded-full border border-[#d6d3c9] bg-white p-1.5 shadow-sm">
        {FACES.map((f, i) => (
          <button
            key={f.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${i === idx ? 'bg-[#171714] text-white' : 'text-[#524f47] hover:bg-[#f4f2ec]'}`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
