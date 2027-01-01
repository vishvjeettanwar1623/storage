'use client';
import { useState } from 'react';

export function TiltGalleryCard({ className = '' }: { className?: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div className={`flex h-full min-h-[340px] w-full items-center justify-center bg-[#eceae3] p-6 [perspective:950px] ${className}`}>
      <div className="relative">
        <div
          style={{
            transform: `translate3d(${-tilt.ry * 1.4}px, ${18 + tilt.rx}px, 0)`,
            transition: 'transform 300ms cubic-bezier(0.16,1,0.3,1)',
          }}
          className="pointer-events-none absolute inset-x-4 bottom-0 h-14 rounded-full bg-black/20 blur-xl"
        />
        <div
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            setTilt({ rx: (0.5 - py) * 18, ry: (px - 0.5) * 20 });
          }}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 340ms cubic-bezier(0.16,1,0.3,1)',
          }}
          className="relative flex h-64 w-64 flex-col justify-between rounded-2xl border border-black/10 bg-gradient-to-br from-[#2b3a42] via-[#3f535e] to-[#1e272c] p-6 text-[#f5f3ee] shadow-2xl"
        >
          <span
            style={{ transform: 'translateZ(26px)' }}
            className="w-fit rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] tracking-wider uppercase backdrop-blur"
          >
            Exhibition
          </span>
          <div style={{ transform: 'translateZ(36px)' }}>
            <h3 className="text-2xl font-semibold tracking-tight">Quiet Forms</h3>
            <p className="mt-1 text-xs text-white/75">Zurich · Autumn 2027</p>
          </div>
        </div>
      </div>
    </div>
  );
}
