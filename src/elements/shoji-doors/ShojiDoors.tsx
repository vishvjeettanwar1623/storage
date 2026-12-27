'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

export interface ShojiDoorsProps {
  leftText?: string;
  rightText?: string;
  children?: ReactNode;
  className?: string;
}

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.6' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='.2'/></svg>`
)}")`;

const CSS = `
.sj { position: relative; height: 260%; min-height: 260vh; --open: 0; }
.sj-stage { position: sticky; top: 0; height: 100%; min-height: 100vh; overflow: hidden;
  background: #0e0d0c; color: #e9e2d3; }
.sj-room { position: absolute; inset: 0; display: grid; place-items: center; padding: 24px;
  opacity: calc(.2 + var(--open) * .8); transform: scale(calc(.9 + var(--open) * .1)); }
.sj-door { position: absolute; top: 0; bottom: 0; width: 50.2%; box-sizing: border-box;
  border: 14px solid #241a14; background: #241a14; will-change: transform;
  box-shadow: 0 0 40px rgba(0,0,0,.7); }
.sj-left { left: 0; transform: translateX(calc(var(--open) * -101%)); }
.sj-right { right: 0; transform: translateX(calc(var(--open) * 101%)); }
.sj-paper { position: absolute; inset: 0 0 18% 0; background: #e4dccb ${GRAIN}; }
.sj-paper::before { content: ""; position: absolute; inset: 0;
  background:
    repeating-linear-gradient(90deg, transparent 0 calc(25% - 5px), #33251b calc(25% - 5px) 25%),
    repeating-linear-gradient(0deg, transparent 0 calc(16.66% - 5px), #33251b calc(16.66% - 5px) 16.66%); }
.sj-paper::after { content: ""; position: absolute; inset: 0;
  box-shadow: inset 0 0 90px rgba(80,45,15,.45); }
.sj-base { position: absolute; left: 0; right: 0; bottom: 0; height: 18%;
  border-top: 14px solid #241a14; box-sizing: border-box;
  background: #3a2a1f ${GRAIN}; }
.sj-pull { position: absolute; top: 48%; width: 18px; height: 56px; border-radius: 10px;
  background: #15100c; box-shadow: inset 0 2px 5px #000, 0 0 0 3px #6b5138; z-index: 1; }
.sj-left .sj-pull { right: 14px; }
.sj-right .sj-pull { left: 14px; }
.sj-plate { position: absolute; z-index: 1; top: 30%; left: 50%; writing-mode: vertical-rl;
  transform: translateX(-50%); padding: 18px 10px; background: #f3eee2; color: #171412;
  border: 2px solid #9d3f37; font: 800 clamp(1rem, 2.8vw, 1.8rem)/1 Inter, system-ui, sans-serif;
  letter-spacing: .2em; }
.sj-hint { position: absolute; bottom: 7%; left: 0; right: 0; text-align: center; z-index: 2;
  font: 13px "DM Mono", ui-monospace, monospace; letter-spacing: .3em; text-transform: uppercase;
  opacity: calc(1 - var(--open) * 6); pointer-events: none; color: #171412; }
@media (prefers-reduced-motion: reduce) {
  .sj { height: auto; min-height: 0; }
  .sj-stage { position: static; height: auto; min-height: 100%; }
  .sj-door, .sj-hint { display: none; }
  .sj-room { position: static; min-height: 100%; opacity: 1; transform: none; }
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

export default function ShojiDoors({
  leftText = 'ELEMENTS',
  rightText = 'ARCHIVE',
  children,
  className = '',
}: ShojiDoorsProps) {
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
      shown += (goal - shown) * 0.1;
      el.style.setProperty('--open', String(ease(clamp((shown - 0.08) / 0.8))));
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
    <section ref={ref} className={`sj ${className}`.trim()}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sj-stage" style={{ minHeight: '100%' }}>
        <div className="sj-room">{children}</div>
        {(
          [
            ['left', leftText],
            ['right', rightText],
          ] as const
        ).map(([side, text]) => (
          <div key={side} className={`sj-door sj-${side}`} aria-hidden="true">
            <div className="sj-paper" />
            <div className="sj-base" />
            <span className="sj-plate">{text}</span>
            <span className="sj-pull" />
          </div>
        ))}
        <span className="sj-hint" aria-hidden="true">
          scroll to enter
        </span>
      </div>
    </section>
  );
}
