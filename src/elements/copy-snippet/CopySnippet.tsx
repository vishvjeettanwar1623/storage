'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const COMMANDS = {
  npm: 'npm i lucide-react',
  pnpm: 'pnpm add lucide-react',
  yarn: 'yarn add lucide-react',
  bun: 'bun add lucide-react',
} as const;
type Manager = keyof typeof COMMANDS;

export function CopySnippet() {
  const [pm, setPm] = useState<Manager>('npm');
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard?.writeText(COMMANDS[pm]);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex w-full max-w-[540px] flex-col overflow-hidden rounded-xl border border-zinc-700 bg-[#18191e] text-zinc-100 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
      {/* Perforated top strip */}
      <div className="flex items-center justify-between border-b border-dashed border-zinc-600 bg-zinc-900 px-4 py-2">
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-zinc-950 ring-1 ring-zinc-700" />
          ))}
        </div>
        <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-500">CARD 80-COL</span>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex gap-1">
            {(Object.keys(COMMANDS) as Manager[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setPm(k)}
                className={`rounded-sm px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                  pm === k ? 'bg-amber-400 text-zinc-950' : 'bg-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
          <code className="font-mono text-base font-semibold tracking-tight text-amber-200">
            <span className="mr-2 text-zinc-500">&gt;</span>
            {COMMANDS[pm]}
          </code>
        </div>

        {/* Tear-off stub copy button */}
        <button
          type="button"
          onClick={copy}
          className="flex items-center justify-center gap-2 rounded-lg border-l-2 border-dashed border-zinc-600 bg-zinc-800/80 px-4 py-3 font-mono text-xs font-bold text-white uppercase transition-colors hover:bg-amber-400 hover:text-zinc-950"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Tear'}
        </button>
      </div>
    </div>
  );
}
