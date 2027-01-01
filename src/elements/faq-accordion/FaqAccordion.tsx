'use client';

import { useState } from 'react';

const FOLDERS = [
  { tab: '01 · LICENSE', color: 'bg-[#e8dcc4]', title: 'Can I ship these in commercial work?', body: 'Yes. Every snippet is standalone TypeScript you own outright with zero runtime lock-in.' },
  { tab: '02 · STACK', color: 'bg-[#d4e0d8]', title: 'Do I need extra motion libraries?', body: 'No heavy dependencies required—just React, Tailwind utilities, and clean native APIs.' },
  { tab: '03 · THEME', color: 'bg-[#e5d4d0]', title: 'Can I reshape every component?', body: 'Each file is self-contained and easy to fork, recolor, or strip down to fit your brand.' },
  { tab: '04 · A11Y', color: 'bg-[#d6dce6]', title: 'What about keyboard & motion access?', body: 'Interactive controls wire ARIA roles, focus rings, and reduced-motion safeguards.' },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="flex w-full max-w-[540px] flex-col">
      {FOLDERS.map((folder, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={folder.tab} className={i > 0 ? '-mt-2' : ''} style={{ zIndex: isOpen ? 20 : i + 1 }}>
            {/* Folder tab ear */}
            <button
              type="button"
              onClick={() => setOpenIdx(i)}
              className={`${folder.color} rounded-t-xl border border-b-0 border-stone-500/40 px-4 py-1.5 font-mono text-[10px] font-bold tracking-wider text-stone-800 uppercase transition-transform hover:-translate-y-0.5`}
              style={{ marginLeft: `${i * 22}px` }}
            >
              {folder.tab}
            </button>
            {/* Folder body */}
            <div
              onClick={() => setOpenIdx(i)}
              className={`${folder.color} cursor-pointer rounded-xl rounded-tl-none border border-stone-500/40 px-5 shadow-[0_-4px_14px_rgba(0,0,0,0.06)] transition-all duration-250 ${
                isOpen ? 'py-5' : 'py-2.5'
              }`}
            >
              <h3 className="text-sm font-bold text-stone-900">{folder.title}</h3>
              {isOpen && (
                <p className="mt-2 border-t border-stone-500/20 pt-2.5 text-sm leading-relaxed text-stone-700">
                  {folder.body}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
