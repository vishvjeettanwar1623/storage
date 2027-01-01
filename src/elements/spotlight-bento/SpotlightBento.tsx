'use client';
import { useState } from 'react';

const CARDS = [
  { title: 'Instant Preview', desc: 'Hot-reloaded sandboxes with live interactive controls.', span: 'sm:col-span-2', stat: '12ms' },
  { title: 'Strict Types', desc: 'Clean TypeScript interfaces exported directly.', span: '', stat: '100%' },
  { title: 'Edge Ready', desc: 'Tiny code-split chunks per route automatically.', span: '', stat: '4kb' },
  { title: 'Accessible', desc: 'Keyboard paths, contrast checks, and reduced motion built in.', span: 'sm:col-span-2', stat: 'AAA' },
];

export function SpotlightBento({ className = '' }: { className?: string }) {
  const [pos, setPos] = useState({ x: 240, y: 120, active: false });

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060609] p-6 ${className}`}
    >
      <style>{`
        @keyframes sb-pulse { 0%, 100% { opacity: 0.45; transform: scale(1); } 50% { opacity: 1; transform: scale(1.25); } }
      `}</style>
      <div
        className="pointer-events-none absolute h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/25 blur-3xl transition-opacity duration-500"
        style={{ left: pos.x, top: pos.y, opacity: pos.active ? 1 : 0.3 }}
      />
      <div className="relative grid w-full max-w-2xl gap-3.5 sm:grid-cols-3">
        {CARDS.map((card) => (
          <div
            key={card.title}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-[0_12px_40px_rgba(99,102,241,0.18)] ${card.span}`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-indigo-400"
                  style={{ animation: 'sb-pulse 2.2s ease-in-out infinite' }}
                />
                <h3 className="text-sm font-semibold text-white">{card.title}</h3>
              </div>
              <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-300 transition group-hover:bg-indigo-500/30">
                {card.stat}
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 transition group-hover:text-zinc-200">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
