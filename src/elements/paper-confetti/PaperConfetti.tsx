'use client';

const SHAPES = [
  { x: '10%', s: 44, dur: '14s', d: '-2s', bg: '#fde68a', r: '12deg' },
  { x: '26%', s: 28, dur: '18s', d: '-7s', bg: '#cbd5e1', r: '-18deg' },
  { x: '44%', s: 52, dur: '16s', d: '-4s', bg: '#bfdbfe', r: '24deg' },
  { x: '62%', s: 32, dur: '13s', d: '-9s', bg: '#fecaca', r: '-10deg' },
  { x: '78%', s: 46, dur: '19s', d: '-3s', bg: '#bbf7d0', r: '16deg' },
  { x: '89%', s: 26, dur: '15s', d: '-6s', bg: '#e9d5ff', r: '-22deg' },
];

export function PaperConfetti({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden bg-[#f5f4f0] ${className}`}>
      <style>{`
        @keyframes pc-rise {
          0% { transform: translate3d(0, 115%, 0) rotate(0deg); opacity: 0; }
          15%, 85% { opacity: 0.78; }
          100% { transform: translate3d(0, -140%, 0) rotate(120deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .pc-tile { animation: none !important; opacity: 0.6; } }
      `}</style>
      {SHAPES.map((p, i) => (
        <span
          key={i}
          className="pc-tile pointer-events-none absolute bottom-0 rounded-xl border border-black/10 will-change-transform"
          style={{
            left: p.x,
            width: p.s,
            height: p.s,
            backgroundColor: p.bg,
            transform: `rotate(${p.r})`,
            animation: `pc-rise ${p.dur} linear ${p.d} infinite`,
          }}
        />
      ))}
    </div>
  );
}
