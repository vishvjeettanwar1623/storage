'use client';
import { useState } from 'react';

export function FoldTicket({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-7 bg-[#e8e6e0] p-6 ${className}`}>
      <div className="flex items-center [perspective:1100px]">
        <div className="flex h-36 w-52 flex-col justify-between rounded-l-xl border border-r border-dashed border-[#c9c5ba] bg-white p-5 text-[#181816] shadow-md">
          <span className="font-mono text-[10px] tracking-widest text-[#c44536] uppercase">Admission</span>
          <div>
            <p className="text-lg font-bold leading-none">Design Conf</p>
            <p className="mt-1 text-xs text-[#66635a]">Hall B · Row 04</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          style={{
            transformOrigin: 'left center',
            transform: `rotateY(${open ? 0 : -138}deg)`,
            transition: 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="flex h-36 w-28 cursor-pointer flex-col justify-between rounded-r-xl border border-[#181816] bg-[#181816] p-4 text-left text-white shadow-lg"
        >
          <span className="font-mono text-[9px] tracking-widest text-white/60 uppercase">Stub</span>
          <span className="font-mono text-2xl font-bold tabular-nums">A14</span>
          <span className="text-[10px] text-white/60">Seat</span>
        </button>
      </div>

      <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-full bg-[#181816] px-4 py-1.5 text-xs font-semibold text-white">
        {open ? 'Fold stub' : 'Unfold ticket'}
      </button>
    </div>
  );
}
