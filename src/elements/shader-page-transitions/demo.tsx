import { useRef, useState } from 'react';
import ShaderTransition, {
  type ShaderTransitionHandle,
  type TransitionEffect,
} from './ShaderTransition';

const PAGES = [
  {
    index: '01',
    title: 'Plate one — Surface',
    body: 'Choose any wipe mode below to run a WebGL2 transition starting from the button you clicked.',
    bg: 'bg-[#19191b]',
    accent: 'text-[#52a9ff]',
  },
  {
    index: '02',
    title: 'Plate two — Motion',
    body: 'Each transition supports liquid, melt, pixels, ink, and slices with custom colors and duration.',
    bg: 'bg-[#141c19]',
    accent: 'text-[#4cc38a]',
  },
];

const EFFECTS: TransitionEffect[] = ['liquid', 'melt', 'pixels', 'ink', 'slices'];

export function ShaderTransitionDemo() {
  const ref = useRef<ShaderTransitionHandle>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [activeEffect, setActiveEffect] = useState<TransitionEffect>('ink');

  const page = PAGES[pageIndex];

  const trigger = (effect: TransitionEffect, event: React.MouseEvent<HTMLButtonElement>) => {
    setActiveEffect(effect);
    const origin = { clientX: event.clientX, clientY: event.clientY };
    ref.current?.run(
      () => {
        setPageIndex((i) => (i + 1) % PAGES.length);
      },
      { effect, origin, direction: pageIndex === 0 ? 'forward' : 'back' }
    );
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <ShaderTransition
        ref={ref}
        effect={activeEffect}
        colors={['#2b3a4a', '#0f0f10']}
        duration={1.5}
        className="h-[360px] w-full rounded-xl border border-[#ededed]/[0.08]"
      >
        <div
          className={`flex h-full w-full flex-col items-center justify-center ${page.bg} px-8 text-center`}
        >
          <span className={`font-mono text-[12px] tabular-nums ${page.accent}`}>
            {page.index}
          </span>
          <h3 className="mt-3 max-w-md text-[24px] font-medium tracking-[-0.02em] text-[#ededed]">
            {page.title}
          </h3>
          <p className="mt-2 max-w-md text-[14px] leading-6 text-[#a1a1a6]">{page.body}</p>
        </div>
      </ShaderTransition>

      <div className="flex flex-wrap items-center justify-center gap-1 rounded-lg border border-[#ededed]/[0.08] bg-[#19191b] p-1 self-center">
        {EFFECTS.map((effect) => (
          <button
            key={effect}
            type="button"
            onClick={(e) => trigger(effect, e)}
            className={`h-8 rounded-md px-3 text-[12px] capitalize transition-colors ${
              activeEffect === effect
                ? 'bg-[#232325] font-medium text-[#ededed]'
                : 'text-[#85858b] hover:text-[#ededed]'
            }`}
          >
            {effect}
          </button>
        ))}
      </div>
    </div>
  );
}
