'use client';
import { useState } from 'react';

const NODES = [
  'v1.0 Core', 'v1.2 Shaders', 'v1.5 Tokens', 'v2.0 3D Kit', 'v2.4 Telemetry', 'v3.0 Studio',
];

export function HelixTimeline({ className = '' }: { className?: string }) {
  const [rot, setRot] = useState(0);
  const [active, setActive] = useState(3);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#131417] p-6 text-white ${className}`}>
      <div className="relative h-56 w-72 [perspective:900px]">
        {NODES.map((label, i) => {
          const angle = i * 60 + rot;
          const rad = (angle * Math.PI) / 180;
          const x = Math.sin(rad) * 100;
          const z = Math.cos(rad) * 90;
          const y = i * 32 - 80;
          const isHot = active === i;
          return (
            <button
              key={label}
              type="button"
              onClick={() => { setActive(i); setRot(-i * 60); }}
              style={{
                transform: `translate3d(${x}px, ${y}px, ${z}px) translate(-50%, -50%)`,
                opacity: z < -25 ? 0.35 : 1,
                zIndex: Math.round(z + 100),
                transition: 'transform 560ms cubic-bezier(0.16,1,0.3,1), opacity 300ms ease',
              }}
              className={`absolute top-1/2 left-1/2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium ${
                isHot ? 'border-white bg-white text-[#131417] shadow-lg' : 'border-white/20 bg-[#1f2128] text-white/85'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <span className="text-xs text-white/60">Selected milestone: <strong className="text-white">{NODES[active]}</strong></span>
    </div>
  );
}
