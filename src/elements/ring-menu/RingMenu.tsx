'use client';
import { useState } from 'react';

const ROUTES = ['Overview', 'Catalog', 'Shaders', 'Tokens', 'Docs'];

export function RingMenu({ className = '' }: { className?: string }) {
  const [idx, setIdx] = useState(0);
  const step = 360 / ROUTES.length;

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-8 overflow-hidden bg-[#141518] p-6 text-white ${className}`}>
      <div className="relative h-28 w-72 [perspective:900px]">
        <div
          style={{
            transform: `rotateX(-16deg) rotateY(${-idx * step}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative mx-auto mt-8 h-12 w-36"
        >
          {ROUTES.map((label, i) => {
            const hot = i === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setIdx(i)}
                style={{
                  transform: `rotateY(${i * step}deg) translateZ(150px)`,
                }}
                className={`absolute inset-0 flex items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
                  hot ? 'border-white bg-white text-[#141518]' : 'border-white/20 bg-[#1f2128] text-white/75 hover:border-white/40'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
      <span className="text-xs text-white/60">Active section: <strong className="text-white">{ROUTES[idx]}</strong></span>
    </div>
  );
}
