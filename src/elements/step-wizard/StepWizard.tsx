'use client';
import { useState } from 'react';

const STEPS = [
  { title: 'Workspace name', hint: 'Choose a short handle for your team.', placeholder: 'acme-studio' },
  { title: 'Primary focus', hint: 'Tell us what you ship most often.', placeholder: 'Design systems' },
  { title: 'Invite email', hint: 'Optional teammate to start with.', placeholder: 'alex@studio.dev' },
];

const CONFETTI = [
  { x: -58, y: -48, c: '#6366f1', d: '0ms' },
  { x: 60, y: -42, c: '#10b981', d: '40ms' },
  { x: -42, y: -64, c: '#f59e0b', d: '80ms' },
  { x: 42, y: -60, c: '#f43f5e', d: '120ms' },
  { x: 0, y: -74, c: '#06b6d4', d: '60ms' },
  { x: -68, y: -12, c: '#a855f7', d: '100ms' },
  { x: 68, y: -10, c: '#eab308', d: '140ms' },
];

export function StepWizard({ className = '' }: { className?: string }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [values, setValues] = useState(['', '', '']);
  const [done, setDone] = useState(false);

  const progress = done ? 100 : ((step + 1) / STEPS.length) * 100;

  return (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-50/70 p-6 ${className}`}>
      <style>{`
        @keyframes sw-in-r { from { opacity: 0; transform: translateX(22px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes sw-in-l { from { opacity: 0; transform: translateX(-22px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes sw-pop { 0% { transform: scale(0.4); opacity: 0; } 70% { transform: scale(1.12); } 100% { transform: scale(1); opacity: 1; } }
        @keyframes sw-draw { from { stroke-dashoffset: 32; } to { stroke-dashoffset: 0; } }
        @keyframes sw-confetti { 0% { transform: translate(0, 0) scale(0); opacity: 1; } 100% { transform: translate(var(--cx), var(--cy)) scale(1.1); opacity: 0; } }
      `}</style>
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
        <div className="flex items-center justify-between gap-3">
          {STEPS.map((_, i) => (
            <div key={i} className="flex flex-1 items-center gap-2">
              <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-all duration-300 ${done || i < step ? 'bg-emerald-500 text-white scale-105' : i === step ? 'bg-indigo-600 text-white ring-4 ring-indigo-100' : 'bg-slate-100 text-slate-400'}`}>
                {done || i < step ? '✓' : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full bg-indigo-600 transition-all duration-500" style={{ width: done || i < step ? '100%' : '0%' }} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
        </div>

        {done ? (
          <div className="relative py-8 text-center">
            <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
              {CONFETTI.map((c, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: c.c,
                    ['--cx' as string]: `${c.x}px`,
                    ['--cy' as string]: `${c.y}px`,
                    animation: `sw-confetti 750ms cubic-bezier(0.22,1,0.36,1) ${c.d} forwards`,
                  }}
                  className="pointer-events-none absolute h-2.5 w-2.5 rounded-full"
                />
              ))}
              <div style={{ animation: 'sw-pop 420ms cubic-bezier(0.22,1,0.36,1)' }} className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
                <svg className="h-7 w-7 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 13l4 4L19 7" strokeDasharray="32" style={{ animation: 'sw-draw 420ms ease-out 180ms both' }} />
                </svg>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Workspace ready</h3>
            <p className="mt-1 text-xs text-slate-500">{values[0] || 'your-team'} is live and configured.</p>
            <button type="button" onClick={() => { setDone(false); setStep(0); }} className="mt-5 rounded-lg border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
              Replay wizard
            </button>
          </div>
        ) : (
          <div key={step} style={{ animation: `${dir === 1 ? 'sw-in-r' : 'sw-in-l'} 320ms cubic-bezier(0.22,1,0.36,1)` }} className="mt-5">
            <span className="font-mono text-[11px] font-medium text-indigo-600">Step {step + 1} of {STEPS.length}</span>
            <h3 className="mt-1 text-lg font-bold text-slate-900">{STEPS[step].title}</h3>
            <p className="mt-1 text-xs text-slate-500">{STEPS[step].hint}</p>
            <input
              type="text"
              value={values[step]}
              onChange={(e) => {
                const next = [...values];
                next[step] = e.target.value;
                setValues(next);
              }}
              placeholder={STEPS[step].placeholder}
              className="mt-4 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            <div className="mt-5 flex justify-between">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => { setDir(-1); setStep((s) => s - 1); }}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:text-slate-800 disabled:opacity-40"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  setDir(1);
                  if (step === STEPS.length - 1) setDone(true);
                  else setStep((s) => s + 1);
                }}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:scale-[1.03] hover:bg-indigo-700 active:scale-95"
              >
                {step === STEPS.length - 1 ? 'Finish' : 'Continue'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
