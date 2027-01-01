'use client';

const NEAR = [
  [12, 18], [28, 72], [44, 26], [63, 84], [79, 32], [91, 64], [19, 48], [55, 12], [72, 54], [38, 90],
];
const FAR = [
  [6, 30], [16, 86], [24, 14], [34, 52], [48, 66], [58, 40], [68, 16], [82, 78], [94, 24], [8, 62], [42, 44], [86, 48],
];

export function StarDriftCss({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden bg-gradient-to-b from-[#04060e] via-[#090d1f] to-[#050711] ${className}`}>
      <style>{`
        @keyframes sd-up { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, -100%, 0); } }
        @media (prefers-reduced-motion: reduce) { .sd-layer { animation: none !important; } }
      `}</style>
      {[
        { pts: FAR, dur: '28s', size: 2, op: 0.45 },
        { pts: NEAR, dur: '16s', size: 3, op: 0.9 },
      ].map((layer, li) => (
        <div
          key={li}
          className="sd-layer pointer-events-none absolute inset-0 h-[200%] will-change-transform"
          style={{ animation: `sd-up ${layer.dur} linear infinite` }}
        >
          {[0, 50].map((offset) =>
            layer.pts.map(([x, y], pi) => (
              <span
                key={`${offset}-${pi}`}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${x}%`,
                  top: `${y * 0.5 + offset}%`,
                  width: layer.size,
                  height: layer.size,
                  opacity: layer.op,
                }}
              />
            ))
          )}
        </div>
      ))}
    </div>
  );
}
