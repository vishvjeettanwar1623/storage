import { useState } from 'react';
import Knit, { type KnitPattern } from './Knit';

const COLORWAYS = [
  { name: 'Moss', color: '#1f3328', accent: '#e7ece4' },
  { name: 'Clay', color: '#5c342a', accent: '#f5ebe0' },
  { name: 'Slate', color: '#28303b', accent: '#dfe7f0' },
  { name: 'Charcoal', color: '#232326', accent: '#d8d8dc' },
];

export function KnitDemo() {
  const [pattern, setPattern] = useState<KnitPattern>('diamonds');
  const [way, setWay] = useState(COLORWAYS[0]);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-lg">
      <Knit
        color={way.color}
        accentColor={way.accent}
        pattern={pattern}
        stitchSize={20}
        tilt={30}
        blur={0.55}
        sheen={0.5}
        fuzz={0.65}
        folds={0.55}
        bloom={0.25}
        speed={0.45}
        cursorFocus
      />

      <div className="pointer-events-none absolute right-0 bottom-3 left-0 flex flex-col items-center gap-2">
        <span className="rounded-md bg-black/60 px-2.5 py-1 font-mono text-[11px] text-[#ededed]">
          Move pointer to focus and press the weave
        </span>
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-lg border border-[#ededed]/[0.1] bg-[#141415]/90 p-1">
          {(['diamonds', 'stripes', 'snow', 'plain'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPattern(p)}
              className={`h-7 rounded-md px-2.5 text-[12px] capitalize transition-colors ${
                pattern === p
                  ? 'bg-[#232325] font-medium text-[#ededed]'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {p}
            </button>
          ))}
          <div className="mx-1 h-4 w-px bg-[#ededed]/[0.1]" />
          {COLORWAYS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setWay(c)}
              className={`h-7 rounded-md px-2.5 text-[12px] transition-colors ${
                way.name === c.name
                  ? 'bg-[#232325] font-medium text-[#ededed]'
                  : 'text-[#85858b] hover:text-[#ededed]'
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
