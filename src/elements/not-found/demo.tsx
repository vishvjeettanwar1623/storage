import { useState } from 'react';
import NotFound from './NotFound';

const ACCENTS = [
  { name: 'Sky', hex: '#52a9ff' },
  { name: 'Sage', hex: '#4cc38a' },
  { name: 'Copper', hex: '#e07a5f' },
  { name: 'Chalk', hex: '#d4d4d8' },
];

export function NotFoundDemo() {
  const [accent, setAccent] = useState(ACCENTS[0]);

  return (
    <div className="relative h-[440px] w-full overflow-hidden rounded-xl border border-[#ededed]/[0.08] bg-[#0f0f10]">
      <NotFound
        code="404"
        title="Page not found"
        message="Move through the particle field or return to the index."
        homeHref="#/"
        homeLabel="Return home"
        accent={accent.hex}
        theme="dark"
        density={0.95}
        intro
        className="h-full w-full"
      />

      <div className="pointer-events-auto absolute top-4 right-4 flex items-center gap-1 rounded-lg border border-[#ededed]/[0.08] bg-[#19191b]/95 p-1">
        {ACCENTS.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setAccent(item)}
            className={`h-7 rounded-md px-2.5 text-[12px] transition-colors ${
              accent.name === item.name
                ? 'bg-[#232325] font-medium text-[#ededed]'
                : 'text-[#85858b] hover:text-[#ededed]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
