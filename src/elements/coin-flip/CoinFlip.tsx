'use client';
import { useState } from 'react';

export function CoinFlip({ className = '' }: { className?: string }) {
  const [deg, setDeg] = useState(0);
  const [side, setSide] = useState<'Heads' | 'Tails'>('Heads');
  const [count, setCount] = useState({ Heads: 1, Tails: 0 });

  const flip = () => {
    const nextSide: 'Heads' | 'Tails' = Math.random() > 0.5 ? 'Heads' : 'Tails';
    const base = Math.ceil(deg / 360) * 360 + 1080;
    setDeg(nextSide === 'Heads' ? base : base + 180);
    setSide(nextSide);
    setCount((c) => ({ ...c, [nextSide]: c[nextSide] + 1 }));
  };

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-7 bg-[#f4f3ef] p-6 ${className}`}>
      <div className="h-36 w-36 [perspective:800px]">
        <button
          type="button"
          onClick={flip}
          style={{
            transform: `rotateY(${deg}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 950ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative h-full w-full cursor-pointer rounded-full"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full border-4 border-[#b8a57d] bg-gradient-to-br from-[#e7dcc0] to-[#c7b385] text-[#2b2416] shadow-xl [backface-visibility:hidden]">
            <span className="font-mono text-2xl font-bold">H</span>
            <span className="text-[10px] tracking-widest uppercase">Heads</span>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full border-4 border-[#8f939a] bg-gradient-to-br from-[#d9dde2] to-[#aeb3bc] text-[#1a1c20] shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span className="font-mono text-2xl font-bold">T</span>
            <span className="text-[10px] tracking-widest uppercase">Tails</span>
          </div>
        </button>
      </div>
      <div className="flex items-center gap-4">
        <button type="button" onClick={flip} className="rounded-full bg-[#181816] px-5 py-1.5 text-xs font-semibold text-white">Flip token</button>
        <span className="font-mono text-xs text-[#524f47] tabular-nums">{side} · H:{count.Heads} T:{count.Tails}</span>
      </div>
    </div>
  );
}
