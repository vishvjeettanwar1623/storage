'use client';

import { useState } from 'react';

export function RangeSlider() {
  const [low, setLow] = useState(20);
  const [high, setHigh] = useState(78);

  return (
    <div className="flex w-full max-w-[500px] flex-col gap-5 rounded-2xl border-2 border-zinc-700 bg-gradient-to-b from-zinc-800 to-zinc-900 p-6 text-zinc-100 shadow-2xl">
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="tracking-widest text-zinc-400 uppercase">Bandpass Gain</span>
        <span className="rounded bg-black px-2.5 py-1 text-emerald-400 tabular-nums">
          {low} Hz — {high} Hz
        </span>
      </div>

      {/* Engraved ruler scale */}
      <div className="flex justify-between px-1" aria-hidden="true">
        {Array.from({ length: 21 }, (_, i) => (
          <span key={i} className={`w-px bg-zinc-500 ${i % 5 === 0 ? 'h-3.5 bg-zinc-300' : 'h-2 opacity-50'}`} />
        ))}
      </div>

      {/* Grooved Console Fader Track */}
      <div className="relative h-8 pt-2.5">
        <div className="h-3 w-full rounded bg-black shadow-inner ring-1 ring-zinc-700" />
        <div
          className="absolute top-2.5 h-3 rounded bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 opacity-85"
          style={{ left: `${low}%`, right: `${100 - high}%` }}
        />
        <input
          type="range"
          min={0}
          max={100}
          value={low}
          aria-label="Low frequency"
          onChange={(e) => setLow(Math.min(Number(e.target.value), high - 6))}
          className="pointer-events-none absolute top-0 left-0 h-8 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-zinc-500 [&::-webkit-slider-thumb]:bg-gradient-to-b [&::-webkit-slider-thumb]:from-zinc-200 [&::-webkit-slider-thumb]:via-zinc-400 [&::-webkit-slider-thumb]:to-zinc-700 [&::-webkit-slider-thumb]:shadow-lg"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={high}
          aria-label="High frequency"
          onChange={(e) => setHigh(Math.max(Number(e.target.value), low + 6))}
          className="pointer-events-none absolute top-0 left-0 h-8 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-zinc-500 [&::-webkit-slider-thumb]:bg-gradient-to-b [&::-webkit-slider-thumb]:from-zinc-200 [&::-webkit-slider-thumb]:via-zinc-400 [&::-webkit-slider-thumb]:to-zinc-700 [&::-webkit-slider-thumb]:shadow-lg"
        />
      </div>

      <div className="flex justify-between font-mono text-[9px] text-zinc-500 uppercase">
        <span>-∞ dB</span>
        <span>0 dB</span>
        <span>+12 dB</span>
      </div>
    </div>
  );
}
