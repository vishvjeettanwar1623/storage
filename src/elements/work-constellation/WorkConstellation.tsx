'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

export interface ConstellationProject {
  name: string;
  url: string;
}

export interface WorkConstellationProps {
  projects?: ConstellationProject[];
  heading?: string;
}

const DEFAULT_PROJECTS: ConstellationProject[] = [
  'Atlas',
  'Draft',
  'Harbor',
  'Signal',
  'Beacon',
  'Ledger',
].map((name) => ({ name, url: '#' }));

const SPOTS: [number, number][] = [
  [110, 390],
  [270, 150],
  [440, 350],
  [600, 130],
  [750, 400],
  [900, 210],
];

const CSS = `
.wc { background: #e4dccb; color: #171412; padding: 48px 20px; overflow-x: auto; border-radius: 8px; }
.wc h2 { text-align: center; font: 600 clamp(1.8rem, 5vw, 3rem) Geist, Inter, system-ui, sans-serif; margin: 0 0 8px; }
.wc svg { display: block; width: 100%; min-width: 600px; max-width: 1100px; margin: auto; }
.wc-line { fill: none; stroke: #2a2521; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1;
  transition: stroke-dashoffset .7s ease-in-out; }
.wc-on .wc-line { stroke-dashoffset: 0; }
.wc a circle { fill: #171412; transition: transform .25s, fill .25s; transform-box: fill-box; transform-origin: center; }
.wc a:hover circle, .wc a:focus-visible circle { fill: #9d3f37; transform: scale(1.35); }
.wc text { font: 500 20px "Geist Mono", ui-monospace, monospace; text-anchor: middle; fill: #171412; }
@media (prefers-reduced-motion: reduce) { .wc-line { transition: none; } }`;

export default function WorkConstellation({
  projects = DEFAULT_PROJECTS,
  heading = 'Work',
}: WorkConstellationProps) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const watcher = new IntersectionObserver(
      ([e]) => e.isIntersecting && setOn(true),
      { threshold: 0.25 }
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  const spots = projects.map((_, i) => [
    SPOTS[i % 6][0],
    SPOTS[i % 6][1] + Math.floor(i / 6) * 420,
  ]);
  const height = 520 + Math.floor(Math.max(0, projects.length - 1) / 6) * 420;

  return (
    <section ref={ref} className={`wc${on ? ' wc-on' : ''}`} id="projects">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2>{heading}</h2>
      <svg viewBox={`0 0 1000 ${height}`}>
        {spots.slice(1).map(([x, y], i) => {
          const [px, py] = spots[i];
          const d = `M${px} ${py} Q${(px + x) / 2 + 30} ${(py + y) / 2 - 40} ${x} ${y}`;
          return [6, 1.5].map((w, j) => (
            <path
              key={`${i}-${j}`}
              className="wc-line"
              d={d}
              pathLength="1"
              strokeWidth={w}
              opacity={j ? 1 : 0.3}
              transform={`translate(0 ${j * 4})`}
              style={{ transitionDelay: `${i * 0.45}s` } as CSSProperties}
            />
          ));
        })}
        {projects.map((p, i) => (
          <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer">
            <circle cx={spots[i][0]} cy={spots[i][1]} r={18 + (i % 3) * 5} />
            <text x={spots[i][0]} y={spots[i][1] + 62}>
              {p.name}
            </text>
          </a>
        ))}
      </svg>
    </section>
  );
}
