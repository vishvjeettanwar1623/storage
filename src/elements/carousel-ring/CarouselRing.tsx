'use client';
import { useState } from 'react';

const SLIDES = [
  { id: '01', title: 'Typography', bg: '#1e293b' },
  { id: '02', title: 'Surfaces', bg: '#3f3f46' },
  { id: '03', title: 'Motion', bg: '#7c2d12' },
  { id: '04', title: 'Color', bg: '#14532d' },
  { id: '05', title: 'Layout', bg: '#1e3a8a' },
  { id: '06', title: 'Feedback', bg: '#4c1d95' },
];

export function CarouselRing({ className = '' }: { className?: string }) {
  const [step, setStep] = useState(0);
  const angle = 360 / SLIDES.length;

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-8 overflow-hidden bg-[#f2f1ed] p-6 ${className}`}>
      <div className="flex h-40 w-44 items-center justify-center [perspective:950px]">
        <div
          style={{
            transform: `translateZ(-190px) rotateY(${-step * angle}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative h-36 w-40"
        >
          {SLIDES.map((s, i) => (
            <div
              key={s.id}
              style={{
                backgroundColor: s.bg,
                transform: `rotateY(${i * angle}deg) translateZ(190px)`,
                backfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/15 p-4 text-white shadow-lg"
            >
              <span className="font-mono text-[10px] opacity-65">{s.id}</span>
              <span className="text-base font-semibold tracking-tight">{s.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setStep((s) => s - 1)} className="rounded-full border border-[#d4d0c5] bg-white px-4 py-1.5 text-xs font-medium text-[#18181b] hover:bg-[#faf9f6]">Previous</button>
        <button type="button" onClick={() => setStep((s) => s + 1)} className="rounded-full bg-[#18181b] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#2c2c31]">Next</button>
      </div>
    </div>
  );
}
