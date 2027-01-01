'use client';
import { useState } from 'react';

export function FolderVault({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f4f2ec] p-6 [perspective:950px] ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative h-44 w-64 cursor-pointer text-left [transform-style:preserve-3d]"
        aria-expanded={open}
      >
        {/* Back folder plate */}
        <div className="absolute inset-0 rounded-2xl bg-[#c29b59] shadow-lg">
          <div className="absolute -top-4 left-4 h-5 w-20 rounded-t-lg bg-[#c29b59]" />
        </div>

        {/* Stacked paper sheets */}
        {[
          { title: 'Brand guidelines', rot: open ? -9 : 0, y: open ? -46 : -6, x: open ? -18 : 0 },
          { title: 'Motion spec', rot: open ? 8 : 0, y: open ? -56 : -10, x: open ? 18 : 0 },
          { title: 'Launch checklist', rot: open ? 0 : 0, y: open ? -68 : -14, x: 0 },
        ].map((doc, i) => (
          <div
            key={doc.title}
            style={{
              transform: `translate3d(${doc.x}px, ${doc.y}px, ${i * 2}px) rotate(${doc.rot}deg)`,
              transition: `transform 480ms cubic-bezier(0.16,1,0.3,1) ${i * 40}ms`,
            }}
            className="absolute inset-x-4 top-4 flex h-28 flex-col justify-between rounded-xl border border-black/10 bg-[#faf9f5] p-3.5 text-[#1b1a17] shadow-md"
          >
            <span className="h-1.5 w-12 rounded-full bg-black/10" />
            <span className="text-xs font-semibold">{doc.title}</span>
          </div>
        ))}

        {/* Hinged front flap */}
        <div
          style={{
            transformOrigin: 'bottom center',
            transform: `rotateX(${open ? -38 : 0}deg) translateZ(16px)`,
            transition: 'transform 480ms cubic-bezier(0.16,1,0.3,1)',
          }}
          className="absolute inset-0 flex flex-col justify-end rounded-2xl border-t border-white/30 bg-[#d4af6e] p-5 shadow-xl"
        >
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#4d3b1b] uppercase">Archive</span>
          <span className="text-base font-semibold text-[#2a200e]">Studio Assets (3)</span>
        </div>
      </button>

      <span className="text-xs text-[#66635a]">{open ? 'Click folder to close' : 'Click folder to fan documents'}</span>
    </div>
  );
}
