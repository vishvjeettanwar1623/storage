import { useRef } from 'react';
import PageMinimap from './PageMinimap';

const SECTIONS = [
  {
    index: '01',
    title: 'Live DOM cloning',
    body: 'The minimap mirrors the target container at a reduced scale so headings, blocks, and spacing stay synchronized.',
  },
  {
    index: '02',
    title: 'Scrubbing and clicking',
    body: 'Drag the viewport frame to scrub through the document, click anywhere to jump, or scroll directly over the rail.',
  },
  {
    index: '03',
    title: 'Mutation observer sync',
    body: 'ResizeObserver and MutationObserver automatically rebuild the scaled preview whenever layout height changes.',
  },
  {
    index: '04',
    title: 'Inline or fixed mode',
    body: 'Attach it beside a scrollable panel with scrollRef and contentRef, or pin it to the left or right viewport edge.',
  },
  {
    index: '05',
    title: 'Reduced motion',
    body: 'When prefers-reduced-motion is enabled, jumps happen immediately without smooth-scroll interpolation.',
  },
];

export function PageMinimapDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex h-[420px] w-full gap-4 overflow-hidden rounded-xl border border-[#ededed]/[0.08] bg-[#0f0f10] p-4">
      <div ref={scrollRef} className="flex-1 overflow-y-auto pr-2">
        <div ref={contentRef} className="space-y-4 pb-6">
          <div className="rounded-lg border border-[#ededed]/[0.08] bg-[#19191b] p-6">
            <span className="font-mono text-[12px] text-[#52a9ff]">
              Scrollable frame
            </span>
            <h3 className="mt-2 text-[20px] font-medium text-[#ededed]">
              Scroll or drag the minimap on the right
            </h3>
            <p className="mt-2 text-[14px] leading-6 text-[#a1a1a6]">
              This container is mirrored live by{' '}
              <code className="rounded bg-[#0f0f10] px-1.5 py-0.5 font-mono text-[12px] text-[#ededed]">
                PageMinimap
              </code>
              .
            </p>
          </div>

          {SECTIONS.map((section) => (
            <article
              key={section.index}
              className="rounded-lg border border-[#ededed]/[0.08] bg-[#19191b] p-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[12px] text-[#85858b] tabular-nums">
                  {section.index}
                </span>
                <h4 className="text-[16px] font-medium text-[#ededed]">
                  {section.title}
                </h4>
              </div>
              <p className="mt-2 text-[14px] leading-6 text-[#a1a1a6]">
                {section.body}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="h-10 rounded-md bg-[#232325]" />
                <div className="h-10 rounded-md bg-[#232325]/60" />
                <div className="h-10 rounded-md bg-[#232325]" />
              </div>
            </article>
          ))}
        </div>
      </div>

      <PageMinimap
        scrollRef={scrollRef}
        contentRef={contentRef}
        width={116}
        className="text-[#ededed]"
      />
    </div>
  );
}
