'use client';
import { useState } from 'react';

const PANELS = [
  { step: 'A', title: 'Research', text: 'Audit real user flows before sketching layouts.', bg: '#ffffff' },
  { step: 'B', title: 'Prototype', text: 'Validate spacing, contrast, and motion timing.', bg: '#f4f2ec' },
  { step: 'C', title: 'Ship', text: 'Deliver clean TypeScript with zero excess.', bg: '#18181b', dark: true },
];

export function AccordionPleats({ className = '' }: { className?: string }) {
  const [flat, setFlat] = useState(true);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-8 bg-[#eceae3] p-6 [perspective:1100px] ${className}`}>
      <div className="flex items-stretch [transform-style:preserve-3d]">
        {PANELS.map((p, i) => {
          const deg = flat ? 0 : i === 0 ? 32 : i === 1 ? -32 : 32;
          return (
            <div
              key={p.step}
              style={{
                backgroundColor: p.bg,
                transform: `rotateY(${deg}deg) translateX(${flat ? 0 : i * -14}px)`,
                transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`flex h-48 w-36 flex-col justify-between border border-black/10 p-4 shadow-lg sm:w-44 ${p.dark ? 'text-white' : 'text-[#18181b]'}`}
            >
              <span className="font-mono text-[11px] opacity-60">{p.step}</span>
              <div>
                <h3 className="text-base font-semibold">{p.title}</h3>
                <p className="mt-1 text-[11px] leading-snug opacity-75">{p.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" onClick={() => setFlat((v) => !v)} className="rounded-full bg-[#18181b] px-4 py-1.5 text-xs font-medium text-white">
        {flat ? 'Fold pleats' : 'Flatten brochure'}
      </button>
    </div>
  );
}
