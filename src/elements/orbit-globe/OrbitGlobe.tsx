'use client';
import { useEffect, useRef, useState } from 'react';

const CITIES = [
  { name: 'San Francisco', lat: 37.77, lng: -122.42, stat: '142 nodes' },
  { name: 'London', lat: 51.51, lng: -0.13, stat: '118 nodes' },
  { name: 'Tokyo', lat: 35.68, lng: 139.65, stat: '96 nodes' },
  { name: 'Singapore', lat: 1.35, lng: 103.82, stat: '84 nodes' },
  { name: 'São Paulo', lat: -23.55, lng: -46.63, stat: '61 nodes' },
];

const ARCS: [number, number][] = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 3]];

function toVec(lat: number, lng: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  };
}

export function OrbitGlobe({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState(0);
  const stateRef = useRef({ ry: 0.6, rx: 0.28, vy: 0.004, dragging: false, lx: 0, ly: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const dots: { x: number; y: number; z: number }[] = [];
    const total = 460;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const t = golden * i;
      dots.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r });
    }
    const pins = CITIES.map((c) => ({ ...c, ...toVec(c.lat, c.lng) }));

    const rot = (p: { x: number; y: number; z: number }, rx: number, ry: number) => {
      const x1 = p.x * Math.cos(ry) - p.z * Math.sin(ry);
      const z1 = p.x * Math.sin(ry) + p.z * Math.cos(ry);
      const y2 = p.y * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = p.y * Math.sin(rx) + z1 * Math.cos(rx);
      return { x: x1, y: y2, z: z2 };
    };

    let raf = 0;
    const draw = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, r.width, r.height);

      const cx = r.width / 2;
      const cy = r.height / 2;
      const rad = Math.min(r.width, r.height) * 0.38;
      const st = stateRef.current;
      if (!st.dragging) {
        st.ry += st.vy;
        st.vy *= 0.96;
        if (Math.abs(st.vy) < 0.0022) st.vy = 0.0022;
      }

      // Soft ambient sphere
      const grad = ctx.createRadialGradient(cx - rad * 0.3, cy - rad * 0.3, rad * 0.1, cx, cy, rad);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(1, '#e6e4dd');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(20,20,18,0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Surface dots
      for (const d of dots) {
        const p = rot(d, st.rx, st.ry);
        if (p.z < -0.15) continue;
        const alpha = Math.max(0.08, (p.z + 0.15) * 0.45);
        ctx.fillStyle = `rgba(24,24,22,${alpha})`;
        ctx.beginPath();
        ctx.arc(cx + p.x * rad, cy - p.y * rad, p.z > 0.3 ? 1.5 : 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Great-circle arcs
      for (const [aIdx, bIdx] of ARCS) {
        const a = pins[aIdx];
        const b = pins[bIdx];
        ctx.beginPath();
        let started = false;
        for (let t = 0; t <= 24; t++) {
          const f = t / 24;
          const x = a.x * (1 - f) + b.x * f;
          const y = a.y * (1 - f) + b.y * f;
          const z = a.z * (1 - f) + b.z * f;
          const len = Math.hypot(x, y, z) || 1;
          const lift = 1 + Math.sin(f * Math.PI) * 0.16;
          const p = rot({ x: (x / len) * lift, y: (y / len) * lift, z: (z / len) * lift }, st.rx, st.ry);
          if (p.z < 0) { started = false; continue; }
          const sx = cx + p.x * rad;
          const sy = cy - p.y * rad;
          if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = 'rgba(217,74,38,0.55)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // City pins
      pins.forEach((pin, idx) => {
        const p = rot(pin, st.rx, st.ry);
        if (p.z < 0) return;
        const sx = cx + p.x * rad;
        const sy = cy - p.y * rad;
        const hot = idx === selected;
        ctx.fillStyle = hot ? '#d94a26' : '#181816';
        ctx.beginPath();
        ctx.arc(sx, sy, hot ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [selected]);

  return (
    <div className={`relative flex h-full min-h-[340px] w-full flex-col items-center justify-between bg-[#f4f3ef] p-5 text-[#181816] ${className}`}>
      <div className="flex w-full items-center justify-between">
        <div>
          <p className="text-sm font-semibold">{CITIES[selected].name}</p>
          <p className="text-xs text-[#66635a] tabular-nums">{CITIES[selected].stat} · Drag globe to orbit</p>
        </div>
        <span className="rounded-full border border-[#d6d3ca] bg-white px-2.5 py-1 font-mono text-[10px] text-[#524f47]">3D</span>
      </div>
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          stateRef.current.dragging = true;
          stateRef.current.lx = e.clientX;
          stateRef.current.ly = e.clientY;
        }}
        onPointerMove={(e) => {
          if (!stateRef.current.dragging) return;
          const dx = e.clientX - stateRef.current.lx;
          const dy = e.clientY - stateRef.current.ly;
          stateRef.current.lx = e.clientX;
          stateRef.current.ly = e.clientY;
          stateRef.current.ry -= dx * 0.009;
          stateRef.current.vy = -dx * 0.004;
          stateRef.current.rx = Math.max(-1.1, Math.min(1.1, stateRef.current.rx + dy * 0.008));
        }}
        onPointerUp={() => { stateRef.current.dragging = false; }}
        className="h-56 w-full flex-1 cursor-grab touch-none active:cursor-grabbing"
      />
      <div className="flex flex-wrap justify-center gap-1.5">
        {CITIES.map((c, i) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setSelected(i)}
            className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${i === selected ? 'border-[#181816] bg-[#181816] text-white' : 'border-[#d6d3ca] bg-white text-[#4f4c45] hover:border-[#181816]/40'}`}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
