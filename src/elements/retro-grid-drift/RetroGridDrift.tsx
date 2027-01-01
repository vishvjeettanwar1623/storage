'use client';

export function RetroGridDrift({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden bg-[#0a0b10] ${className}`}>
      <style>{`
        @keyframes rgd-scroll { from { background-position: 0 0; } to { background-position: 0 56px; } }
        @media (prefers-reduced-motion: reduce) { .rgd-plane { animation: none !important; } }
      `}</style>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ perspective: '420px' }}
      >
        <div
          className="rgd-plane absolute inset-x-[-40%] -bottom-1/3 h-[120%] origin-bottom"
          style={{
            transform: 'rotateX(62deg)',
            backgroundImage:
              'linear-gradient(to right, rgba(56,189,248,0.34) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.34) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            animation: 'rgd-scroll 1.6s linear infinite',
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0b10] via-[#0a0b10]/35 to-transparent" />
      <div
        className="pointer-events-none absolute top-[34%] left-1/2 h-px w-[80%] -translate-x-1/2"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.85), transparent)' }}
      />
    </div>
  );
}
