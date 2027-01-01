'use client';
import { useState } from 'react';

const WORDS = ['INTERACTIVE', 'THREE-D', 'ZERO-DEPS', 'SMOOTH', 'CLEAN-CODE', 'LAZYDEV'];

export function RibbonBanner({ className = '' }: { className?: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-8 overflow-hidden bg-[#141518] p-6 text-white ${className}`}>
      <style>{`@keyframes rb-spin { from { transform: rotateX(-12deg) rotateY(0deg); } to { transform: rotateX(-12deg) rotateY(-360deg); } }`}</style>
      <div className="h-24 w-48 [perspective:900px]">
        <div
          style={{
            transformStyle: 'preserve-3d',
            animation: 'rb-spin 16s linear infinite',
            animationPlayState: paused ? 'paused' : 'running',
          }}
          className="relative mx-auto h-14 w-36"
        >
          {WORDS.map((word, i) => (
            <div
              key={word}
              style={{ transform: `rotateY(${i * (360 / WORDS.length)}deg) translateZ(165px)` }}
              className="absolute inset-0 flex items-center justify-center border-y border-white/25 bg-[#1d1f25]/95 font-mono text-xs font-semibold tracking-[0.18em] text-[#f4f3ef]"
            >
              {word}
            </div>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setPaused((p) => !p)} className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium hover:bg-white/10">
        {paused ? 'Resume drum' : 'Pause drum'}
      </button>
    </div>
  );
}
