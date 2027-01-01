'use client';
import { useState } from 'react';

const MEMBERS = [
  { id: 'ava', init: 'AL', name: 'Ava Lin', role: 'Design Lead', tone: '#3b4f66', online: true },
  { id: 'mateo', init: 'MC', name: 'Mateo Cruz', role: 'Frontend Engineer', tone: '#7a4b3a', online: true },
  { id: 'sora', init: 'SP', name: 'Sora Patel', role: 'Motion & Shaders', tone: '#3e5c4c', online: true },
  { id: 'jonas', init: 'JB', name: 'Jonas Berg', role: 'Design Systems', tone: '#5c5368', online: false },
];

export function AvatarStack({ className = '' }: { className?: string }) {
  const [activeId, setActiveId] = useState<string>('ava');

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f6f5f2] p-6 text-[#181816] ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#dfdcd3] bg-white p-2 shadow-[0_14px_34px_rgba(24,24,22,0.07)]">
        {MEMBERS.map((member) => {
          const isOpen = activeId === member.id;
          return (
            <button
              key={member.id}
              type="button"
              onClick={() => setActiveId(member.id)}
              onMouseEnter={() => setActiveId(member.id)}
              className={`group flex items-center rounded-full p-1 transition-all duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181816] ${
                isOpen ? 'bg-[#f4f2ec] pr-4' : 'bg-transparent hover:bg-[#f8f7f4]'
              }`}
              aria-pressed={isOpen}
              aria-label={`${member.name}, ${member.role}`}
            >
              <span
                style={{ backgroundColor: member.tone }}
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-semibold tracking-wide text-[#faf9f6] ring-2 ring-white transition-transform duration-200 group-active:scale-95"
              >
                {member.init}
                <span
                  className={`absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white ${
                    member.online ? 'bg-[#1f7a4d]' : 'bg-[#b5b2a8]'
                  }`}
                />
              </span>

              <span
                style={{
                  display: 'grid',
                  gridTemplateColumns: isOpen ? '1fr' : '0fr',
                  transition: 'grid-template-columns 300ms cubic-bezier(0.16,1,0.3,1)',
                }}
              >
                <span className="overflow-hidden">
                  <span
                    className={`block pl-2.5 text-left whitespace-nowrap transition-opacity duration-200 ${
                      isOpen ? 'opacity-100 delay-75' : 'opacity-0'
                    }`}
                  >
                    <span className="block text-[13px] font-semibold leading-tight text-[#181816]">
                      {member.name}
                    </span>
                    <span className="block text-[11px] leading-tight text-[#66635a]">
                      {member.role}
                    </span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-[#66635a] tabular-nums">
        {MEMBERS.filter((m) => m.online).length} of {MEMBERS.length} teammates active
      </p>
    </div>
  );
}
