'use client';

import { useState } from 'react';
import { Lock } from 'lucide-react';

export function ConsentBar() {
  const [switches, setSwitches] = useState({ core: true, metrics: true, personalization: false });
  const [locked, setLocked] = useState(false);

  const toggle = (key: 'metrics' | 'personalization') => {
    setLocked(false);
    setSwitches((s) => ({ ...s, [key]: !s[key] }));
  };

  return (
    <div className="w-full max-w-[460px] rounded-2xl border-2 border-zinc-600 bg-gradient-to-b from-zinc-800 to-zinc-900 p-6 text-zinc-100 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
      {/* Hardware header strip */}
      <div className="flex items-center justify-between border-b border-zinc-700 pb-3">
        <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-zinc-300 uppercase">
          Privacy Switchboard
        </span>
        <span className={`font-mono text-[10px] font-bold uppercase ${locked ? 'text-emerald-400' : 'text-amber-400'}`}>
          {locked ? '● LOCKED' : '○ UNSAVED'}
        </span>
      </div>

      {/* Physical Toggle Switches */}
      <div className="mt-5 grid grid-cols-3 gap-4">
        {([
          { key: 'core', label: 'CORE', always: true },
          { key: 'metrics', label: 'STATS', always: false },
          { key: 'personalization', label: 'CUSTOM', always: false },
        ] as const).map((item) => {
          const on = switches[item.key];
          return (
            <button
              key={item.key}
              type="button"
              disabled={item.always}
              onClick={() => !item.always && toggle(item.key)}
              className="flex flex-col items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-950/70 px-3 py-4 disabled:opacity-80"
            >
              {/* LED lamp */}
              <span
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  on ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-rose-500/70'
                }`}
              />
              {/* Rocker slot */}
              <div className="relative h-12 w-7 rounded-md border border-zinc-600 bg-zinc-900 p-0.5 shadow-inner">
                <div
                  className={`h-5 w-full rounded bg-gradient-to-b from-zinc-200 to-zinc-400 shadow-md transition-transform duration-200 ${
                    on ? 'translate-y-0' : 'translate-y-5'
                  }`}
                />
              </div>
              <span className="font-mono text-[10px] font-bold tracking-wider text-zinc-400">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span className="font-mono text-[10px] text-zinc-500">UNIT 04-PRV</span>
        <button
          type="button"
          onClick={() => setLocked(true)}
          className="flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-4 py-2 font-mono text-xs font-bold text-emerald-300 uppercase transition-colors hover:bg-emerald-500 hover:text-zinc-950"
        >
          <Lock className="h-3.5 w-3.5" />
          {locked ? 'Saved' : 'Lock Prefs'}
        </button>
      </div>
    </div>
  );
}
