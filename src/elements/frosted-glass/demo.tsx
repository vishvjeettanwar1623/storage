import FrostedGlass from './FrostedGlass';

export function FrostedGlassDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <FrostedGlass
        title="Condensation"
        text="Swipe across the frosted glass to clear the fog and watch refracting droplets slide down."
      />
      <div className="pointer-events-none absolute right-0 bottom-4 left-0 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e9e2d3]">
          Move your pointer across the glass to wipe the fog
        </span>
      </div>
    </div>
  );
}
