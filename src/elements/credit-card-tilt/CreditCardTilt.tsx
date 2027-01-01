'use client';
import { useState } from 'react';

export function CreditCardTilt({ className = '' }: { className?: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 30, ly: 25 });
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-7 bg-[#eae8e3] p-6 [perspective:1200px] ${className}`}>
      <div className="relative">
        {/* Soft physical shadow reacting opposite to card tilt */}
        <div
          style={{
            transform: `translate3d(${-tilt.ry * 1.4}px, ${22 + tilt.rx * 0.9}px, 0) scale(0.92)`,
            transition: 'transform 340ms cubic-bezier(0.16,1,0.3,1)',
          }}
          className="pointer-events-none absolute inset-x-4 bottom-0 h-16 rounded-full bg-[#1a1a1d]/25 blur-xl"
        />

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            setTilt({
              rx: (0.5 - py) * 18,
              ry: (px - 0.5) * 20,
              lx: px * 100,
              ly: py * 100,
            });
          }}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0, lx: 30, ly: 25 })}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 460ms cubic-bezier(0.16,1,0.3,1)',
          }}
          className="relative h-52 w-[336px] cursor-pointer rounded-2xl text-left text-[#f4f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#18181b]"
          aria-label={flipped ? 'Show front of card' : 'Show security code on back of card'}
        >
          {/* Front — brushed matte graphite */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1d1e22] p-6 [backface-visibility:hidden]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at ${tilt.lx}% ${tilt.ly}%, rgba(255,255,255,0.14), transparent 55%)`,
                transition: 'background 220ms ease-out',
              }}
            />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <svg className="h-7 w-9 text-[#c9b998]" viewBox="0 0 36 28" fill="none">
                  <rect x="1" y="1" width="34" height="26" rx="5" fill="#d9cca8" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M12 1v26M24 1v26M1 10h11M24 10h11M1 18h11M24 18h11" stroke="currentColor" strokeWidth="1" />
                </svg>
                <svg className="h-4 w-4 text-white/45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M8.5 16.5a6.5 6.5 0 0 1 0-9M12 19a10 10 0 0 1 0-14M5.5 14a3 3 0 0 1 0-4" />
                </svg>
              </div>
              <span className="text-xs font-medium tracking-[0.2em] text-white/75 uppercase">
                Studio Card
              </span>
            </div>

            <p className="relative font-mono text-[17px] tracking-[0.18em] text-[#faf9f6] tabular-nums">
              4912  ••••  ••••  8804
            </p>

            <div className="relative flex items-end justify-between text-[11px] text-white/70">
              <div>
                <span className="block text-[9px] tracking-wider text-white/45 uppercase">Holder</span>
                <span className="font-medium tracking-wide text-white/90">Alex Rivera</span>
              </div>
              <div className="text-right">
                <span className="block text-[9px] tracking-wider text-white/45 uppercase">Expires</span>
                <span className="font-mono text-white/90 tabular-nums">09/29</span>
              </div>
            </div>
          </div>

          {/* Back — magnetic stripe & signature panel */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#17181c] py-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="h-11 w-full bg-[#0b0b0e]" />
            <div className="px-6">
              <div className="flex items-center justify-between rounded-md bg-[#f2f1ed] px-3.5 py-2.5 text-[#171714]">
                <span className="text-[10px] tracking-wider text-[#6b685f] uppercase">Security code</span>
                <span className="font-mono text-sm font-semibold tracking-[0.22em] tabular-nums">842</span>
              </div>
            </div>
            <div className="flex items-center justify-between px-6 text-[10px] text-white/45">
              <span>Not transferable</span>
              <span>Click to flip</span>
            </div>
          </div>
        </button>
      </div>

      <span className="text-xs text-[#66635a]">
        Move pointer to tilt · Click card to flip
      </span>
    </div>
  );
}
