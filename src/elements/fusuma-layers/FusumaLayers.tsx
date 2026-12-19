'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export interface FusumaLayersProps {
  title?: string;
  children?: ReactNode;
}

const rand = (i: number) => {
  const v = Math.sin(i * 57.3) * 43758.5453;
  return v - Math.floor(v);
};

// A sheet of paper with a ragged arch cut out of it (viewBox 100 x 100).
const sheet = (seed: number, w: number, top: number) => {
  const hole = Array.from({ length: 61 }, (_, i) => {
    const a = Math.PI * (i / 60);
    const jag = (rand(seed * 100 + i) - 0.5) * 3 + Math.sin(i / 4 + seed) * 2;
    const x = 50 - Math.cos(a) * (w + jag);
    const y = 92 - Math.pow(Math.sin(a), 0.6) * (92 - top + jag);
    return `L${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join('');
  return `M-5 -5H105V105H-5Z M${50 - w} 92${hole}Z`;
};

const SHEETS = [
  { d: sheet(1, 40, 10), color: '#d9cfbb' },
  { d: sheet(2, 35, 17), color: '#a89e8d' },
  { d: sheet(3, 30, 23), color: '#69625a' },
];

const CSS = `
.fu { position: relative; height: 380vh; }
.fu-stage { position: sticky; top: 0; height: 78vh; min-height: 680px; overflow: hidden; background: #e4dccb; color: #171412; }
.fu-stage svg, .fu-layer { position: absolute; inset: 0; width: 100%; height: 100%; }
.fu-layer { transform-origin: 50% 60%; will-change: transform, opacity; filter: drop-shadow(0 0 22px rgba(0,0,0,.5)); }
.fu-text { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center;
  text-align: center; padding: 24px; font: 14px/1.6 "Geist Mono", ui-monospace, monospace; }
.fu-text h2 { margin: 0 0 12px; font: 600 clamp(2rem, 6vw, 3.6rem) Geist, Inter, system-ui, sans-serif; }
.fu-text p { margin: 0; max-w: 34ch; max-width: 34ch; }
.fu-door { position: absolute; top: 0; bottom: 0; width: 50%; background: #cfc4ad; box-sizing: border-box;
  border: 14px solid #1b1512; will-change: transform; box-shadow: 0 0 30px rgba(0,0,0,.6); }
.fu-door::after { content: ""; position: absolute; top: 50%; width: 22px; height: 22px; margin-top: -11px;
  border-radius: 50%; background: #9d3f37; border: 4px solid #1b1512; }
.fu-left { left: 0; } .fu-left::after { right: 18px; }
.fu-right { right: 0; } .fu-right::after { left: 18px; }
@media (prefers-reduced-motion: reduce) {
  .fu { height: auto; } .fu-stage { position: relative; }
  .fu-door, .fu-layer { display: none; } .fu-text { opacity: 1 !important; }
}`;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function getScrollParent(el: HTMLElement | null): HTMLElement | null {
  let node = el?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflowY = window.getComputedStyle(node).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function FusumaLayers({ title = 'About', children }: FusumaLayersProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const scroller = getScrollParent(el);
    const doors = el.querySelectorAll<HTMLElement>('.fu-door');
    const left = doors[0];
    const right = doors[1];
    const layers = Array.from(el.querySelectorAll<HTMLElement>('.fu-layer'));
    const text = el.querySelector<HTMLElement>('.fu-text');
    let frame = 0;
    let shown = 0;

    const tick = () => {
      const rect = el.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const goal = clamp((viewTop - rect.top) / Math.max(1, rect.height - viewHeight));
      shown += (goal - shown) * 0.12;

      const open = clamp(shown / 0.22);
      const slide = open * open * (3 - 2 * open) * 101;
      if (left) left.style.transform = `translateX(${-slide}%)`;
      if (right) right.style.transform = `translateX(${slide}%)`;

      layers.forEach((layer, i) => {
        const order = layers.length - 1 - i;
        const t = clamp((shown - 0.2 - order * 0.17) / 0.34);
        const near = 1 + i * 0.04 + shown * 0.12;
        layer.style.transform = `scale(${near + t * t * 3})`;
        layer.style.opacity = String(1 - clamp((t - 0.7) / 0.3));
      });
      if (text) text.style.opacity = String(clamp((shown - 0.5) / 0.3));

      frame = Math.abs(goal - shown) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const target: EventTarget = scroller ?? window;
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
    <section ref={ref} className="fu" id="about">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="fu-stage">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 80 L18 62 L27 69 L44 55 L58 72 L74 60 L100 78 V100 H0Z"
            fill="#8d857a"
            opacity=".45"
          />
          <path
            d="M0 90 L22 78 L40 88 L66 74 L82 86 L100 80 V100 H0Z"
            fill="#2a2521"
            opacity=".75"
          />
        </svg>
        <div className="fu-text">
          <h2>{title}</h2>
          {children ?? <p>A few lines about your project go here.</p>}
        </div>
        {SHEETS.map((s) => (
          <div key={s.color} className="fu-layer" aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d={s.d} fill={s.color} fillRule="evenodd" />
            </svg>
          </div>
        ))}
        <div className="fu-door fu-left" aria-hidden="true" />
        <div className="fu-door fu-right" aria-hidden="true" />
      </div>
    </section>
  );
}
