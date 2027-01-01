'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const BLADES = [
  { name: 'Cobalt', code: 'PMS 2728', hex: '#2563eb', text: '#ffffff', ratio: '5.2:1 AA' },
  { name: 'Emerald', code: 'PMS 3395', hex: '#10b981', text: '#052e16', ratio: '7.4:1 AAA' },
  { name: 'Coral', code: 'PMS 178', hex: '#f43f5e', text: '#ffffff', ratio: '4.5:1 AA' },
  { name: 'Marigold', code: 'PMS 123', hex: '#fbbf24', text: '#18181b', ratio: '11.8:1 AAA' },
  { name: 'Plum', code: 'PMS 2685', hex: '#7c3aed', text: '#ffffff', ratio: '5.7:1 AA' },
];

export function ColorSwatchPicker() {
  const [idx, setIdx] = useState(2);
  const [copied, setCopied] = useState(false);
  const active = BLADES[idx];

  const copy = async () => {
    await navigator.clipboard?.writeText(active.hex);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Pivoting Pantone Fan */}
      <div className="relative flex h-[270px] w-[340px] items-end justify-center">
        {BLADES.map((blade, i) => {
          const deg = (i - 2) * 16;
          const isSelected = i === idx;
          return (
            <button
              key={blade.hex}
              type="button"
              onClick={() => setIdx(i)}
              style={{
                transform: `rotate(${deg}deg) translateY(${isSelected ? -24 : 0}px)`,
                transformOrigin: '50% 92%',
                zIndex: isSelected ? 20 : i + 1,
              }}
              className="absolute bottom-2 flex h-[230px] w-[108px] flex-col justify-between overflow-hidden rounded-xl border border-black/15 bg-white shadow-[0_14px_28px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-4"
            >
              <div className="h-[155px] w-full" style={{ backgroundColor: blade.hex }} />
              <div className="px-2 pb-5 text-left">
                <div className="text-[11px] font-black text-zinc-900">{blade.name}</div>
                <div className="font-mono text-[9px] text-zinc-500">{blade.code}</div>
              </div>
            </button>
          );
        })}
        {/* Brass rivet pin */}
        <span className="pointer-events-none absolute bottom-5 z-30 h-5 w-5 rounded-full border-2 border-amber-700 bg-gradient-to-br from-amber-200 to-amber-500 shadow-md" />
      </div>

      {/* Selected spec strip */}
      <div className="flex items-center gap-4 rounded-full border border-zinc-200 bg-white px-4 py-2 text-zinc-900 shadow-sm">
        <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: active.hex }} />
        <span className="font-mono text-xs font-bold uppercase">{active.hex}</span>
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-semibold">{active.ratio}</span>
        <button type="button" onClick={copy} className="flex items-center gap-1 font-mono text-xs font-bold text-indigo-600">
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
