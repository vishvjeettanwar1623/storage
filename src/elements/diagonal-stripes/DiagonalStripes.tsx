'use client';

export function DiagonalStripes({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden bg-[#121214] ${className}`}>
      <style>{`
        @keyframes ds-slide { from { background-position: 0 0; } to { background-position: 113px 0; } }
        @media (prefers-reduced-motion: reduce) { .ds-band { animation: none !important; } }
      `}</style>
      <div
        className="ds-band absolute inset-0 opacity-85"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #121214 0px, #121214 28px, #1e1f24 28px, #1e1f24 56px, #2b2d34 56px, #2b2d34 80px)',
          backgroundSize: '113px 113px',
          animation: 'ds-slide 4.5s linear infinite',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,77,26,0.28),transparent_52%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_75%,rgba(255,214,10,0.18),transparent_48%)]" />
    </div>
  );
}
