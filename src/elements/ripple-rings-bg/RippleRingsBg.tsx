'use client';

export function RippleRingsBg({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden bg-[#0c0d10] ${className}`}>
      <style>{`
        @keyframes rr-expand {
          0% { transform: translate(-50%, -50%) scale(0.15); opacity: 0.7; }
          100% { transform: translate(-50%, -50%) scale(2.4); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .rr-ring { animation: none !important; opacity: 0.25; } }
      `}</style>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={`a-${i}`}
          className="rr-ring pointer-events-none absolute top-[45%] left-[32%] h-64 w-64 rounded-full border border-emerald-400/50 will-change-transform"
          style={{ animation: `rr-expand 5.6s cubic-bezier(0.16,1,0.3,1) ${i * 1.4}s infinite` }}
        />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <span
          key={`b-${i}`}
          className="rr-ring pointer-events-none absolute top-[55%] left-[68%] h-64 w-64 rounded-full border border-amber-300/45 will-change-transform"
          style={{ animation: `rr-expand 6.4s cubic-bezier(0.16,1,0.3,1) ${i * 1.6}s infinite` }}
        />
      ))}
    </div>
  );
}
