'use client';

import { useState } from 'react';
import type { PointerEvent } from 'react';

const ITEMS = [
  { title: 'SURFACE', secret: 'MESH: 16×16', copy: 'Move the lens across to inspect the hidden wireframe.' },
  { title: 'OPTICS', secret: 'IOR: 1.48', copy: 'Reveals internal grid markers only inside the X-ray beam.' },
  { title: 'KINETICS', secret: 'DAMP: 0.84', copy: 'Zero Canvas overhead—pure clipped CSS radial mask.' },
];

export function SpotlightCard() {
  return (
    <div className="grid w-full max-w-[820px] grid-cols-1 gap-4 md:grid-cols-3">
      {ITEMS.map((item) => (
        <XRayCard key={item.title} {...item} />
      ))}
    </div>
  );
}

function XRayCard({ title, secret, copy }: { title: string; secret: string; copy: string }) {
  const [pos, setPos] = useState({ x: 50, y: 50, on: false });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / Math.max(r.width, 1)) * 100,
      y: ((e.clientY - r.top) / Math.max(r.height, 1)) * 100,
      on: true,
    });
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setPos((p) => ({ ...p, on: false }))}
      className="relative h-52 cursor-crosshair overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-6 select-none"
    >
      {/* Normal surface layer */}
      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="font-mono text-xs font-bold tracking-[0.2em] text-zinc-400">{title}</span>
        <p className="text-xs leading-relaxed text-zinc-500">{copy}</p>
      </div>

      {/* X-Ray revealed wireframe layer */}
      <div
        className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-[#06283d] p-6 bg-[linear-gradient(to_right,rgba(56,189,248,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.28)_1px,transparent_1px)] [background-size:16px_16px] transition-opacity duration-150"
        style={{
          opacity: pos.on ? 1 : 0,
          clipPath: `circle(68px at ${pos.x}% ${pos.y}%)`,
        }}
      >
        <span className="font-mono text-xs font-bold text-cyan-300">{secret}</span>
        <span className="font-mono text-[10px] text-cyan-200">
          X:{Math.round(pos.x)} Y:{Math.round(pos.y)}
        </span>
      </div>
    </div>
  );
}
