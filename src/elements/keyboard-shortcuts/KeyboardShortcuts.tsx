'use client';
import { useEffect, useState } from 'react';

const SHORTCUTS = [
  { id: 'K', keys: ['⌘', 'K'], label: 'Open command menu', result: 'Command menu opened' },
  { id: 'P', keys: ['⌘', 'P'], label: 'Jump to component', result: 'Quick switcher ready' },
  { id: 'B', keys: ['⌘', 'B'], label: 'Toggle sidebar rail', result: 'Sidebar rail toggled' },
  { id: '/', keys: ['/'], label: 'Focus search field', result: 'Search input focused' },
  { id: 'Escape', keys: ['Esc'], label: 'Dismiss active panel', result: 'Panel dismissed' },
];

export function KeyboardShortcuts({ className = '' }: { className?: string }) {
  const [activeId, setActiveId] = useState<string>('K');
  const [pressedId, setPressedId] = useState<string | null>(null);

  const trigger = (id: string) => {
    setActiveId(id);
    setPressedId(id);
    window.setTimeout(() => setPressedId((cur) => (cur === id ? null : cur)), 160);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key === 'Escape' ? 'Escape' : e.key.toUpperCase();
      if (SHORTCUTS.some((s) => s.id === k)) {
        trigger(k);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const current = SHORTCUTS.find((s) => s.id === activeId) ?? SHORTCUTS[0];

  return (
    <div className={`flex h-full min-h-[340px] w-full items-center justify-center bg-[#f2f1ed] p-6 text-[#171714] ${className}`}>
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#d8d5cc] bg-[#faf9f6] shadow-[0_18px_42px_rgba(23,23,20,0.08)]">
        <div className="flex items-center justify-between border-b border-[#e5e2d9] px-5 py-3.5">
          <span className="text-sm font-semibold tracking-tight text-[#171714]">
            Keyboard shortcuts
          </span>
          <span className="text-xs text-[#6b685f]">
            Press or click
          </span>
        </div>

        <ul className="divide-y divide-[#ece9e0]">
          {SHORTCUTS.map((item) => {
            const isSelected = activeId === item.id;
            const isPressed = pressedId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => trigger(item.id)}
                  className={`flex w-full items-center justify-between px-5 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#171714] ${
                    isSelected ? 'bg-[#efede6]' : 'hover:bg-[#f4f2ec]'
                  }`}
                >
                  <span className={`text-sm ${isSelected ? 'font-medium text-[#171714]' : 'text-[#4f4c45]'}`}>
                    {item.label}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {item.keys.map((cap) => (
                      <kbd
                        key={cap}
                        style={{
                          transform: isPressed ? 'translateY(2px)' : 'translateY(0)',
                          boxShadow: isPressed
                            ? '0 0 0 #c9c5ba, inset 0 1px 0 rgba(255,255,255,0.7)'
                            : '0 2px 0 #c9c5ba, 0 3px 6px rgba(23,23,20,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
                          transition: 'transform 110ms cubic-bezier(0.16,1,0.3,1), box-shadow 110ms cubic-bezier(0.16,1,0.3,1)',
                        }}
                        className={`inline-flex min-w-[26px] items-center justify-center rounded-md border px-2 py-1 font-mono text-[11px] font-medium ${
                          isSelected
                            ? 'border-[#171714]/30 bg-white text-[#171714]'
                            : 'border-[#d6d3c9] bg-[#f7f6f2] text-[#4f4c45]'
                        }`}
                      >
                        {cap}
                      </kbd>
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-[#e5e2d9] bg-[#f4f2ec] px-5 py-2.5 text-xs">
          <span className="font-medium text-[#171714] transition-opacity duration-200">
            {current.result}
          </span>
          <span className="font-mono text-[11px] text-[#6b685f]">
            {current.keys.join(' + ')}
          </span>
        </div>
      </div>
    </div>
  );
}
