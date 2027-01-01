'use client';
import { useState } from 'react';

export function CubeLoader({ className = '' }: { className?: string }) {
  const [paused, setPaused] = useState(false);
  const [wire, setWire] = useState(false);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-10 bg-[#f5f4f0] p-6 ${className}`}>
      <style>{'@keyframes cl-spin { from { transform: rotateX(-24deg) rotateY(0deg); } to { transform: rotateX(-24deg) rotateY(360deg); } }'}</style>
      <div className="h-24 w-24 [perspective:700px]">
        <div
          style={{
            transformStyle: 'preserve-3d',
            animation: 'cl-spin 6s linear infinite',
            animationPlayState: paused ? 'paused' : 'running',
          }}
          className="relative h-full w-full"
        >
          {[
            'translateZ(48px)',
            'rotateY(180deg) translateZ(48px)',
            'rotateY(90deg) translateZ(48px)',
            'rotateY(-90deg) translateZ(48px)',
            'rotateX(90deg) translateZ(48px)',
            'rotateX(-90deg) translateZ(48px)',
          ].map((t, i) => (
            <div
              key={i}
              style={{ transform: t }}
              className={`absolute inset-0 border-2 border-[#18181b] ${wire ? 'bg-transparent' : 'bg-[#e8e5dd]/85'}`}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button type="button" onClick={() => setPaused((p) => !p)} className="rounded-full bg-[#18181b] px-4 py-1.5 text-xs font-medium text-white">
          {paused ? 'Play' : 'Pause'}
        </button>
        <button type="button" onClick={() => setWire((w) => !w)} className="rounded-full border border-[#d6d3c9] bg-white px-4 py-1.5 text-xs font-medium text-[#18181b]">
          {wire ? 'Solid' : 'Wireframe'}
        </button>
      </div>
    </div>
  );
}
