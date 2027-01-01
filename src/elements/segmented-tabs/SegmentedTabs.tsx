'use client';

import { useState } from 'react';

const TABS = [
  { id: 'SPEC', title: 'Blueprint Spec', body: 'Every element compiles standalone with crisp types and zero hidden runtime wrappers.', coord: 'SECT A-01' },
  { id: 'GRID', title: 'Spatial Rules', body: 'Balanced gutters, intentional alignment, and elastic height rules keep views stable.', coord: 'SECT B-04' },
  { id: 'PHYS', title: 'Kinetic Feel', body: 'Immediate pointer response, interruptible swaps, and calm reduced-motion fallbacks.', coord: 'SECT C-09' },
];

export function SegmentedTabs() {
  const [active, setActive] = useState(0);
  const current = TABS[active];

  return (
    <div className="w-full max-w-[540px] font-mono text-sky-100">
      {/* Chamfered blueprint tabs */}
      <div className="flex items-end gap-1" role="tablist">
        {TABS.map((t, i) => {
          const isOn = i === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isOn}
              onClick={() => setActive(i)}
              style={{ clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)' }}
              className={`px-5 py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                isOn ? 'bg-[#0b3a66] text-white' : 'bg-[#072644] text-sky-300/60 hover:text-sky-100'
              }`}
            >
              {t.id}
            </button>
          );
        })}
      </div>

      {/* Blueprint Grid Panel */}
      <div className="relative border border-sky-300/50 bg-[#0b3a66] p-6 bg-[linear-gradient(to_right,rgba(125,211,252,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(125,211,252,0.12)_1px,transparent_1px)] [background-size:20px_20px] shadow-2xl">
        {/* Corner crosshair ticks */}
        <span className="absolute top-2 right-3 text-[10px] text-sky-300/70">{current.coord}</span>
        <h3 className="text-lg font-bold tracking-wide text-white uppercase">{current.title}</h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-sky-100/85">{current.body}</p>
      </div>
    </div>
  );
}
