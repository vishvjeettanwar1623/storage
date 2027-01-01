'use client';

import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function MagneticButton({ label = 'Explore Release' }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setOffset({ x: dx * 0.24, y: dy * 0.3 });
    setSpot({
      x: ((e.clientX - r.left) / Math.max(r.width, 1)) * 100,
      y: ((e.clientY - r.top) / Math.max(r.height, 1)) * 100,
    });
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => { setHovered(false); setOffset({ x: 0, y: 0 }); }}
      className="relative flex h-56 w-80 items-center justify-center"
    >
      {/* Subtle magnetic field halo */}
      <div
        className="pointer-events-none absolute h-40 w-64 rounded-full blur-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 0.55 : 0.2,
          background: 'radial-gradient(circle, rgba(167,139,250,0.45) 0%, rgba(56,189,248,0.28) 50%, transparent 72%)',
        }}
      />

      <button
        type="button"
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
        className="group relative overflow-hidden rounded-full p-[1.5px] shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-transform duration-200 ease-out"
      >
        {/* Specular liquid-chrome border rim */}
        <span
          className="absolute inset-0 rounded-full opacity-90 transition-opacity duration-300"
          style={{
            background: hovered
              ? `radial-gradient(120px circle at ${spot.x}% ${spot.y}%, #ffffff 0%, #818cf8 35%, #38bdf8 65%, rgba(255,255,255,0.12) 100%)`
              : 'linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.08) 45%, rgba(167,139,250,0.45))',
          }}
        />

        {/* Inner obsidian glass surface */}
        <span className="relative flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-b from-zinc-800/95 via-zinc-900 to-black px-8 py-4 text-sm font-semibold tracking-tight text-white">
          {/* Moving cursor sheen */}
          <span
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(120px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.2), transparent 68%)`,
            }}
          />
          <span
            style={{ transform: `translate3d(${offset.x * 0.3}px, ${offset.y * 0.3}px, 0)` }}
            className="relative z-10 flex items-center gap-2.5 transition-transform duration-200 ease-out"
          >
            <span>{label}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors group-hover:bg-white group-hover:text-black">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
