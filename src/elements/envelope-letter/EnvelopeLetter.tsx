'use client';
import { useState } from 'react';

export function EnvelopeLetter({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-6 bg-[#f4f2ec] p-6 [perspective:1000px] ${className}`}>
      <div className="relative mt-10 h-40 w-64">
        <div className="absolute inset-0 rounded-xl bg-[#d6c9b2] shadow-lg" />

        {/* Enclosed letter */}
        <div
          style={{
            transform: `translateY(${open ? -78 : -8}px)`,
            transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1) 120ms',
          }}
          className="absolute inset-x-4 top-2 flex h-32 flex-col justify-between rounded-lg border border-black/10 bg-white p-4 text-[#18181b] shadow-md"
        >
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#7a7568] uppercase">Invitation</span>
          <p className="text-sm font-semibold">Release Preview Night</p>
          <span className="text-[11px] text-[#6b685f]">Thursday · 18:00</span>
        </div>

        {/* Hinged flap */}
        <div
          style={{
            transformOrigin: 'top center',
            transform: `rotateX(${open ? 175 : 0}deg)`,
            clipPath: 'polygon(0 0, 100% 0, 50% 62%)',
            transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            zIndex: open ? 0 : 20,
          }}
          className="absolute inset-0 bg-[#cbb99a]"
        />

        {/* Front pocket */}
        <div
          style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)' }}
          className="absolute inset-0 z-10 rounded-b-xl bg-[#e2d6c0]"
        />
      </div>

      <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-full bg-[#18181b] px-4 py-1.5 text-xs font-medium text-white">
        {open ? 'Seal envelope' : 'Open envelope'}
      </button>
    </div>
  );
}
