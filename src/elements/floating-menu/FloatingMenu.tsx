'use client';
import { useState } from 'react';

const ACTIONS = [
  {
    id: 'share',
    label: 'Share link',
    angle: 180,
    path: 'M15 8a3 3 0 1 0-2.8-4 M15 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M9 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0z M8.6 10.5l3.8-2.2 M8.6 13.5l3.8 2.2',
  },
  {
    id: 'copy',
    label: 'Copy snippet',
    angle: 135,
    path: 'M9 9h10v10H9z M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  },
  {
    id: 'bookmark',
    label: 'Bookmark',
    angle: 90,
    path: 'M6 4h12v16l-6-4-6 4V4z',
  },
];

export function FloatingMenu({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(true);
  const [lastAction, setLastAction] = useState('Ready');

  return (
    <div className={`relative flex h-full min-h-[340px] w-full flex-col justify-between bg-[#eef0f3] p-8 text-[#14161a] ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#14161a]">Quick actions</span>
        <span className="rounded-full border border-[#d4d8df] bg-white px-3 py-1 text-xs font-medium text-[#4a4f5a] shadow-[0_2px_6px_rgba(20,22,26,0.05)]">
          {lastAction}
        </span>
      </div>

      <div className="flex justify-end">
        <div className="relative h-14 w-14">
          {ACTIONS.map((action, i) => {
            const rad = (action.angle * Math.PI) / 180;
            const radius = open ? 86 : 0;
            const tx = Math.cos(rad) * radius;
            const ty = -Math.sin(rad) * radius;
            return (
              <div
                key={action.id}
                style={{
                  transform: `translate3d(${tx}px, ${ty}px, 0) scale(${open ? 1 : 0.72})`,
                  opacity: open ? 1 : 0,
                  transition: open
                    ? `transform 360ms cubic-bezier(0.16,1,0.3,1) ${i * 45}ms, opacity 240ms ease ${i * 45}ms`
                    : 'transform 200ms cubic-bezier(0.4,0,1,1), opacity 160ms ease',
                }}
                className={`group absolute inset-0 flex items-center justify-center ${
                  open ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-[#14161a] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                  {action.label}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLastAction(action.label);
                    setOpen(false);
                  }}
                  aria-label={action.label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4d8df] bg-white text-[#14161a] shadow-[0_8px_20px_rgba(20,22,26,0.12)] transition-colors duration-150 hover:bg-[#14161a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a]"
                >
                  <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={action.path} />
                  </svg>
                </button>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close quick actions' : 'Open quick actions'}
            className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#14161a] text-white shadow-[0_12px_28px_rgba(20,22,26,0.28)] transition-colors duration-150 hover:bg-[#262a33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a]"
          >
            <svg
              style={{
                transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
                transition: 'transform 280ms cubic-bezier(0.16,1,0.3,1)',
              }}
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
