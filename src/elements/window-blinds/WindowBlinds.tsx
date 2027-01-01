'use client';
import { useState } from 'react';

export function WindowBlinds({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#eceae3] p-6 ${className}`}>
      <div className="relative h-56 w-80 overflow-hidden rounded-2xl border border-[#d4d0c5] bg-[#23322c] shadow-xl [perspective:900px]">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#f4f2ec]">
          <span className="font-mono text-[10px] tracking-[0.2em] opacity-70 uppercase">Morning light</span>
          <h3 className="mt-1 text-2xl font-semibold">Studio Open</h3>
        </div>
        <div className="absolute inset-0 flex flex-col">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              style={{
                transform: `rotateX(${open ? 82 : 0}deg)`,
                transition: `transform 480ms cubic-bezier(0.16, 1, 0.3, 1) ${i * 40}ms`,
              }}
              className="flex-1 border-b border-black/10 bg-[#faf9f5]"
            />
          ))}
        </div>
      </div>

      <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-full bg-[#18181b] px-4 py-1.5 text-xs font-medium text-white">
        {open ? 'Close louvers' : 'Open louvers'}
      </button>
    </div>
  );
}
