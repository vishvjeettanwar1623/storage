'use client';
import { useState } from 'react';

const MODES = ['Draft', 'Review', 'Live', 'Archive'];

export function DialTurntable({ className = '' }: { className?: string }) {
  const [idx, setIdx] = useState(2);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-7 bg-[#f4f3ef] p-6 [perspective:900px] ${className}`}>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % MODES.length)}
        style={{ transform: 'rotateX(22deg)' }}
        className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#cfccc2] bg-white shadow-[0_20px_36px_rgba(24,24,20,0.14)]"
        aria-label="Rotate selector dial"
      >
        <div
          style={{
            transform: `rotate(${idx * 90}deg)`,
            transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[#18181b] shadow-inner"
        >
          <span className="absolute top-3 h-4 w-1.5 rounded-full bg-[#e2c290]" />
        </div>
      </button>

      <div className="flex gap-2">
        {MODES.map((m, i) => (
          <button
            key={m}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${idx === i ? 'bg-[#18181b] text-white' : 'bg-white text-[#4f4c45]'}`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
