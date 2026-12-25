'use client';

import { useEffect, useRef } from 'react';

export interface ScrollEntry {
  when: string;
  title: string;
  text: string;
}

export interface ScrollUnrollProps {
  title?: string;
  entries?: ScrollEntry[];
  className?: string;
}

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='.22'/></svg>`
)}")`;

const CSS = `
.su { background: #0e0d0c; padding: 12vh 20px 30vh; }
.su-wrap { position: relative; max-width: 620px; margin: 0 auto; }
.su-rod { position: absolute; left: -16px; right: -16px; z-index: 2; border-radius: 99px;
  background: linear-gradient(#4a352b, #1d1411 70%, #33241d); box-shadow: 0 8px 18px rgba(0,0,0,.6); }
.su-rod::before, .su-rod::after { content: ""; position: absolute; top: -3px; bottom: -3px;
  width: 14px; border-radius: 4px; background: #9d3f37; }
.su-rod::before { left: -8px; } .su-rod::after { right: -8px; }
.su-top { top: -9px; height: 18px; }
.su-bottom { top: var(--y, 100%); height: calc(18px + var(--left, 0) * 30px); margin-top: -9px; }
.su-paper { background: #e4dccb ${GRAIN}; color: #171412; padding: 56px 34px 72px;
  clip-path: inset(0 0 calc(100% - var(--y, 100%)) 0);
  border-inline: 10px solid #6f2f2a; }
.su-title { margin: 0 0 40px; text-align: center; font: 800 2rem Inter, system-ui, sans-serif; }
.su-list { list-style: none; margin: 0; padding: 0 0 0 26px; border-left: 2px solid #17141255; }
.su-item { position: relative; padding-bottom: 56px; font-family: Inter, system-ui, sans-serif;
  opacity: 0; filter: blur(6px); transform: translateY(10px); transition: opacity .7s, filter .7s, transform .7s; }
.su-item.in { opacity: 1; filter: none; transform: none; }
.su-item::before { content: ""; position: absolute; left: -34px; top: 2px; width: 14px; height: 14px;
  background: #9d3f37; border-radius: 3px; transform: rotate(45deg); }
.su-when { font: 12px "DM Mono", ui-monospace, monospace; letter-spacing: .2em; color: #9d3f37; }
.su-item h3 { margin: 6px 0; font-size: 1.25rem; font-weight: 700; }
.su-item p { margin: 0; line-height: 1.6; }
@media (prefers-reduced-motion: reduce) {
  .su-paper { clip-path: none; }
  .su-bottom { top: 100%; height: 18px; }
  .su-item { opacity: 1; filter: none; transform: none; transition: none; }
}`;

const SAMPLE: ScrollEntry[] = [1, 2, 3, 4].map((n) => ({
  when: `YEAR ${n}`,
  title: `Milestone ${n}`,
  text: 'Describe what you built or learned here.',
}));

function getScrollParent(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return null;
}

export default function ScrollUnroll({
  title = 'Journey',
  entries = SAMPLE,
  className = '',
}: ScrollUnrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap) return undefined;
    const scroller = getScrollParent(wrap);
    const target: EventTarget = scroller ?? window;
    const items = wrap.querySelectorAll<HTMLLIElement>('.su-item');
    let frame = 0;
    let shown = 60;
    const tick = () => {
      const { top, height } = wrap.getBoundingClientRect();
      const viewTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewHeight = scroller ? scroller.clientHeight : window.innerHeight;
      const goal = Math.min(height, Math.max(60, viewTop + viewHeight * 0.8 - top));
      shown += (goal - shown) * 0.12;
      wrap.style.setProperty('--y', `${shown}px`);
      wrap.style.setProperty('--left', String(1 - shown / Math.max(1, height)));
      items.forEach((item) => {
        item.classList.toggle('in', item.getBoundingClientRect().top - top < shown - 40);
      });
      frame = Math.abs(goal - shown) > 0.5 ? requestAnimationFrame(tick) : 0;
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
  }, [entries]);

  return (
    <section className={`su ${className}`.trim()}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div ref={ref} className="su-wrap">
        <div className="su-rod su-top" aria-hidden="true" />
        <div className="su-paper">
          <h2 className="su-title">{title}</h2>
          <ol className="su-list">
            {entries.map((e) => (
              <li key={e.title} className="su-item">
                <span className="su-when">{e.when}</span>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="su-rod su-bottom" aria-hidden="true" />
      </div>
    </section>
  );
}
