'use client';
import { useEffect, useState } from 'react';

type Mode = 'idle' | 'music' | 'timer' | 'call';

export function MorphingPill({ className = '' }: { className?: string }) {
  const [mode, setMode] = useState<Mode>('music');
  const [secs, setSecs] = useState(14 * 60 + 28);

  useEffect(() => {
    if (mode !== 'timer') return undefined;
    const id = window.setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 15 * 60)), 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  const boxClass: Record<Mode, string> = {
    idle: 'h-10 w-32 px-4',
    music: 'h-16 w-72 px-4',
    timer: 'h-14 w-60 px-4',
    call: 'h-16 w-72 px-4',
  };

  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');

  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-8 bg-gradient-to-br from-stone-100 to-zinc-200 p-6 ${className}`}>
      <style>{`
        @keyframes mp-eq { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
        @keyframes mp-spin { to { transform: rotate(360deg); } }
        @keyframes mp-fade { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
      `}</style>
      <div
        className={`flex items-center justify-between overflow-hidden rounded-full bg-black text-white shadow-[0_20px_50px_rgba(0,0,0,0.35)] ring-1 ring-white/10 transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${boxClass[mode]}`}
      >
        {mode === 'idle' && (
          <div key="idle" style={{ animation: 'mp-fade 280ms ease-out' }} className="flex w-full items-center justify-center gap-2 text-xs font-medium text-zinc-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Ready
          </div>
        )}
        {mode === 'music' && (
          <div key="music" style={{ animation: 'mp-fade 280ms ease-out' }} className="flex w-full items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                style={{ animation: 'mp-spin 5s linear infinite' }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-indigo-500 shadow-lg"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-black" />
              </div>
              <div>
                <p className="text-xs font-semibold leading-none">Midnight Tape</p>
                <p className="mt-1 text-[10px] text-zinc-400">Lo-fi Studio</p>
              </div>
            </div>
            <div className="flex h-5 items-end gap-0.5">
              {[0, 120, 240, 80, 180].map((d, i) => (
                <span
                  key={i}
                  style={{ animation: `mp-eq 680ms ease-in-out ${d}ms infinite`, transformOrigin: 'bottom' }}
                  className="h-full w-1 rounded-full bg-fuchsia-400"
                />
              ))}
            </div>
          </div>
        )}
        {mode === 'timer' && (
          <div key="timer" style={{ animation: 'mp-fade 280ms ease-out' }} className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
              <span className="text-xs font-medium text-amber-300">Focus</span>
            </div>
            <span className="font-mono text-lg font-semibold tabular-nums">{mm}:{ss}</span>
          </div>
        )}
        {mode === 'call' && (
          <div key="call" style={{ animation: 'mp-fade 280ms ease-out' }} className="flex w-full items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/25" />
                ML
              </span>
              <div>
                <p className="text-xs font-semibold">Maya Lin</p>
                <p className="text-[10px] text-emerald-400">Connected · 02:14</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMode('idle')}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-xs font-bold transition hover:scale-110"
              aria-label="End call"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {(['idle', 'music', 'timer', 'call'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${mode === m ? 'scale-105 bg-black text-white shadow-md' : 'bg-white text-stone-700 shadow-sm hover:bg-stone-50'}`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
