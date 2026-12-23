'use client';

import { useState, type CSSProperties } from 'react';

export interface PaperLanternsProps {
  skills?: string[];
  heading?: string;
}

const DEFAULT_SKILLS = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Rust', 'Tauri', 'Solidity'];

const CSS = `
.pl { background: #0e0d0c; color: #e9e2d3; padding: 48px 20px; text-align: center; border-radius: 8px; }
.pl h2 { font: 600 clamp(1.8rem, 5vw, 3rem) Geist, Inter, system-ui, sans-serif; margin: 0 0 24px; }
.pl-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 22px; max-width: 900px; margin: auto; }
.pl-btn { background: none; border: 0; padding: 0 0 24px; cursor: pointer; transform-origin: 50% 0; }
.pl-btn::before { content: ""; display: block; width: 1px; height: var(--cord); margin: auto; background: #6d665b; }
.pl-lamp { display: grid; place-items: center; width: 92px; height: 112px; border-radius: 46%;
  border-block: 9px solid #241a14; color: #a9a193; font: 500 12px "Geist Mono", ui-monospace, monospace;
  background: repeating-linear-gradient(transparent 0 13px, rgba(0,0,0,.25) 13px 14px), #3a352d;
  transition: background-color .4s, box-shadow .4s, color .4s; }
.pl-btn:hover, .pl-btn:focus-visible, .pl-btn[aria-pressed="true"] { animation: pl-sway 2.4s ease-in-out infinite; }
.pl-btn:hover .pl-lamp, .pl-btn:focus-visible .pl-lamp, .pl-btn[aria-pressed="true"] .pl-lamp {
  background-color: #f0d9ab; color: #5a1f1a; box-shadow: 0 0 44px 8px rgba(214,120,70,.45); }
@keyframes pl-sway { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(6deg); } 75% { transform: rotate(-6deg); } }
@media (prefers-reduced-motion: reduce) { .pl-btn { animation: none !important; } }`;

export default function PaperLanterns({
  skills = DEFAULT_SKILLS,
  heading = 'Stack',
}: PaperLanternsProps) {
  const [lit, setLit] = useState<string[]>([]);
  const toggle = (s: string) =>
    setLit((l) => (l.includes(s) ? l.filter((x) => x !== s) : [...l, s]));

  return (
    <section className="pl" id="skills">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2>{heading}</h2>
      <div className="pl-row">
        {skills.map((skill, i) => (
          <button
            key={skill}
            type="button"
            className="pl-btn"
            aria-pressed={lit.includes(skill)}
            onClick={() => toggle(skill)}
            style={{ '--cord': `${24 + (i % 3) * 24}px` } as CSSProperties}
          >
            <span className="pl-lamp">{skill}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
