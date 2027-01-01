'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';

const HOLD_MS = 1200;

export function HoldToConfirm({ label = 'Hold to delete' }: { label?: string }) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);

  const stop = () => {
    setHolding(false);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!confirmed) setProgress(0);
  };

  const start = () => {
    if (confirmed) return;
    setHolding(true);
    startRef.current = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - startRef.current) / HOLD_MS);
      setProgress(p);
      if (p >= 1) {
        setConfirmed(true);
        setHolding(false);
        rafRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        className={`relative overflow-hidden rounded-full border px-8 py-3.5 text-sm font-medium shadow-sm transition-transform duration-150 select-none ${
          confirmed
            ? 'border-emerald-700 bg-emerald-600 text-white'
            : 'border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400'
        } ${holding ? 'scale-[0.97]' : ''}`}
      >
        {/* Solid vermilion progress wipe */}
        {!confirmed && (
          <span
            className="absolute inset-y-0 left-0 bg-red-600"
            style={{ width: `${progress * 100}%` }}
          />
        )}
        <span
          className={`relative z-10 flex items-center gap-2 transition-colors ${
            confirmed || progress > 0.45 ? 'text-white' : 'text-neutral-900'
          }`}
        >
          {confirmed ? <Check className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
          <span>{confirmed ? 'Deleted' : label}</span>
        </span>
      </button>

      {confirmed ? (
        <button
          type="button"
          onClick={() => { setConfirmed(false); setProgress(0); }}
          className="text-xs font-medium text-neutral-500 underline underline-offset-4 hover:text-neutral-900"
        >
          Reset
        </button>
      ) : (
        <span className="text-xs text-neutral-500">Press and hold to confirm</span>
      )}
    </div>
  );
}
