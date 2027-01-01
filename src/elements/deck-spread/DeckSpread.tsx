'use client';
import { useState } from 'react';

const SLIDES = ['Overview', 'Problem', 'Solution', 'Roadmap'];

export function DeckSpread({ className = '' }: { className?: string }) {
  const [active, setActive] = useState(1);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#eceae3] p-6 [perspective:1000px] ${className}`}>
      <div className="relative h-44 w-72">
        {SLIDES.map((title, i) => {
          const offset = i - active;
          const isFront = i === active;
          return (
            <button
              key={title}
              type="button"
              onClick={() => setActive(i)}
              style={{
                transform: `translate3d(${offset * 46}px, ${Math.abs(offset) * 10}px, ${-Math.abs(offset) * 60}px) rotateY(${offset * -14}deg)`,
                zIndex: 10 - Math.abs(offset),
                transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 text-left shadow-xl ${isFront ? 'border-[#18181b] bg-[#18181b] text-white' : 'border-[#d6d3c9] bg-white text-[#18181b]'}`}
            >
              <span className="font-mono text-[10px] opacity-60">Slide {i + 1}</span>
              <span className="text-xl font-semibold">{title}</span>
            </button>
          );
        })}
      </div>
      <span className="text-xs text-[#66635a]">Click any slide to bring it forward</span>
    </div>
  );
}
