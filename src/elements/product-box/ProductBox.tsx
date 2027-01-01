'use client';
import { useState, type PointerEvent } from 'react';

export function ProductBox({ className = '' }: { className?: string }) {
  const [rot, setRot] = useState({ x: -18, y: -32 });
  const [drag, setDrag] = useState<{ down: boolean; lx: number; ly: number }>({ down: false, lx: 0, ly: 0 });
  const [open, setOpen] = useState(false);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ down: true, lx: e.clientX, ly: e.clientY });
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.down) return;
    setRot((r) => ({ x: Math.max(-65, Math.min(45, r.x - (e.clientY - drag.ly) * 0.45)), y: r.y + (e.clientX - drag.lx) * 0.55 }));
    setDrag((d) => ({ ...d, lx: e.clientX, ly: e.clientY }));
  };

  return (
    <div
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={() => setDrag((d) => ({ ...d, down: false }))}
      className={`flex h-full min-h-[340px] w-full cursor-grab flex-col items-center justify-center gap-8 bg-[#eae8e2] p-6 select-none active:cursor-grabbing ${className}`}
    >
      <div className="h-44 w-44 [perspective:900px]">
        <div
          style={{
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
            transformStyle: 'preserve-3d',
            transition: drag.down ? 'none' : 'transform 300ms ease-out',
          }}
          className="relative h-36 w-36 mx-auto mt-4"
        >
          {/* Front */}
          <div style={{ transform: 'translateZ(72px)' }} className="absolute inset-0 flex flex-col items-center justify-center border border-[#c9c5ba] bg-[#faf9f6] text-[#181816]">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#66635a]">STUDIO</span>
            <span className="mt-1 text-lg font-bold tracking-tight">KIT 04</span>
          </div>
          {/* Back */}
          <div style={{ transform: 'rotateY(180deg) translateZ(72px)' }} className="absolute inset-0 border border-[#c9c5ba] bg-[#eceae3]" />
          {/* Right */}
          <div style={{ transform: 'rotateY(90deg) translateZ(72px)' }} className="absolute inset-0 flex items-center justify-center border border-[#c9c5ba] bg-[#e2dfd6] font-mono text-[10px] tracking-widest text-[#524f47]">SIDE</div>
          {/* Left */}
          <div style={{ transform: 'rotateY(-90deg) translateZ(72px)' }} className="absolute inset-0 border border-[#c9c5ba] bg-[#d9d6cc]" />
          {/* Bottom */}
          <div style={{ transform: 'rotateX(-90deg) translateZ(72px)' }} className="absolute inset-0 bg-[#cfccc2]" />
          {/* Hinged Top Lid */}
          <div
            style={{
              transform: `translateY(-72px) rotateX(90deg) translateZ(0px) rotateX(${open ? 115 : 0}deg)`,
              transformOrigin: 'top center',
              transition: 'transform 520ms cubic-bezier(0.16,1,0.3,1)',
            }}
            className="absolute inset-x-0 top-0 h-36 border border-[#181816]/20 bg-[#181816] text-white flex items-center justify-center font-mono text-[10px] tracking-[0.2em]"
          >
            OPENED
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setOpen((o) => !o)}
          className="rounded-full bg-[#181816] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2d2d29]"
        >
          {open ? 'Close lid' : 'Open lid'}
        </button>
        <span className="text-xs text-[#66635a]">Drag to inspect</span>
      </div>
    </div>
  );
}
