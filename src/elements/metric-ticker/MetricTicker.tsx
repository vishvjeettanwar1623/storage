'use client';

import { useState } from 'react';

type Range = '7D' | '30D' | '1Y';

const BOARDS: Record<Range, { label: string; value: string; delta: string; up: boolean }[]> = {
  '7D': [
    { label: 'ACTIVE', value: '14280', delta: '+8.4%', up: true },
    { label: 'CONV %', value: '04.62', delta: '+0.9%', up: true },
    { label: 'ERRORS', value: '00.18', delta: '-0.04', up: true },
  ],
  '30D': [
    { label: 'ACTIVE', value: '52910', delta: '+21.2', up: true },
    { label: 'CONV %', value: '04.19', delta: '-0.3%', up: false },
    { label: 'ERRORS', value: '00.24', delta: '-0.11', up: true },
  ],
  '1Y': [
    { label: 'ACTIVE', value: '4120K', delta: '+148%', up: true },
    { label: 'CONV %', value: '05.08', delta: '+1.6%', up: true },
    { label: 'ERRORS', value: '00.14', delta: '-0.32', up: true },
  ],
};

export function MetricTicker() {
  const [range, setRange] = useState<Range>('7D');
  const rows = BOARDS[range];

  return (
    <div className="w-full max-w-[680px] rounded-2xl border-4 border-zinc-800 bg-[#0c0d10] p-6 text-zinc-100 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
      <div className="mb-5 flex items-center justify-between border-b border-zinc-800 pb-3">
        <span className="font-mono text-xs font-bold tracking-[0.22em] text-amber-400 uppercase">
          Flight Metrics Board
        </span>
        <div className="flex gap-1.5">
          {(['7D', '30D', '1Y'] as Range[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                range === r
                  ? 'border-amber-400 bg-amber-400 text-zinc-950'
                  : 'border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-3.5 last:border-b-0 last:pb-0">
            <span className="w-24 font-mono text-xs font-bold tracking-[0.18em] text-zinc-400">{row.label}</span>
            {/* Split-Flap Character Tiles */}
            <div className="flex gap-1.5">
              {row.value.split('').map((ch, i) => (
                <span
                  key={`${row.label}-${i}-${range}`}
                  className="relative flex h-12 w-10 items-center justify-center rounded-md border border-zinc-700 bg-gradient-to-b from-zinc-800 via-zinc-900 to-black font-mono text-2xl font-bold text-amber-300 shadow-inner"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px bg-black/90" />
                  {ch}
                </span>
              ))}
            </div>
            <span
              className={`w-20 rounded px-2 py-1 text-center font-mono text-xs font-bold ${
                row.up ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
              }`}
            >
              {row.up ? '▲' : '▼'} {row.delta}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
