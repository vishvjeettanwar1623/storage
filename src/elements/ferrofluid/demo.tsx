import Ferrofluid from './Ferrofluid';

export function FerrofluidDemo() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Ferrofluid>
        <div className="pointer-events-none absolute right-0 bottom-4 left-0 flex justify-center">
          <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e9e2d3]">
            Move pointer to pull spikes — click to split droplets
          </span>
        </div>
      </Ferrofluid>
    </div>
  );
}
