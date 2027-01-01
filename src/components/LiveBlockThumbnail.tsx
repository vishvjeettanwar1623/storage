import { useEffect, useRef, useState, type ComponentType } from 'react';
import { loadElement } from '../registry';

interface LiveBlockThumbnailProps {
  id: string;
  stageWidth?: number;
  stageHeight?: number;
}

export function LiveBlockThumbnail({
  id,
  stageWidth = 900,
  stageHeight = 520,
}: LiveBlockThumbnailProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [Demo, setDemo] = useState<ComponentType | null>(null);
  const [inView, setInView] = useState(false);
  const [scale, setScale] = useState(0.36);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;

    // Mount real previews when near the viewport and release them when far
    // off-screen so WebGL context limits are never hit across large grids.
    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '80px' }
    );
    io.observe(el);

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const sx = rect.width / stageWidth;
      const sy = rect.height / stageHeight;
      setScale(Math.max(sx, sy));
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, [stageWidth, stageHeight]);

  useEffect(() => {
    if (!inView || Demo) return undefined;
    let cancelled = false;
    loadElement(id).then((loaded) => {
      if (!cancelled && loaded) {
        setDemo(() => loaded.component);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id, inView, Demo]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full overflow-hidden bg-black/90 select-none"
    >
      {inView && Demo ? (
        <div
          style={{
            width: `${stageWidth}px`,
            height: `${stageHeight}px`,
            transform: `translate(-50%, -50%) scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className="absolute top-1/2 left-1/2 flex items-center justify-center"
        >
          <Demo />
        </div>
      ) : (
        <div className="h-full w-full bg-[#111113]" />
      )}
    </div>
  );
}
