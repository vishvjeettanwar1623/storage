'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

export interface StampItem {
  title: string;
  detail: string;
}

export interface StampPressProps {
  heading?: string;
  items?: StampItem[];
  seal?: string;
  className?: string;
}

const CSS = `
.sp { background: #0e0d0c; color: #171412; padding: 48px 20px; display: grid; gap: 28px; justify-content: center; }
.sp-heading { color: #e9e2d3; font: 800 clamp(2rem, 5vw, 3.2rem) Inter, system-ui, sans-serif; margin: 0; }
.sp-card { position: relative; width: min(100%, 600px); min-height: 168px; box-sizing: border-box;
  padding: 30px 164px 30px 28px; background: #e4dccb var(--grain); border-radius: 3px;
  box-shadow: 0 14px 30px rgba(0,0,0,.55); }
.sp-card h3 { margin: 0 0 8px; font: 700 1.4rem Inter, system-ui, sans-serif; }
.sp-card p { margin: 0; font: 13px/1.6 "DM Mono", ui-monospace, monospace; }
.sp-spot { position: absolute; right: 24px; top: 50%; width: 116px; height: 116px; margin-top: -58px; }
.sp-spot svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.sp-mark { opacity: 0; transform: rotate(var(--tilt)); }
.sp-splat { opacity: 0; transform-origin: center; }
.sp-tool { opacity: 0; pointer-events: none; z-index: 1; }
.sp-on { animation: sp-jolt .28s ease-out .34s; }
.sp-on .sp-tool { animation: sp-slam .9s cubic-bezier(.6,0,.3,1) forwards; }
.sp-on .sp-mark { animation: sp-ink .01s linear .34s forwards; }
.sp-on .sp-splat { animation: sp-burst .22s ease-out .34s forwards; }
@keyframes sp-slam {
  0% { opacity: 0; transform: translateY(-130px) scale(1.5) rotate(-14deg); }
  20% { opacity: 1; }
  38%, 52% { opacity: 1; transform: translateY(0) scale(1) rotate(var(--tilt)); }
  100% { opacity: 0; transform: translateY(-90px) scale(1.25) rotate(4deg); }
}
@keyframes sp-ink { to { opacity: .92; } }
@keyframes sp-burst { from { opacity: 0; transform: scale(.6); } to { opacity: .8; transform: scale(1); } }
@keyframes sp-jolt { 30% { transform: translate(2px, 6px) rotate(.4deg); } 65% { transform: translate(-2px, -2px); } }
@media (max-width: 480px) {
  .sp-card { padding: 24px 24px 130px; }
  .sp-spot { top: auto; bottom: 12px; margin: 0; width: 100px; height: 100px; }
}
@media (prefers-reduced-motion: reduce) {
  .sp-on, .sp-on * { animation: none !important; }
  .sp-mark { opacity: .92; }
}`;

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='.22'/></svg>`
)}")`;

const DOTS: [number, number, number][] = [
  [-6, 30, 3],
  [8, -4, 2],
  [126, 22, 4],
  [118, 116, 2.5],
  [20, 126, 3.5],
  [132, 76, 1.8],
];

interface CardProps extends StampItem {
  seal: string;
  tilt: number;
}

function Card({ title, detail, seal, tilt }: CardProps) {
  const ref = useRef<HTMLElement>(null);
  const [hit, setHit] = useState(false);
  const rough = `rough${useId().replace(/:/g, '')}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHit(true);
          watcher.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`sp-card${hit ? ' sp-on' : ''}`}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
    >
      <h3>{title}</h3>
      <p>{detail}</p>
      <div className="sp-spot" aria-hidden="true">
        <svg className="sp-mark" viewBox="0 0 120 120">
          <filter id={rough} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d" />
            <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -9 0 0 0 6" result="m" />
            <feComposite in="d" in2="m" operator="in" />
          </filter>
          <g filter={`url(#${rough})`} fill="#9d3f37" stroke="#9d3f37">
            <rect x="8" y="8" width="104" height="104" rx="12" fill="none" strokeWidth="7" />
            <rect x="20" y="20" width="80" height="80" rx="5" stroke="none" />
            <text
              x="60"
              y="75"
              textAnchor="middle"
              fill="#e4dccb"
              stroke="none"
              style={{ font: '800 40px Inter, system-ui, sans-serif' }}
            >
              {seal}
            </text>
          </g>
        </svg>
        <svg className="sp-splat" viewBox="0 0 120 120" fill="#9d3f37">
          {DOTS.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </svg>
        <svg className="sp-tool" viewBox="0 0 120 120">
          <rect x="6" y="6" width="108" height="108" rx="14" fill="#4a2d1d" />
          <rect x="16" y="16" width="88" height="88" rx="10" fill="#6b4329" />
          <circle cx="60" cy="60" r="28" fill="#8a5a38" />
          <circle cx="52" cy="50" r="9" fill="#b07c52" />
        </svg>
      </div>
    </article>
  );
}

const SAMPLE: StampItem[] = [
  { title: 'First achievement', detail: 'Replace this with your own.' },
  { title: 'Second achievement', detail: 'Scroll to see the stamp.' },
];

export default function StampPress({
  heading = 'Achievements',
  items = SAMPLE,
  seal = 'VT',
  className = '',
}: StampPressProps) {
  return (
    <section
      className={`sp ${className}`.trim()}
      id="achievements"
      style={{ '--grain': GRAIN } as CSSProperties}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2 className="sp-heading">{heading}</h2>
      {items.map((item, i) => (
        <Card key={item.title} {...item} seal={seal} tilt={[-7, 5, -3, 8][i % 4]} />
      ))}
    </section>
  );
}
