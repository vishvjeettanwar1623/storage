'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';

type Status = 'todo' | 'doing' | 'done';
interface Task { id: number; title: string; status: Status; tilt: number; paper: string; pin: string; }

const COLS: { id: Status; label: string }[] = [
  { id: 'todo', label: 'BACKLOG' },
  { id: 'doing', label: 'ON DESK' },
  { id: 'done', label: 'SHIPPED' },
];

const PAPERS = ['bg-[#fef3c7]', 'bg-[#e0f2fe]', 'bg-[#fce7f3]', 'bg-[#dcfce7]'];
const PINS = ['bg-rose-500', 'bg-sky-600', 'bg-amber-600', 'bg-emerald-600'];

const SEED: Task[] = [
  { id: 1, title: 'Refine focus rings', status: 'todo', tilt: -2.2, paper: PAPERS[0], pin: PINS[0] },
  { id: 2, title: 'Audit mobile drawer', status: 'doing', tilt: 1.8, paper: PAPERS[1], pin: PINS[1] },
  { id: 3, title: 'Keyboard shortcuts', status: 'todo', tilt: 1.4, paper: PAPERS[2], pin: PINS[2] },
  { id: 4, title: 'Ship catalog filter', status: 'done', tilt: -1.6, paper: PAPERS[3], pin: PINS[3] },
];

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>(SEED);
  const [draft, setDraft] = useState('');

  const move = (id: number, dir: -1 | 1) => {
    const order: Status[] = ['todo', 'doing', 'done'];
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const ni = Math.min(2, Math.max(0, order.indexOf(t.status) + dir));
        return { ...t, status: order[ni], tilt: ((t.id + ni) % 2 === 0 ? -1 : 1) * (1.2 + (t.id % 3) * 0.6) };
      }),
    );
  };

  const add = () => {
    const title = draft.trim();
    if (!title) return;
    const i = tasks.length;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title, status: 'todo', tilt: (i % 2 ? 1 : -1) * 2, paper: PAPERS[i % PAPERS.length], pin: PINS[i % PINS.length] },
    ]);
    setDraft('');
  };

  return (
    <div className="flex w-full max-w-[820px] flex-col gap-5">
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') add(); }}
          placeholder="Pin a note to the board..."
          aria-label="New pinned note"
          className="flex-1 rounded-md border border-amber-900/30 bg-[#fffdf7] px-3 py-2 font-mono text-xs text-stone-800 shadow-inner outline-none"
        />
        <button
          type="button"
          onClick={add}
          className="flex items-center gap-1 rounded-md bg-amber-900 px-4 py-2 font-mono text-xs font-bold text-amber-50 uppercase shadow hover:bg-amber-800"
        >
          <Plus className="h-3.5 w-3.5" />
          Pin
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border-4 border-amber-950/60 bg-[radial-gradient(#854d0e22_1px,transparent_1px)] bg-[#c9a171] p-4 shadow-inner [background-size:10px_10px] md:grid-cols-3">
        {COLS.map((col, colIdx) => {
          const items = tasks.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="flex min-h-[190px] flex-col items-center gap-4">
              {/* Masking tape header */}
              <div className="-rotate-1 bg-[#f5efe0]/90 px-4 py-1 font-mono text-[10px] font-bold tracking-widest text-stone-700 shadow-sm">
                {col.label} ({items.length})
              </div>
              <div className="flex w-full flex-col gap-4 px-1">
                {items.map((task) => (
                  <div
                    key={task.id}
                    style={{ transform: `rotate(${task.tilt}deg)` }}
                    className={`${task.paper} relative rounded-sm px-3.5 pt-5 pb-3 text-stone-800 shadow-[0_8px_14px_rgba(40,20,0,0.22)] transition-transform hover:z-10 hover:rotate-0 hover:scale-[1.03]`}
                  >
                    {/* Thumbtack */}
                    <span className={`absolute top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full ${task.pin} shadow-[0_2px_3px_rgba(0,0,0,0.4)] ring-1 ring-white/40`} />
                    <p className="text-xs font-bold leading-snug">{task.title}</p>
                    <div className="mt-3 flex justify-end gap-1">
                      <button
                        type="button"
                        disabled={colIdx === 0}
                        onClick={() => move(task.id, -1)}
                        aria-label={`Move ${task.title} left`}
                        className="rounded bg-black/5 p-1 hover:bg-black/15 disabled:opacity-20"
                      >
                        <ArrowLeft className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={colIdx === 2}
                        onClick={() => move(task.id, 1)}
                        aria-label={`Move ${task.title} right`}
                        className="rounded bg-black/5 p-1 hover:bg-black/15 disabled:opacity-20"
                      >
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
