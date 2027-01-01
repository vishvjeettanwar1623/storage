'use client';

import { useEffect, useRef, useState } from 'react';

export interface RedThreadItem {
  when: string;
  title: string;
  detail: string;
}

export interface RedThreadProps {
  heading?: string;
  items?: RedThreadItem[];
}

const CSS = `
.rt { position: relative; background: #0e0d0c; color: #e9e2d3; padding: 64px 20px 160px; }
.rt h2 { margin: 0 0 48px; text-align: center; font: 600 clamp(1.8rem, 5vw, 3rem) Geist, Inter, system-ui, sans-serif; }
.rt-body { position: relative; max-width: 900px; margin: 0 auto; }
.rt-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.rt-item { position: relative; min-height: 220px; width: 50%; box-sizing: border-box; padding: 0 44px;
  text-align: right; opacity: .25; transition: opacity .5s, transform .5s; transform: translateY(14px); }
.rt-item:nth-child(even) { margin-left: 50%; text-align: left; }
.rt-item.on { opacity: 1; transform: none; }
.rt-pin { position: absolute; top: 14px; right: 0; width: 1px; height: 1px; }
.rt-item:nth-child(even) .rt-pin { right: auto; left: 0; }
.rt-when { font: 12px "Geist Mono", ui-monospace, monospace; color: #c4675d; }
.rt-item h3 { margin: 6px 0; font: 600 1.25rem Geist, Inter, system-ui, sans-serif; }
.rt-item p { margin: 0; font: 13px/1.6 "Geist Mono", ui-monospace, monospace; color: #b9b1a2; }
.rt-knot { opacity: 0; transform: scale(.88); transform-box: fill-box; transform-origin: center;
  transition: opacity .26s cubic-bezier(.23,1,.32,1), transform .32s cubic-bezier(.23,1,.32,1); }
.rt-knot.on { opacity: 1; transform: none; }
@media (max-width: 600px) {
  .rt-item, .rt-item:nth-child(even) { width: auto; margin-left: 36px; padding: 0; text-align: left; }
  .rt-item .rt-pin, .rt-item:nth-child(even) .rt-pin { left: -28px; right: auto; }
}
@media (prefers-reduced-motion: reduce) { .rt-item, .rt-knot { transition: none; } }`;

const SAMPLE: RedThreadItem[] = [
  { when: 'Chapter 01', title: 'First spark', detail: 'The idea takes shape on a blank page.' },
  { when: 'Chapter 02', title: 'Sketch & wire', detail: 'Rough proportions and rhythm emerge.' },
  { when: 'Chapter 03', title: 'Core prototype', detail: 'The first working interaction comes alive.' },
  { when: 'Chapter 04', title: 'Motion tuning', detail: 'Springs, easing, and timing feel physical.' },
  { when: 'Chapter 05', title: 'Edge cases', detail: 'Keyboard paths and reduced motion hold up.' },
  { when: 'Chapter 06', title: 'Visual polish', detail: 'Typography, contrast, and spacing align.' },
  { when: 'Chapter 07', title: 'Launch day', detail: 'Shipped cleanly with zero bloat.' },
  { when: 'Chapter 08', title: 'Keep iterating', detail: 'The thread continues into the next release.' },
];

function getScrollParent(el: HTMLElement | null): HTMLElement | null {
  let node = el?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflowY = window.getComputedStyle(node).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function RedThread({ heading = 'Journey', items = SAMPLE }: RedThreadProps) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const [layout, setLayout] = useState<{ d: string; pins: { x: number; y: number }[] }>({
    d: '',
    pins: [],
  });
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return undefined;
    const measure = () => {
      const box = body.getBoundingClientRect();
      const pins = Array.from(body.querySelectorAll<HTMLElement>('.rt-item')).map((item) => {
        const pin = item.querySelector<HTMLElement>('.rt-pin');
        return {
          x: item.offsetLeft + (pin?.offsetLeft ?? 0),
          y: item.offsetTop + (pin?.offsetTop ?? 0),
        };
      });
      let prev = { x: box.width / 2, y: -40 };
      let d = `M ${prev.x} ${prev.y}`;
      pins.forEach((pin, i) => {
        const mid = (pin.y - prev.y) / 2;
        const sway = (i % 2 ? -1 : 1) * Math.min(60, box.width * 0.1);
        d += ` C ${prev.x + sway} ${prev.y + mid}, ${pin.x - sway} ${pin.y - mid}, ${pin.x} ${pin.y}`;
        prev = pin;
      });
      setLayout({ d, pins });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    measure();
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const path = pathRef.current;
    const body = bodyRef.current;
    if (!path || !body || !layout.d) return undefined;
    const scroller = getScrollParent(body);
    const total = path.getTotalLength();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    path.style.strokeDasharray = String(total);
    let frame = 0;

    const draw = () => {
      frame = 0;
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const target = reduced
        ? Infinity
        : viewTop + viewHeight * 0.65 - body.getBoundingClientRect().top;
      let low = 0;
      let high = total;
      for (let i = 0; i < 18; i++) {
        const half = (low + high) / 2;
        if (path.getPointAtLength(half).y < target) low = half;
        else high = half;
      }
      path.style.strokeDashoffset = String(total - low);
      const tip = path.getPointAtLength(low);
      needleRef.current?.setAttribute('transform', `translate(${tip.x} ${tip.y})`);
      setReached(layout.pins.filter((p) => p.y <= tip.y + 2).length);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    window.addEventListener('scroll', wake, true);
    window.addEventListener('resize', wake);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake, true);
      window.removeEventListener('resize', wake);
    };
  }, [layout]);

  return (
    <section className="rt" id="experience">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2>{heading}</h2>
      <div ref={bodyRef} className="rt-body">
        {items.map((item, i) => (
          <article key={i} className={`rt-item${i < reached ? ' on' : ''}`}>
            <span className="rt-pin" />
            <span className="rt-when">{item.when}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
        <svg className="rt-svg" aria-hidden="true">
          <path
            ref={pathRef}
            d={layout.d}
            fill="none"
            stroke="#a8453c"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {layout.pins.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <g
                className={`rt-knot${i < reached ? ' on' : ''}`}
                fill="none"
                stroke="#c4554a"
                strokeWidth="2.5"
              >
                <ellipse rx="11" ry="6" transform="rotate(35)" />
                <ellipse rx="11" ry="6" transform="rotate(-35)" />
                <circle r="3.5" fill="#c4554a" />
                <path d="M2 4 q6 10 3 18 M-3 4 q-8 8 -7 15" />
              </g>
            </g>
          ))}
          <g ref={needleRef}>
            <circle r="4" fill="#fbf7ee" />
          </g>
        </svg>
      </div>
    </section>
  );
}
