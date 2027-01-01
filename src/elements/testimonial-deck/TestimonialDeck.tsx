'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const PRINTS = [
  { quote: 'Shaved two days off launch polish in a single afternoon.', author: 'Maya Lin', tag: 'ROLL 01 / EXP 12', tint: 'from-rose-400 via-orange-300 to-amber-200' },
  { quote: 'Clean TypeScript I can actually read, fork, and ship.', author: 'Devon Brooks', tag: 'ROLL 02 / EXP 08', tint: 'from-sky-400 via-cyan-300 to-emerald-200' },
  { quote: 'Feels physical and tactile instead of generic motion curves.', author: 'Sora Takahashi', tag: 'ROLL 03 / EXP 24', tint: 'from-violet-400 via-fuchsia-300 to-pink-200' },
];

export function TestimonialDeck() {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % PRINTS.length);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative h-[300px] w-[280px]">
        {PRINTS.map((p, i) => {
          const offset = (i - idx + PRINTS.length) % PRINTS.length;
          const rot = offset === 0 ? -3 : offset === 1 ? 6 : -9;
          const tx = offset * 14;
          const ty = offset * 8;
          return (
            <button
              key={p.author}
              type="button"
              onClick={next}
              style={{
                zIndex: PRINTS.length - offset,
                transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg)`,
              }}
              className="absolute inset-0 flex flex-col bg-white p-3.5 pb-6 text-left shadow-[0_18px_40px_rgba(0,0,0,0.28)] transition-all duration-300 hover:scale-[1.03]"
            >
              {/* Masking tape piece */}
              <span className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 bg-amber-100/80 shadow-sm" />
              {/* Polaroid photo window */}
              <div className={`flex h-44 w-full items-center justify-center bg-gradient-to-br ${p.tint} p-5`}>
                <p className="font-serif text-lg leading-snug font-semibold text-zinc-900 italic">
                  &ldquo;{p.quote}&rdquo;
                </p>
              </div>
              {/* Bottom handwritten caption area */}
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="font-serif text-sm font-bold text-zinc-800">— {p.author}</span>
                <span className="font-mono text-[9px] text-zinc-400">{p.tag}</span>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={next}
        className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-mono text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
      >
        <span>Toss next print</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
