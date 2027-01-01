'use client';

export function AuroraMeshCss({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full min-h-[280px] w-full overflow-hidden bg-[#060812] ${className}`}>
      <style>{`
        @keyframes am-a { 0%,100% { transform: translate3d(-8%, -6%, 0) scale(1); } 50% { transform: translate3d(14%, 12%, 0) scale(1.18); } }
        @keyframes am-b { 0%,100% { transform: translate3d(12%, 8%, 0) scale(1.1); } 50% { transform: translate3d(-16%, -10%, 0) scale(0.92); } }
        @keyframes am-c { 0%,100% { transform: translate3d(0%, 14%, 0) scale(0.95); } 50% { transform: translate3d(-10%, -14%, 0) scale(1.15); } }
        @media (prefers-reduced-motion: reduce) { .am-blob { animation: none !important; } }
      `}</style>
      <div
        className="am-blob pointer-events-none absolute -top-1/4 -left-1/4 h-[85%] w-[75%] rounded-full opacity-55 will-change-transform"
        style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 65%)', animation: 'am-a 14s ease-in-out infinite' }}
      />
      <div
        className="am-blob pointer-events-none absolute -right-1/4 -bottom-1/4 h-[85%] w-[75%] rounded-full opacity-50 will-change-transform"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 65%)', animation: 'am-b 18s ease-in-out infinite' }}
      />
      <div
        className="am-blob pointer-events-none absolute top-[10%] left-[20%] h-[75%] w-[65%] rounded-full opacity-40 will-change-transform"
        style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 65%)', animation: 'am-c 16s ease-in-out infinite' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(6,8,18,0.65)_100%)]" />
    </div>
  );
}
