'use client';

const BEAMS = [
  { left: '8%', w: '14%', dur: '11s', delay: '0s', op: 0.22 },
  { left: '30%', w: '10%', dur: '15s', delay: '-4s', op: 0.18 },
  { left: '54%', w: '16%', dur: '13s', delay: '-2s', op: 0.24 },
  { left: '78%', w: '12%', dur: '17s', delay: '-6s', op: 0.16 },
];

export function PrismBeams({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden bg-gradient-to-br from-[#0b1020] via-[#111936] to-[#080b16] ${className}`}>
      <style>{`
        @keyframes pb-sweep {
          0%, 100% { transform: rotate(-28deg) translate3d(-18%, 0, 0); opacity: 0.12; }
          50% { transform: rotate(-28deg) translate3d(22%, 0, 0); opacity: 0.34; }
        }
        @media (prefers-reduced-motion: reduce) { .pb-beam { animation: none !important; } }
      `}</style>
      {BEAMS.map((b, i) => (
        <div
          key={i}
          className="pb-beam pointer-events-none absolute -top-1/2 h-[220%] will-change-transform"
          style={{
            left: b.left,
            width: b.w,
            opacity: b.op,
            background: 'linear-gradient(90deg, transparent, rgba(196,219,255,0.85), transparent)',
            animation: `pb-sweep ${b.dur} ease-in-out ${b.delay} infinite`,
          }}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.18),transparent_60%)]" />
    </div>
  );
}
