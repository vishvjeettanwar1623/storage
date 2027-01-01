'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

type Tone = 'info' | 'success' | 'warning' | 'error';
interface Sticker { id: number; tone: Tone; text: string; tilt: number; }

const LOOK: Record<Tone, string> = {
  info: 'bg-sky-300 text-sky-950 border-sky-950',
  success: 'bg-lime-300 text-lime-950 border-lime-950',
  warning: 'bg-amber-300 text-amber-950 border-amber-950',
  error: 'bg-rose-400 text-white border-rose-950',
};

export function ToastStack() {
  const [items, setItems] = useState<Sticker[]>([
    { id: 1, tone: 'success', text: 'Copied to clipboard!', tilt: -2 },
  ]);

  const slap = (tone: Tone, text: string) => {
    const id = Date.now() + Math.random();
    const tilt = (Math.random() - 0.5) * 6;
    setItems((prev) => [{ id, tone, text, tilt }, ...prev].slice(0, 4));
    window.setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== id)), 4500);
  };

  return (
    <div className="flex w-full max-w-[500px] flex-col items-center gap-6">
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => slap('info', 'Heads up: draft saved')} className="rounded-full border-2 border-sky-950 bg-sky-300 px-3.5 py-1 text-xs font-black text-sky-950">INFO</button>
        <button type="button" onClick={() => slap('success', 'Boom! Deployed live')} className="rounded-full border-2 border-lime-950 bg-lime-300 px-3.5 py-1 text-xs font-black text-lime-950">OK</button>
        <button type="button" onClick={() => slap('warning', 'Whoa: 85% quota used')} className="rounded-full border-2 border-amber-950 bg-amber-300 px-3.5 py-1 text-xs font-black text-amber-950">WARN</button>
        <button type="button" onClick={() => slap('error', 'Oops: request failed')} className="rounded-full border-2 border-rose-950 bg-rose-400 px-3.5 py-1 text-xs font-black text-white">ERR</button>
      </div>

      <div className="flex min-h-[190px] w-full flex-col items-center gap-3">
        {items.map((it) => (
          <div
            key={it.id}
            style={{ transform: `rotate(${it.tilt}deg)` }}
            className={`${LOOK[it.tone]} flex w-full max-w-[340px] items-center justify-between rounded-2xl border-2 px-4 py-3 shadow-[4px_4px_0_rgba(0,0,0,0.85)] transition-transform hover:rotate-0`}
          >
            <span className="text-sm font-black">{it.text}</span>
            <button
              type="button"
              aria-label="Peel sticker"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== it.id))}
              className="rounded-full bg-black/15 p-1 hover:bg-black/30"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
