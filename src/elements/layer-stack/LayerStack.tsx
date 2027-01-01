'use client';
import { useState } from 'react';

const LAYERS = [
  { name: 'UI Surface', detail: 'React + Tailwind components', color: '#ffffff' },
  { name: 'State Store', detail: 'Client cache & optimistic updates', color: '#f3f1ea' },
  { name: 'Edge Router', detail: 'Headers, CSP & SPA rewrites', color: '#e6e3da' },
  { name: 'Data Layer', detail: 'Postgres RPCs & RLS policies', color: '#d7d3c8' },
];

export function LayerStack({ className = '' }: { className?: string }) {
  const [spread, setSpread] = useState(44);
  const [active, setActive] = useState(0);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f6f5f2] p-6 text-[#181816] sm:flex-row sm:gap-10 ${className}`}>
      <div className="relative h-60 w-64 [perspective:900px]">
        <div
          style={{ transform: 'rotateX(56deg) rotateZ(-36deg)', transformStyle: 'preserve-3d' }}
          className="relative mx-auto mt-14 h-36 w-48"
        >
          {LAYERS.map((layer, i) => {
            const z = (LAYERS.length - 1 - i) * spread;
            const isSel = active === i;
            return (
              <button
                key={layer.name}
                type="button"
                onClick={() => setActive(i)}
                style={{
                  transform: `translateZ(${z}px)`,
                  backgroundColor: isSel ? '#181816' : layer.color,
                  color: isSel ? '#ffffff' : '#181816',
                  transition: 'transform 380ms cubic-bezier(0.16,1,0.3,1), background-color 200ms ease',
                }}
                className="absolute inset-0 flex items-center justify-center rounded-xl border border-black/15 text-xs font-semibold shadow-md"
              >
                {layer.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full max-w-[220px] space-y-4">
        <div>
          <p className="text-sm font-semibold">{LAYERS[active].name}</p>
          <p className="mt-1 text-xs text-[#66635a]">{LAYERS[active].detail}</p>
        </div>
        <label className="block text-xs text-[#524f47]">
          <span className="flex justify-between">
            <span>Explode spacing</span>
            <span className="font-mono tabular-nums">{spread}px</span>
          </span>
          <input
            type="range"
            min={14}
            max={58}
            value={spread}
            onChange={(e) => setSpread(Number(e.target.value))}
            className="mt-2 w-full accent-[#181816]"
          />
        </label>
      </div>
    </div>
  );
}
