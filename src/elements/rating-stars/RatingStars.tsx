'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

const LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Exceptional'];

export function RatingStars() {
  const [rating, setRating] = useState(4);
  const [hover, setHover] = useState(0);
  const shown = hover || rating;

  return (
    <div className="flex flex-col items-center gap-3.5">
      {/* Sculpted Single-Row Rating Capsule */}
      <div
        className="flex items-center gap-1 rounded-full border border-zinc-200 bg-white p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
        role="radiogroup"
        aria-label="Star rating"
      >
        {[1, 2, 3, 4, 5].map((value) => {
          const active = value <= shown;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={rating === value}
              aria-label={`${value} star${value > 1 ? 's' : ''}`}
              onMouseEnter={() => setHover(value)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(value)}
              style={{
                transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1), background-color 160ms ease',
              }}
              className={`flex h-11 w-11 items-center justify-center rounded-full ${
                active ? 'bg-amber-50 hover:scale-110' : 'bg-transparent hover:bg-zinc-100'
              } active:scale-90`}
            >
              <Star
                className={`h-5 w-5 stroke-[1.9] transition-all duration-150 ${
                  active ? 'scale-110 fill-amber-400 text-amber-500' : 'fill-transparent text-zinc-300'
                }`}
              />
            </button>
          );
        })}

        <div className="ml-1 flex h-11 items-center rounded-full bg-zinc-900 px-4 font-mono text-sm font-semibold text-white tabular-nums">
          {shown}.0
        </div>
      </div>

      <span className="text-xs font-medium tracking-wide text-zinc-500">
        {LABELS[shown] || 'Choose a rating'}
      </span>
    </div>
  );
}
