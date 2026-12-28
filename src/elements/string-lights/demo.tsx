import { useState } from 'react';
import StringLights from './StringLights';

const PALETTES = {
  tungsten: ['#f6b26b', '#ffd29d'],
  harbor: ['#52a9ff', '#7ce0c3', '#e6edf5'],
  copper: ['#e07a5f', '#f2cc8f', '#81b29a'],
};

export function StringLightsDemo() {
  const [shape, setShape] = useState<'c9' | 'globe'>('globe');
  const [palette, setPalette] = useState<keyof typeof PALETTES>('tungsten');

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-lg">
      <StringLights
        shape={shape}
        colors={PALETTES[palette]}
        count={10}
        bulbSize={26}
        sag={0.44}
        depth={0.4}
        glow={0.78}
        wireColor="#2a2a2e"
        twinkle
        intro
      />

      <div className="pointer-events-none absolute right-0 bottom-3 left-0 flex flex-col items-center gap-2">
        <span className="font-mono text-[11px] text-[#85858b]">
          Drag any bulb to swing the cable
        </span>
        <div className="pointer-events-auto flex items-center gap-1 rounded-lg border border-[#ededed]/[0.08] bg-[#19191b]/95 p-1">
          {(['globe', 'c9'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setShape(s)}
              className={`h-7 rounded-md px-2.5 text-[12px] font-medium uppercase transition-colors ${
                shape === s
                  ? 'bg-[#232325] text-[#ededed]'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {s}
            </button>
          ))}
          <div className="mx-1 h-4 w-px bg-[#ededed]/[0.08]" />
          {(Object.keys(PALETTES) as Array<keyof typeof PALETTES>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPalette(key)}
              className={`h-7 rounded-md px-2.5 text-[12px] capitalize transition-colors ${
                palette === key
                  ? 'bg-[#232325] font-medium text-[#ededed]'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
