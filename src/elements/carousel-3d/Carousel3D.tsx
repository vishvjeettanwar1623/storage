'use client';
import { useState } from 'react';

const SLIDES = [
  { title: 'Atlas', role: 'Mapping Engine', tone: '#1e3a5f' },
  { title: 'Kino', role: 'Video Editor', tone: '#5e2b35' },
  { title: 'Monolith', role: 'Doc System', tone: '#2d3b32' },
  { title: 'Relay', role: 'API Gateway', tone: '#44355b' },
  { title: 'Tempo', role: 'Audio Synth', tone: '#5a4224' },
  { title: 'Pulse', role: 'Telemetry', tone: '#224952' },
];

export function Carousel3D({ className = '' }: { className?: string }) {
  const [step, setStep] = useState(0);
  const angleStep = 360 / SLIDES.length;

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-8 overflow-hidden bg-[#121316] p-6 text-white ${className}`}>
      <div className="relative h-44 w-52 [perspective:1100px]">
        <div
          style={{
            transform: `translateZ(-210px) rotateY(${-step * angleStep}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative h-full w-full"
        >
          {SLIDES.map((s, i) => {
            const active = ((step % SLIDES.length) + SLIDES.length) % SLIDES.length === i;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setStep(i)}
                style={{
                  transform: `rotateY(${i * angleStep}deg) translateZ(210px)`,
                  backgroundColor: s.tone,
                  opacity: active ? 1 : 0.72,
                }}
                className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 text-left transition-opacity duration-300 ${active ? 'border-white/40 shadow-2xl' : 'border-white/10'}`}
              >
                <span className="font-mono text-[10px] tracking-widest text-white/60">0{i + 1}</span>
                <div>
                  <p className="text-xl font-semibold tracking-tight">{s.title}</p>
                  <p className="text-xs text-white/70">{s.role}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setStep((s) => s - 1)} className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium hover:bg-white/10">← Prev</button>
        <button type="button" onClick={() => setStep((s) => s + 1)} className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium hover:bg-white/10">Next →</button>
      </div>
    </div>
  );
}
