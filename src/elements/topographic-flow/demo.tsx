import TopographicFlow from './TopographicFlow';

export function TopographicFlowDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <TopographicFlow />
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <span className="bg-black/80 px-3 py-1 font-mono text-[11px] text-[#f8f8f6]">
          Move pointer to raise live elevation contours
        </span>
      </div>
    </div>
  );
}
