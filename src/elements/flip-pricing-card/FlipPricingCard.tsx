'use client';
import { useState } from 'react';

export function FlipPricingCard({ className = '' }: { className?: string }) {
  const [annual, setAnnual] = useState(false);

  return (
    <div className={`flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-6 bg-[#f4f3ef] p-6 [perspective:1100px] ${className}`}>
      <div className="flex rounded-full border border-[#d6d3c9] bg-white p-1">
        <button type="button" onClick={() => setAnnual(false)} className={`rounded-full px-4 py-1 text-xs font-medium transition ${!annual ? 'bg-[#18181b] text-white' : 'text-[#5b584f]'}`}>Monthly</button>
        <button type="button" onClick={() => setAnnual(true)} className={`rounded-full px-4 py-1 text-xs font-medium transition ${annual ? 'bg-[#18181b] text-white' : 'text-[#5b584f]'}`}>Annual</button>
      </div>

      <div
        onClick={() => setAnnual((v) => !v)}
        style={{
          transform: `rotateY(${annual ? 180 : 0}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 580ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative h-64 w-72 cursor-pointer"
      >
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#d6d3c9] bg-white p-6 shadow-[0_18px_40px_rgba(24,24,27,0.08)] [backface-visibility:hidden]">
          <div>
            <span className="text-xs font-medium text-[#6b685f]">Studio · Monthly</span>
            <p className="mt-2 font-mono text-4xl font-semibold text-[#18181b] tabular-nums">$24<span className="text-sm font-normal text-[#6b685f]">/mo</span></p>
          </div>
          <ul className="space-y-1.5 text-xs text-[#4f4c45]">
            <li>Unlimited component exports</li>
            <li>Commercial team license</li>
            <li>Cancel any time</li>
          </ul>
          <span className="text-[11px] font-medium text-[#18181b]">Click card for annual savings</span>
        </div>

        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-[#18181b] p-6 text-[#faf9f6] shadow-[0_22px_46px_rgba(24,24,27,0.22)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div>
            <span className="text-xs font-medium text-[#d4a373]">Studio · Annual (Save 25%)</span>
            <p className="mt-2 font-mono text-4xl font-semibold tabular-nums">$18<span className="text-sm font-normal text-zinc-400">/mo</span></p>
          </div>
          <ul className="space-y-1.5 text-xs text-zinc-300">
            <li>Everything in Monthly</li>
            <li>Priority Figma token sync</li>
            <li>Early access releases</li>
          </ul>
          <span className="text-[11px] font-medium text-[#d4a373]">Billed $216 once a year</span>
        </div>
      </div>
    </div>
  );
}
