import FusumaLayers from './FusumaLayers';

export function FusumaLayersDemo() {
  return (
    <div className="relative h-full w-full overflow-y-auto bg-[#e4dccb]">
      <div className="pointer-events-none sticky top-3 z-20 flex justify-center">
        <span className="bg-black/75 px-3 py-1 font-mono text-[11px] text-[#e9e2d3]">
          Scroll down inside the frame to slide open the doors
        </span>
      </div>
      <FusumaLayers title="Layers">
        <p>
          Sliding fusuma panels part to reveal stacked ragged paper arches and a
          distant ink landscape.
        </p>
      </FusumaLayers>
    </div>
  );
}
