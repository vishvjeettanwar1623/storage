'use client';

const COLS = 12;
const ROWS = 6;

export function DotWaveField({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden bg-[#f7f6f2] p-8 ${className}`}>
      <style>{`
        @keyframes dwf-wave {
          0%, 100% { transform: scale(0.55); opacity: 0.28; background-color: #18181b; }
          50% { transform: scale(1.25); opacity: 1; background-color: #ea580c; }
        }
        @media (prefers-reduced-motion: reduce) { .dwf-dot { animation: none !important; } }
      `}</style>
      <div
        className="grid w-full max-w-2xl gap-5 sm:gap-7"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: ROWS * COLS }).map((_, i) => {
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          return (
            <div key={i} className="flex items-center justify-center">
              <span
                className="dwf-dot h-2.5 w-2.5 rounded-full will-change-transform"
                style={{
                  animation: 'dwf-wave 2.6s ease-in-out infinite',
                  animationDelay: `${(r + c) * 95}ms`,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
