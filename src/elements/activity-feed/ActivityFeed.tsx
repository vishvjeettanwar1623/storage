'use client';

import { useState } from 'react';
import { Printer } from 'lucide-react';

type Kind = 'all' | 'deploy' | 'code' | 'alert';

interface EventItem {
  id: number;
  kind: Exclude<Kind, 'all'>;
  title: string;
  time: string;
  code: string;
}

const SEED: EventItem[] = [
  { id: 1, kind: 'deploy', title: 'PROD BUILD #418 LIVE', time: '21:14', code: 'OK' },
  { id: 2, kind: 'code', title: 'NAV MOTION TOKENS UPDATED', time: '21:02', code: 'CHG' },
  { id: 3, kind: 'alert', title: 'LIGHTHOUSE SCORE 99', time: '20:41', code: '99' },
  { id: 4, kind: 'deploy', title: 'PREVIEW BRANCH SYNCED', time: '19:18', code: 'OK' },
];

export function ActivityFeed() {
  const [filter, setFilter] = useState<Kind>('all');
  const [events, setEvents] = useState<EventItem[]>(SEED);

  const printNext = () => {
    const n = 419 + events.length - SEED.length;
    setEvents((prev) => [
      { id: Date.now(), kind: 'deploy', title: `SNAPSHOT #${n} PRINTED`, time: 'NOW', code: 'NEW' },
      ...prev,
    ]);
  };

  const shown = filter === 'all' ? events : events.filter((e) => e.kind === filter);

  return (
    <div className="flex w-full max-w-[400px] flex-col items-center">
      {/* Printer Head */}
      <div className="relative z-10 flex w-full items-center justify-between rounded-t-2xl border border-zinc-700 bg-zinc-900 px-5 py-3.5 text-zinc-100 shadow-xl">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="font-mono text-[11px] font-semibold tracking-widest uppercase">Log Printer</span>
        </div>
        <button
          type="button"
          onClick={printNext}
          className="flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 font-mono text-[10px] font-bold text-zinc-900 uppercase transition-transform active:scale-95 hover:bg-emerald-300"
        >
          <Printer className="h-3 w-3" />
          Feed
        </button>
      </div>

      {/* Paper Slot */}
      <div className="h-2.5 w-[92%] bg-black shadow-inner" />

      {/* Thermal Receipt Paper */}
      <div
        className="relative -mt-1 w-[86%] bg-[#faf6ee] px-5 pt-4 pb-8 text-zinc-800 shadow-[0_24px_40px_rgba(0,0,0,0.35)]"
        style={{
          clipPath:
            'polygon(0 0, 100% 0, 100% calc(100% - 10px), 95% 100%, 90% calc(100% - 10px), 85% 100%, 80% calc(100% - 10px), 75% 100%, 70% calc(100% - 10px), 65% 100%, 60% calc(100% - 10px), 55% 100%, 50% calc(100% - 10px), 45% 100%, 40% calc(100% - 10px), 35% 100%, 30% calc(100% - 10px), 25% 100%, 20% calc(100% - 10px), 15% 100%, 10% calc(100% - 10px), 5% 100%, 0 calc(100% - 10px))',
        }}
      >
        <div className="mb-3 flex justify-center gap-1.5 border-b border-dashed border-zinc-400 pb-3">
          {(['all', 'deploy', 'code', 'alert'] as Kind[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase transition-colors ${
                filter === tab ? 'bg-zinc-900 text-[#faf6ee]' : 'text-zinc-500 hover:bg-zinc-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <ul className="max-h-[240px] space-y-2.5 overflow-y-auto pr-1 font-mono text-[11px]">
          {shown.map((item) => (
            <li key={item.id} className="flex items-baseline justify-between gap-2 border-b border-dotted border-zinc-300 pb-2">
              <div className="min-w-0">
                <span className="mr-2 text-zinc-400">{item.time}</span>
                <span className="font-semibold text-zinc-900">{item.title}</span>
              </div>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold ${
                  item.code === 'NEW'
                    ? 'bg-emerald-600 text-white'
                    : item.code === '99'
                      ? 'bg-amber-500 text-white'
                      : 'bg-zinc-200 text-zinc-700'
                }`}
              >
                {item.code}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 text-center font-mono text-[9px] tracking-[0.25em] text-zinc-400 uppercase">
          *** END OF TAPE ***
        </div>
      </div>
    </div>
  );
}
