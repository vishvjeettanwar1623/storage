'use client';
import { useEffect, useRef, useState } from 'react';

export function TerrainMesh({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animate, setAnimate] = useState(true);
  const cam = useRef({ ry: 0.55, rx: 0.62, down: false, lx: 0, ly: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;
    let t = 0;
    let raf = 0;

    const draw = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, r.width, r.height);
      if (animate) t += 0.025;

      const N = 16;
      const proj = (ix: number, iz: number) => {
        const x = (ix - N / 2) * 0.28;
        const z = (iz - N / 2) * 0.28;
        const y = Math.sin(x * 1.4 + t) * Math.cos(z * 1.2 - t * 0.7) * 0.52 + Math.sin(Math.hypot(x, z) * 2.1 - t) * 0.18;
        const x1 = x * Math.cos(cam.current.ry) - z * Math.sin(cam.current.ry);
        const z1 = x * Math.sin(cam.current.ry) + z * Math.cos(cam.current.ry);
        const y2 = y * Math.cos(cam.current.rx) - z1 * Math.sin(cam.current.rx);
        const z2 = y * Math.sin(cam.current.rx) + z1 * Math.cos(cam.current.rx) + 5.6;
        const f = Math.min(r.width, r.height) * 0.92 / Math.max(z2, 0.5);
        return { sx: r.width / 2 + x1 * f, sy: r.height / 2 - y2 * f, y };
      };

      const grid = Array.from({ length: N + 1 }, (_, i) =>
        Array.from({ length: N + 1 }, (_, j) => proj(i, j))
      );

      ctx.lineWidth = 1.1;
      for (let i = 0; i <= N; i++) {
        ctx.beginPath();
        for (let j = 0; j <= N; j++) {
          const p = grid[i][j];
          if (j === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = 'rgba(24,24,22,0.52)';
        ctx.stroke();
      }
      for (let j = 0; j <= N; j++) {
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const p = grid[i][j];
          if (i === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = 'rgba(196,69,54,0.34)';
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [animate]);

  return (
    <div className={`relative flex h-full min-h-[340px] w-full flex-col justify-between bg-[#f5f4f0] p-5 text-[#181816] ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">Elevation Mesh</span>
        <button type="button" onClick={() => setAnimate((a) => !a)} className="rounded-full border border-[#d6d3ca] bg-white px-3 py-1 text-[11px] font-medium">
          {animate ? 'Pause wave' : 'Resume wave'}
        </button>
      </div>
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); cam.current.down = true; cam.current.lx = e.clientX; cam.current.ly = e.clientY; }}
        onPointerMove={(e) => {
          if (!cam.current.down) return;
          cam.current.ry -= (e.clientX - cam.current.lx) * 0.008;
          cam.current.rx = Math.max(0.2, Math.min(1.25, cam.current.rx + (e.clientY - cam.current.ly) * 0.007));
          cam.current.lx = e.clientX; cam.current.ly = e.clientY;
        }}
        onPointerUp={() => { cam.current.down = false; }}
        className="h-56 w-full flex-1 cursor-grab touch-none active:cursor-grabbing"
      />
      <span className="text-center text-xs text-[#66635a]">Drag canvas to orbit camera</span>
    </div>
  );
}
