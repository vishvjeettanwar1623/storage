'use client';
import { useState, type PointerEvent } from 'react';

const DECK = [
  { id: 1, title: 'Kyoto Mist', tag: 'Editorial', subtitle: 'Muted sage, paper grain, serif rhythm', tone: 'from-emerald-600 via-teal-700 to-teal-950' },
  { id: 2, title: 'Solaris UI', tag: 'Design System', subtitle: 'Warm amber accents & crisp hairlines', tone: 'from-amber-500 via-orange-600 to-rose-900' },
  { id: 3, title: 'Cobalt Mono', tag: 'Typography', subtitle: 'Technical grid, high-contrast ink', tone: 'from-blue-600 via-indigo-700 to-slate-950' },
  { id: 4, title: 'Velvet Noise', tag: 'Motion', subtitle: 'Elastic springs & soft optical glow', tone: 'from-rose-500 via-fuchsia-600 to-purple-950' },
  { id: 5, title: 'Nordic Glass', tag: 'Surfaces', subtitle: 'Frosted depth, cool skylight reflections', tone: 'from-cyan-500 via-sky-700 to-slate-950' },
];

type Decision = 'like' | 'pass';

interface Burst {
  id: number;
  dir: Decision;
}

export function SwipeCards({ className = '' }: { className?: string }) {
  const [cursor, setCursor] = useState(0);
  const [drag, setDrag] = useState({ x: 0, y: 0, down: false });
  const [start, setStart] = useState({ x: 0, y: 0 });
  const [exiting, setExiting] = useState<Decision | null>(null);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [history, setHistory] = useState<{ idx: number; dir: Decision }[]>([]);
  const [likedCount, setLikedCount] = useState(0);

  const visible = [0, 1, 2, 3].map((offset) => ({
    card: DECK[(cursor + offset) % DECK.length],
    key: cursor + offset,
    pos: offset,
  }));

  const trigger = (dir: Decision) => {
    if (exiting) return;
    setExiting(dir);
    setDrag({ x: 0, y: 0, down: false });
    const burstId = Date.now() + Math.random();
    setBursts((b) => [...b.slice(-4), { id: burstId, dir }]);
    if (dir === 'like') setLikedCount((c) => c + 1);
    setHistory((h) => [...h, { idx: cursor, dir }]);

    window.setTimeout(() => {
      setCursor((c) => c + 1);
      setExiting(null);
    }, 340);
    window.setTimeout(() => {
      setBursts((b) => b.filter((item) => item.id !== burstId));
    }, 760);
  };

  const undo = () => {
    if (history.length === 0 || exiting) return;
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    if (last.dir === 'like') setLikedCount((c) => Math.max(0, c - 1));
    setCursor(last.idx);
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (exiting) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setStart({ x: e.clientX, y: e.clientY });
    setDrag({ x: 0, y: 0, down: true });
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.down || exiting) return;
    setDrag({ x: e.clientX - start.x, y: (e.clientY - start.y) * 0.28, down: true });
  };

  const onUp = () => {
    if (!drag.down || exiting) return;
    if (drag.x > 80) trigger('like');
    else if (drag.x < -80) trigger('pass');
    else setDrag({ x: 0, y: 0, down: false });
  };

  const likeStrength = exiting === 'like' ? 1 : Math.min(1, Math.max(0, drag.x / 100));
  const passStrength = exiting === 'pass' ? 1 : Math.min(1, Math.max(0, -drag.x / 100));

  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center gap-6 overflow-hidden bg-gradient-to-br from-stone-100 via-[#f6f4ef] to-stone-200 p-6 ${className}`}>
      <style>{`
        @keyframes sc-burst {
          0% { transform: translate(-50%, 0) scale(0.5); opacity: 0; }
          25% { opacity: 1; transform: translate(-50%, -26px) scale(1.25); }
          100% { transform: translate(-50%, -88px) scale(0.9); opacity: 0; }
        }
        @keyframes sc-stamp {
          0% { transform: scale(1.45) rotate(-14deg); opacity: 0.4; }
          100% { transform: scale(1) rotate(-10deg); opacity: 1; }
        }
      `}</style>

      {/* Ambient radial glow reflecting live drag/exit decision */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: Math.max(likeStrength, passStrength) * 0.42,
          background:
            likeStrength >= passStrength
              ? 'radial-gradient(circle at 75% 50%, rgba(16,185,129,0.45), transparent 60%)'
              : 'radial-gradient(circle at 25% 50%, rgba(244,63,94,0.45), transparent 60%)',
        }}
      />

      {/* Floating burst reactions */}
      {bursts.map((b) => (
        <div
          key={b.id}
          style={{ animation: 'sc-burst 750ms cubic-bezier(0.22,1,0.36,1) forwards' }}
          className={`pointer-events-none absolute top-16 left-1/2 z-40 rounded-full px-3.5 py-1.5 text-sm font-bold text-white shadow-xl ${
            b.dir === 'like' ? 'bg-emerald-500' : 'bg-rose-500'
          }`}
        >
          {b.dir === 'like' ? '♥ Saved' : '✕ Skipped'}
        </div>
      ))}

      {/* Card Stack */}
      <div className="relative h-80 w-64 select-none">
        {visible.reverse().map(({ card, key, pos }) => {
          const isTop = pos === 0;
          const promoted = exiting ? Math.max(0, pos - 1) : pos;

          let tx = 0;
          let ty = promoted * 12;
          let rot = promoted === 0 ? 0 : (promoted % 2 === 0 ? 1 : -1) * promoted * 2.8;
          let scale = 1 - promoted * 0.055;
          let opacity = promoted >= 3 ? 0 : 1 - promoted * 0.14;

          if (isTop && exiting === 'like') {
            tx = 340;
            ty = -36;
            rot = 26;
            scale = 0.94;
            opacity = 0;
          } else if (isTop && exiting === 'pass') {
            tx = -340;
            ty = -36;
            rot = -26;
            scale = 0.94;
            opacity = 0;
          } else if (isTop && drag.down) {
            tx = drag.x;
            ty = drag.y;
            rot = drag.x * 0.095;
            scale = 1.02;
            opacity = 1;
          }

          return (
            <div
              key={key}
              onPointerDown={isTop ? onDown : undefined}
              onPointerMove={isTop ? onMove : undefined}
              onPointerUp={isTop ? onUp : undefined}
              onPointerCancel={isTop ? onUp : undefined}
              style={{
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale})`,
                opacity,
                transition:
                  isTop && drag.down
                    ? 'none'
                    : isTop && exiting
                      ? 'transform 340ms cubic-bezier(0.32,0,0.67,0), opacity 300ms ease-out'
                      : 'transform 380ms cubic-bezier(0.22,1,0.36,1), opacity 300ms ease',
                zIndex: 20 - pos,
              }}
              className={`absolute inset-0 flex cursor-grab flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${card.tone} p-5 text-white shadow-[0_22px_45px_rgba(15,23,42,0.28)] ring-1 ring-white/20 active:cursor-grabbing`}
            >
              {/* Soft inner sheen */}
              <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-white/15 blur-2xl" />

              {/* Top row + animated LIKE / PASS stamps */}
              <div className="relative flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md">
                  {card.tag}
                </span>
                <span className="font-mono text-[10px] text-white/60 tabular-nums">
                  {((cursor + pos) % DECK.length) + 1}/{DECK.length}
                </span>
              </div>

              {isTop && likeStrength > 0.08 && (
                <div
                  style={{
                    opacity: likeStrength,
                    animation: exiting === 'like' ? 'sc-stamp 200ms cubic-bezier(0.22,1,0.36,1)' : undefined,
                  }}
                  className="pointer-events-none absolute top-14 left-4 -rotate-12 rounded-lg border-[3px] border-emerald-300 bg-emerald-500/20 px-3 py-1 text-base font-black tracking-widest text-emerald-200 shadow-lg backdrop-blur-sm"
                >
                  LIKE
                </div>
              )}

              {isTop && passStrength > 0.08 && (
                <div
                  style={{
                    opacity: passStrength,
                    animation: exiting === 'pass' ? 'sc-stamp 200ms cubic-bezier(0.22,1,0.36,1)' : undefined,
                  }}
                  className="pointer-events-none absolute top-14 right-4 rotate-12 rounded-lg border-[3px] border-rose-300 bg-rose-500/20 px-3 py-1 text-base font-black tracking-widest text-rose-200 shadow-lg backdrop-blur-sm"
                >
                  PASS
                </div>
              )}

              <div className="relative">
                <p className="text-2xl font-bold tracking-tight">{card.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">{card.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="relative z-30 flex items-center gap-3">
        <button
          type="button"
          onClick={() => trigger('pass')}
          className="flex h-11 items-center gap-1.5 rounded-full border border-rose-200 bg-white px-5 text-xs font-bold text-rose-600 shadow-sm transition hover:scale-105 hover:bg-rose-50 active:scale-95"
        >
          <span>✕</span>
          <span>Pass</span>
        </button>
        <button
          type="button"
          onClick={undo}
          disabled={history.length === 0}
          className="flex h-10 items-center rounded-full border border-stone-200 bg-white/80 px-3.5 text-xs font-semibold text-stone-600 transition hover:bg-white disabled:opacity-35"
        >
          ↺ Undo
        </button>
        <button
          type="button"
          onClick={() => trigger('like')}
          className="flex h-11 items-center gap-1.5 rounded-full bg-emerald-600 px-5 text-xs font-bold text-white shadow-md transition hover:scale-105 hover:bg-emerald-700 active:scale-95"
        >
          <span>♥</span>
          <span>Like</span>
        </button>
      </div>
      <span className="relative z-30 font-mono text-[10px] tracking-wider text-stone-500 uppercase tabular-nums">
        Infinite loop · {likedCount} saved
      </span>
    </div>
  );
}
