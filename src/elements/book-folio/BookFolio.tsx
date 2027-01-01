'use client';
import { useState } from 'react';

export function BookFolio({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-6 bg-[#e8e5dd] p-6 [perspective:1200px] ${className}`}>
      <div
        onClick={() => setOpen((o) => !o)}
        className="relative h-64 w-52 cursor-pointer [transform-style:preserve-3d]"
        style={{
          transform: `translateX(${open ? 52 : 0}px) rotateX(6deg)`,
          transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Inside page */}
        <div className="absolute inset-0 flex flex-col justify-between rounded-r-xl border border-[#d4d0c5] bg-[#faf9f5] p-5 shadow-[0_18px_36px_rgba(24,24,20,0.16)]">
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#7a7568] uppercase">Chapter 01</span>
          <div>
            <h3 className="text-lg font-semibold text-[#1b1a17]">Craft at rest</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5c584e]">
              Good motion never demands attention. It clarifies where things came from and where they belong.
            </p>
          </div>
          <span className="font-mono text-[10px] text-[#8a8476]">p. 14</span>
        </div>

        {/* Hinged front cover */}
        <div
          style={{
            transformOrigin: 'left center',
            transform: `rotateY(${open ? -148 : 0}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 flex flex-col justify-between rounded-r-xl border border-black/20 bg-[#23322c] p-6 text-[#f2eee4] shadow-xl [backface-visibility:hidden]">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#a7b9b0] uppercase">Field Guide</span>
            <div>
              <h3 className="text-2xl font-semibold leading-tight">Motion &amp; Form</h3>
              <p className="mt-1 text-xs text-[#b8c7bf]">2027 Edition</p>
            </div>
            <span className="text-[11px] text-[#d3dfd8]">Click to open</span>
          </div>
          <div className="absolute inset-0 rounded-l-xl border border-[#d4d0c5] bg-[#efeae0] [backface-visibility:hidden] [transform:rotateY(180deg)]" />
        </div>
      </div>

      <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-full bg-[#23322c] px-4 py-1.5 text-xs font-medium text-[#f2eee4]">
        {open ? 'Close folio' : 'Open folio'}
      </button>
    </div>
  );
}
