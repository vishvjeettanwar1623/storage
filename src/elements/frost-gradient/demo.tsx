import { useState } from 'react';
import FrostGradient, { type FrostShape } from './FrostGradient';

const COLORS = [
  { name: 'Steel', hex: '#3b82f6' },
  { name: 'Pine', hex: '#2f855a' },
  { name: 'Ember', hex: '#d97742' },
  { name: 'Slate', hex: '#64748b' },
];

export function FrostGradientDemo() {
  const [shape, setShape] = useState<FrostShape>('band');
  const [color, setColor] = useState(COLORS[0]);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-lg">
      <FrostGradient
        color={color.hex}
        lightColor="#f4f4f5"
        shape={shape}
        angle={18}
        spread={0.52}
        depth={1.05}
        drift={0.5}
        sparkles={0.6}
        sparkleSize={0.95}
        twinkle={0.85}
        grain={0.45}
        mouseInfluence={0.65}
      />

      <div className="pointer-events-none absolute right-0 bottom-3 left-0 flex flex-col items-center gap-2">
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-lg border border-white/15 bg-black/55 p-1">
          {(['band', 'linear', 'radial'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setShape(s)}
              className={`h-7 rounded-md px-2.5 text-[12px] capitalize transition-colors ${
                shape === s
                  ? 'bg-white/20 font-medium text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
          <div className="mx-1 h-4 w-px bg-white/15" />
          {COLORS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColor(c)}
              className={`h-7 rounded-md px-2.5 text-[12px] transition-colors ${
                color.name === c.name
                  ? 'bg-white/20 font-medium text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
