'use client';
import { useState } from 'react';

export function DoorReveal({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f2f1ed] p-6 ${className}`}>
      <div className="relative h-52 w-80 overflow-hidden rounded-2xl border border-[#d6d3c9] bg-[#18181b] shadow-xl [perspective:950px]">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#faf9f6]">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#d4a373] uppercase">Unlocked</span>
          <h3 className="mt-2 text-2xl font-semibold">Launch Kit Ready</h3>
          <p className="mt-1 text-xs text-zinc-400">Clean templates for every release.</p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          style={{
            transformOrigin: 'left center',
            transform: `rotateY(${open ? -115 : 0}deg)`,
            transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="absolute inset-y-0 left-0 flex w-1/2 items-center justify-end border-r border-black/10 bg-[#faf9f5] pr-4 text-xs font-semibold text-[#18181b]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#18181b]" />
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          style={{
            transformOrigin: 'right center',
            transform: `rotateY(${open ? 115 : 0}deg)`,
            transition: 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="absolute inset-y-0 right-0 flex w-1/2 items-center justify-start bg-[#faf9f5] pl-4 text-xs font-semibold text-[#18181b]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#18181b]" />
        </button>
      </div>

      <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-full bg-[#18181b] px-4 py-1.5 text-xs font-medium text-white">
        {open ? 'Close doors' : 'Open doors'}
      </button>
    </div>
  );
}
