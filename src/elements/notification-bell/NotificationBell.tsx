'use client';
import { useState } from 'react';

const SEED = [
  { id: 1, text: 'Build #402 deployed to production', time: '2m ago', read: false },
  { id: 2, text: 'Maya commented on Header tokens', time: '18m ago', read: false },
  { id: 3, text: 'New weekly usage digest is ready', time: '3h ago', read: true },
];

export function NotificationBell({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(true);
  const [items, setItems] = useState(SEED);
  const [ringKey, setRingKey] = useState(1);
  const unread = items.filter((i) => !i.read).length;

  const pushAlert = () => {
    const id = Date.now();
    setItems((prev) => [{ id, text: 'New component starred by community', time: 'Just now', read: false }, ...prev.slice(0, 3)]);
    setRingKey((k) => k + 1);
    setOpen(true);
  };

  return (
    <div className={`flex h-full w-full flex-col items-center justify-center gap-4 bg-zinc-100 p-6 ${className}`}>
      <style>{`
        @keyframes nb-ring {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(18deg); }
          30% { transform: rotate(-16deg); }
          45% { transform: rotate(12deg); }
          60% { transform: rotate(-8deg); }
          75% { transform: rotate(4deg); }
        }
        @keyframes nb-slide { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="relative flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 shadow-md transition hover:scale-105"
          aria-label="Toggle notifications"
        >
          <svg
            key={ringKey}
            style={{ animation: 'nb-ring 700ms ease-in-out', transformOrigin: 'top center' }}
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow">
              <span className="absolute inset-0 animate-ping rounded-full bg-rose-400 opacity-75" />
              <span className="relative">{unread}</span>
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={pushAlert}
          className="rounded-full bg-zinc-900 px-3.5 py-2 text-[11px] font-semibold text-white transition hover:scale-105 active:scale-95"
        >
          + Simulate alert
        </button>
      </div>

      {open && (
        <div
          style={{ animation: 'nb-slide 260ms cubic-bezier(0.22,1,0.36,1)' }}
          className="w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
            <span className="text-xs font-bold text-zinc-900">Notifications</span>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.map((i) => ({ ...i, read: true })))}
              className="text-[11px] font-semibold text-indigo-600 hover:underline"
            >
              Mark all read
            </button>
          </div>
          <ul className="divide-y divide-zinc-100">
            {items.map((item) => (
              <li
                key={item.id}
                style={{ animation: 'nb-slide 260ms cubic-bezier(0.22,1,0.36,1)' }}
                className={`flex items-start gap-3 px-4 py-3 transition-all duration-300 ${item.read ? 'opacity-55' : 'bg-indigo-50/50'}`}
              >
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.read ? 'bg-zinc-300' : 'bg-indigo-500'}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-zinc-800">{item.text}</p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
