'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

export interface PaperTearProps {
  name?: string;
  role?: string;
  children?: ReactNode;
  className?: string;
}

const rand = (i: number) => {
  const v = Math.sin(i * 91.7) * 43758.5453;
  return v - Math.floor(v);
};

const TEAR = Array.from({ length: 121 }, (_, i) => ({
  x: (i / 120) * 100,
  y: 55 + Math.sin(i / 11) * 2.4 + Math.sin(i / 4.3) * 1.1 + (rand(i) - 0.5) * 1.8,
}));

const shape = (side: 'top' | 'bottom', fiber: number) => {
  const line = TEAR.map(({ x, y }, i) => {
    const extra = fiber * (0.35 + rand(i + 500));
    return `${x}% calc(${y}% ${side === 'top' ? '+' : '-'} ${extra}px)`;
  });
  const corners = side === 'top' ? ['100% 0%', '0% 0%'] : ['100% 100%', '0% 100%'];
  return `polygon(${[...line, ...corners].join(',')})`;
};

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='.22'/></svg>`
)}")`;

const CSS = `
.pt { position: relative; height: 280%; min-height: 280vh; --crack: 0; --open: 0; }
.pt-stage { position: sticky; top: 0; height: 100%; min-height: 100vh; overflow: hidden;
  background: #0e0d0c; color: #e9e2d3; }
.pt-under { position: absolute; inset: 0; display: grid; place-items: center; padding: 24px;
  opacity: calc(.25 + var(--crack) * .75); transform: scale(calc(.94 + var(--open) * .06)); }
.pt-half { position: absolute; inset: 0; pointer-events: none;
  filter: drop-shadow(0 10px 18px rgba(0,0,0,.6)); will-change: transform; }
.pt-top { transform-origin: 100% 55%;
  transform: translateY(calc(var(--open) * -115%)) rotate(calc(var(--crack) * 6deg)); }
.pt-bottom { transform-origin: 100% 55%;
  transform: translateY(calc(var(--open) * 115%)) rotate(calc(var(--crack) * -4deg)); }
.pt-fiber, .pt-face { position: absolute; inset: 0; }
.pt-fiber { background: #fbf7ee ${GRAIN}; }
.pt-face { background: #e4dccb ${GRAIN}; color: #171412; display: grid; place-items: center;
  text-align: center; }
.pt-name { margin: 0; font: 800 clamp(2.4rem, 11vw, 9rem)/1 Inter, system-ui, sans-serif;
  letter-spacing: -.04em; transform: translateY(5%); }
.pt-label { position: absolute; left: 0; right: 0; font: 13px "DM Mono", ui-monospace, monospace;
  letter-spacing: .3em; text-transform: uppercase; }
.pt-role { top: 22%; }
.pt-hint { bottom: 7%; color: #9d3f37; }
.pt-seal { position: absolute; right: 9%; top: 20%; width: 46px; height: 46px; border-radius: 6px;
  background: #9d3f37; transform: rotate(-5deg); }
.pt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (prefers-reduced-motion: reduce) {
  .pt { height: auto; min-height: 0; }
  .pt-stage { position: static; height: auto; min-height: 100%; }
  .pt-half { display: none; }
  .pt-under { position: static; min-height: 100%; opacity: 1; transform: none; }
  .pt-sr { position: static; width: auto; height: auto; clip-path: none; text-align: center; }
}`;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

function getScrollParent(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function PaperTear({
  name = 'ELEMENTS',
  role = 'Full-Stack · Web3 · 3D',
  children,
  className = '',
}: PaperTearProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const scroller = getScrollParent(el);
    const target: EventTarget = scroller ?? window;
    let frame = 0;
    let shown = 0;
    const tick = () => {
      const rect = el.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const goal = clamp((viewTop - rect.top) / Math.max(1, rect.height - viewHeight));
      shown += (goal - shown) * 0.14;
      el.style.setProperty('--crack', String(ease(clamp(shown / 0.4))));
      el.style.setProperty('--open', String(ease(clamp((shown - 0.35) / 0.55))));
      frame = Math.abs(goal - shown) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    target.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, []);

  return (
    <section ref={ref} className={`pt ${className}`.trim()}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="pt-stage" style={{ minHeight: '100%' }}>
        <h1 className="pt-sr">{name}</h1>
        <div className="pt-under">{children}</div>
        {(['top', 'bottom'] as const).map((side) => (
          <div key={side} className={`pt-half pt-${side}`} aria-hidden="true">
            <div className="pt-fiber" style={{ clipPath: shape(side, 9) }} />
            <div className="pt-face" style={{ clipPath: shape(side, 0) }}>
              <span className="pt-label pt-role">{role}</span>
              <span className="pt-seal" />
              <p className="pt-name">{name}</p>
              <span className="pt-label pt-hint">scroll to tear ↓</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
