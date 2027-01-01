'use client';
import { useState } from 'react';

const SWITCHES = ['Motion', 'Sounds', 'Haptics'];

export function IsometricSwitch({ className = '' }: { className?: string }) {
  const [on, setOn] = useState<Record<string, boolean>>({ Motion: true, Sounds: false, Haptics: true });

  return (
    <div className={`flex h-full min-h-[340px] w-full items-center justify-center bg-[#e9e8e3] p-6 [perspective:900px] ${className}`}>
      <div
        style={{ transform: 'rotateX(28deg) rotateZ(-8deg)' }}
        className="flex gap-4 rounded-3xl border border-[#cfccc2] bg-[#f7f6f2] p-6 shadow-[0_24px_48px_rgba(24,24,20,0.16)]"
      >
        {SWITCHES.map((label) => {
          const active = on[label];
          return (
            <button
              key={label}
              type="button"
              onClick={() => setOn((p) => ({ ...p, [label]: !p[label] }))}
              style={{
                transform: active ? 'translateY(6px)' : 'translateY(0)',
                boxShadow: active ? '0 2px 0 #b8b4a8' : '0 8px 0 #b8b4a8, 0 12px 18px rgba(0,0,0,0.12)',
                transition: 'transform 160ms cubic-bezier(0.16,1,0.3,1), box-shadow 160ms cubic-bezier(0.16,1,0.3,1)',
              }}
              className={`flex h-28 w-20 flex-col items-center justify-between rounded-2xl border p-3 ${active ? 'border-[#18181b] bg-[#18181b] text-white' : 'border-[#d6d3c9] bg-white text-[#4f4c45]'}`}
            >
              <span className={`h-2 w-2 rounded-full ${active ? 'bg-[#34d399]' : 'bg-[#d6d3c9]'}`} />
              <span className="text-[11px] font-semibold">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
