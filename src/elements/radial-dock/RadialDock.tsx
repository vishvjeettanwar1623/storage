'use client';

import { useState } from 'react';
import { Bookmark, Layers, Mail, Plus, Share2, Sparkles } from 'lucide-react';

const ACTIONS = [
  { id: 'ai', label: 'Compose', icon: Sparkles, deg: -152 },
  { id: 'share', label: 'Share', icon: Share2, deg: -121 },
  { id: 'layers', label: 'Layers', icon: Layers, deg: -90 },
  { id: 'save', label: 'Bookmark', icon: Bookmark, deg: -59 },
  { id: 'mail', label: 'Email', icon: Mail, deg: -28 },
];

export function RadialDock() {
  const [open, setOpen] = useState(true);
  const [hovered, setHovered] = useState<string | null>(null);
  const [picked, setPicked] = useState<string>('Layers');

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex h-64 w-80 items-end justify-center pb-8">
        {ACTIONS.map((a, i) => {
          const rad = (a.deg * Math.PI) / 180;
          const dist = open ? 110 : 0;
          const tx = Math.cos(rad) * dist;
          const ty = Math.sin(rad) * dist;
          const Icon = a.icon;
          const isHot = hovered === a.label;
          const delay = open ? i * 42 : (ACTIONS.length - 1 - i) * 32;
          const easing = open
            ? 'cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'cubic-bezier(0.4, 0, 1, 1)';

          return (
            <button
              key={a.id}
              type="button"
              aria-label={a.label}
              tabIndex={open ? 0 : -1}
              onMouseEnter={() => setHovered(a.label)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setPicked(a.label)}
              style={{
                transform: `translate3d(${tx}px, ${ty}px, 0) scale(${open ? (isHot ? 1.14 : 1) : 0.25}) rotate(${open ? 0 : -45}deg)`,
                opacity: open ? 1 : 0,
                pointerEvents: open ? 'auto' : 'none',
                transition: `transform ${open ? 380 : 220}ms ${easing} ${delay}ms, opacity ${open ? 220 : 160}ms ease ${delay}ms, background-color 150ms ease, border-color 150ms ease, color 150ms ease`,
              }}
              className={`absolute bottom-10 flex h-11 w-11 items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(0,0,0,0.1)] ${
                isHot
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
              }`}
            >
              <Icon className="h-4 w-4" />
            </button>
          );
        })}

        {/* Floating label pill */}
        <div
          className={`pointer-events-none absolute bottom-28 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-800 shadow-sm transition-all duration-200 ${
            open && hovered ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0'
          }`}
        >
          {hovered ?? picked}
        </div>

        {/* Solid obsidian primary trigger */}
        <button
          type="button"
          onClick={() => { setOpen((o) => !o); setHovered(null); }}
          aria-expanded={open}
          aria-label="Toggle quick actions"
          style={{
            transition: 'transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms ease',
          }}
          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:scale-105 active:scale-95 ${
            open ? 'rotate-45' : 'rotate-0'
          }`}
        >
          <Plus className="h-6 w-6" />
        </button>
      </div>

      <span className="text-xs text-zinc-500">
        Selected: <span className="font-medium text-zinc-900">{picked}</span>
      </span>
    </div>
  );
}
