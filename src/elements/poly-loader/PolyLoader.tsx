'use client';
import { useEffect, useRef, useState } from 'react';

export function PolyLoader({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shape, setShape] = useState<'octa' | 'cube'>('octa');
  const cam = useRef({ rx: 0.4, ry: 0.6, down: false, lx: 0, ly: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const verts = shape === 'octa'
      ? [[0,1.2,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1.2,0]]
      : [[-0.8,-0.8,-0.8],[0.8,-0.8,-0.8],[0.8,0.8,-0.8],[-0.8,0.8,-0.8],[-0.8,-0.8,0.8],[0.8,-0.8,0.8],[0.8,0.8,0.8],[-0.8,0.8,0.8]];
    const faces = shape === 'octa'
      ? [[0,1,2],[0,2,3],[0,3,4],[0,4,1],[5,2,1],[5,3,2],[5,4,3],[5,1,4]]
      : [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];

    let raf = 0;
    const draw = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, r.width, r.height);
      if (!cam.current.down) { cam.current.ry += 0.012; cam.current.rx += 0.004; }

      const t = verts.map(([x, y, z]) => {
        const x1 = x * Math.cos(cam.current.ry) - z * Math.sin(cam.current.ry);
        const z1 = x * Math.sin(cam.current.ry) + z * Math.cos(cam.current.ry);
        const y2 = y * Math.cos(cam.current.rx) - z1 * Math.sin(cam.current.rx);
        const z2 = y * Math.sin(cam.current.rx) + z1 * Math.cos(cam.current.rx);
        return [x1, y2, z2];
      });

      const scale = Math.min(r.width, r.height) * 0.34;
      const sorted = faces
        .map((f) => ({ f, z: f.reduce((s, i) => s + t[i][2], 0) / f.length }))
        .sort((a, b) => a.z - b.z);

      for (const { f } of sorted) {
        const a = t[f[0]], b = t[f[1]], c = t[f[2]];
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
        const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const len = Math.hypot(nx, ny, nz) || 1;
        const light = Math.max(0.18, (nx * 0.4 + ny * 0.55 + nz * 0.72) / len);
        const shade = Math.round(40 + light * 185);
        ctx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 10})`;
        ctx.strokeStyle = 'rgba(24,24,22,0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        f.forEach((vi, idx) => {
          const sx = r.width / 2 + t[vi][0] * scale;
          const sy = r.height / 2 - t[vi][1] * scale;
          if (idx === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [shape]);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-between bg-[#f4f3ef] p-5 ${className}`}>
      <div className="flex w-full items-center justify-between">
        <span className="text-sm font-semibold text-[#181816]">Shaded Solid</span>
        <div className="flex gap-1 rounded-full border border-[#d6d3ca] bg-white p-1">
          <button type="button" onClick={() => setShape('octa')} className={`rounded-full px-3 py-1 text-[11px] font-semibold ${shape === 'octa' ? 'bg-[#181816] text-white' : 'text-[#524f47]'}`}>Octa</button>
          <button type="button" onClick={() => setShape('cube')} className={`rounded-full px-3 py-1 text-[11px] font-semibold ${shape === 'cube' ? 'bg-[#181816] text-white' : 'text-[#524f47]'}`}>Cube</button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); cam.current.down = true; cam.current.lx = e.clientX; cam.current.ly = e.clientY; }}
        onPointerMove={(e) => {
          if (!cam.current.down) return;
          cam.current.ry += (e.clientX - cam.current.lx) * 0.01;
          cam.current.rx += (e.clientY - cam.current.ly) * 0.01;
          cam.current.lx = e.clientX; cam.current.ly = e.clientY;
        }}
        onPointerUp={() => { cam.current.down = false; }}
        className="h-56 w-full flex-1 cursor-grab touch-none"
      />
      <span className="text-xs text-[#66635a]">Drag solid to inspect face lighting</span>
    </div>
  );
}
