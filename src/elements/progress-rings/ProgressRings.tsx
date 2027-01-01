'use client';
import { useState } from 'react';

const METRICS = [
  { key: 'design', label: 'Design review', color: '#c44536', r: 74 },
  { key: 'build', label: 'Build checks', color: '#1d6f8a', r: 56 },
  { key: 'docs', label: 'Documentation', color: '#2f6e4e', r: 38 },
] as const;

type MetricKey = (typeof METRICS)[number]['key'];

export function ProgressRings({ className = '' }: { className?: string }) {
  const [values, setValues] = useState<Record<MetricKey, number>>({
    design: 82,
    build: 68,
    docs: 94,
  });
  const [selected, setSelected] = useState<MetricKey>('design');

  const active = METRICS.find((m) => m.key === selected)!;

  return (
    <div className={`flex h-full min-h-[340px] w-full items-center justify-center bg-[#f4f3ef] p-6 text-[#1a1917] ${className}`}>
      <div className="flex w-full max-w-xl flex-col items-center gap-8 rounded-2xl border border-[#dfdcd3] bg-white p-6 shadow-[0_18px_40px_rgba(26,25,23,0.06)] sm:flex-row sm:p-8">
        <div className="relative flex h-48 w-48 shrink-0 items-center justify-center">
          <svg className="h-48 w-48 -rotate-90" viewBox="0 0 180 180">
            {METRICS.map((metric) => {
              const circumference = 2 * Math.PI * metric.r;
              const isFocus = selected === metric.key;
              const offset = circumference * (1 - values[metric.key] / 100);
              return (
                <g
                  key={metric.key}
                  onClick={() => setSelected(metric.key)}
                  className="cursor-pointer"
                  style={{
                    opacity: isFocus ? 1 : 0.38,
                    transition: 'opacity 220ms ease',
                  }}
                >
                  <circle
                    cx="90"
                    cy="90"
                    r={metric.r}
                    fill="none"
                    stroke="#ece9e0"
                    strokeWidth={isFocus ? 11 : 8}
                    style={{ transition: 'stroke-width 220ms cubic-bezier(0.16,1,0.3,1)' }}
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r={metric.r}
                    fill="none"
                    stroke={metric.color}
                    strokeWidth={isFocus ? 11 : 8}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{
                      transition: 'stroke-dashoffset 480ms cubic-bezier(0.16,1,0.3,1), stroke-width 220ms cubic-bezier(0.16,1,0.3,1)',
                    }}
                  />
                </g>
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold tracking-tight text-[#1a1917] tabular-nums">
              {values[active.key]}%
            </span>
            <span className="mt-0.5 text-[11px] text-[#6b685f]">{active.label}</span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-4">
          {METRICS.map((metric) => {
            const isFocus = selected === metric.key;
            return (
              <div
                key={metric.key}
                onClick={() => setSelected(metric.key)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2.5 transition-colors duration-150 ${
                  isFocus ? 'border-[#c9c5ba] bg-[#f8f7f3]' : 'border-transparent hover:bg-[#faf9f6]'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-[#1a1917]">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: metric.color }} />
                    {metric.label}
                  </span>
                  <span className="font-mono text-[#524f47] tabular-nums">{values[metric.key]}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={values[metric.key]}
                  onChange={(e) => {
                    setSelected(metric.key);
                    setValues((prev) => ({ ...prev, [metric.key]: Number(e.target.value) }));
                  }}
                  aria-label={`${metric.label} progress`}
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#e3e0d7] accent-[#1a1917]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
