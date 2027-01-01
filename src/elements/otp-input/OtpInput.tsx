'use client';

import { useRef, useState } from 'react';
import type { ClipboardEvent, KeyboardEvent } from 'react';
import { Lock, Unlock } from 'lucide-react';

const LENGTH = 6;

export function OtpInput() {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(''));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const code = digits.join('');
  const unlocked = code.length === LENGTH && !digits.includes('');

  const update = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < LENGTH - 1) refs.current[idx + 1]?.focus();
  };

  const onKeyDown = (idx: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) refs.current[idx - 1]?.focus();
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, LENGTH).split('');
    if (!pasted.length) return;
    const next = Array(LENGTH).fill('');
    pasted.forEach((ch, i) => { next[i] = ch; });
    setDigits(next);
    refs.current[Math.min(pasted.length, LENGTH - 1)]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-6 rounded-3xl border-2 border-zinc-700 bg-gradient-to-b from-zinc-800 to-zinc-950 p-8 text-zinc-100 shadow-[0_28px_60px_rgba(0,0,0,0.65)]">
      <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] uppercase">
        {unlocked ? <Unlock className="h-4 w-4 text-emerald-400" /> : <Lock className="h-4 w-4 text-amber-400" />}
        <span className={unlocked ? 'text-emerald-400' : 'text-zinc-300'}>
          {unlocked ? 'Vault Unlocked' : 'Combination Tumblers'}
        </span>
      </div>

      {/* Mechanical Tumbler Drums */}
      <div className="flex gap-2 rounded-2xl border border-zinc-700 bg-black p-3 shadow-inner">
        {digits.map((d, i) => (
          <div key={i} className="relative">
            <span className="pointer-events-none absolute inset-x-0 top-0 h-3 rounded-t-lg bg-gradient-to-b from-white/15 to-transparent" />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-3 rounded-b-lg bg-gradient-to-t from-black to-transparent" />
            <input
              ref={(el) => { refs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              placeholder="0"
              aria-label={`Tumbler ${i + 1}`}
              onChange={(e) => update(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              onPaste={onPaste}
              className={`h-20 w-12 rounded-lg border bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950 text-center font-mono text-3xl font-bold outline-none transition-all placeholder:text-zinc-700 ${
                unlocked
                  ? 'border-emerald-400 text-emerald-300 shadow-[0_0_16px_rgba(52,211,153,0.3)]'
                  : 'border-zinc-700 text-amber-300 focus:border-amber-400'
              }`}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => { setDigits(Array(LENGTH).fill('')); refs.current[0]?.focus(); }}
        className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase hover:text-zinc-200"
      >
        Scramble dials
      </button>
    </div>
  );
}
