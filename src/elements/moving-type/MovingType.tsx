'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

export interface MovingTypeProps {
  title?: string;
  id?: string;
}

const CSS = `
.mt { background: #e4dccb; color: #171412; min-height: 320px; display: grid; place-content: center;
  justify-items: center; gap: 28px; padding: 48px 16px; overflow: hidden; border-radius: 8px; }
.mt-title { margin: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 24px;
  font-size: clamp(1.8rem, 6vw, 4rem); cursor: pointer; background: none; border: 0; color: inherit; padding: 0; }
.mt-word { display: flex; gap: 4px; }
.mt-slot { position: relative; width: .92em; height: 1.2em; display: grid; place-items: center;
  font: 700 1em/1 Geist, Inter, system-ui, sans-serif; }
.mt-print { opacity: 0; }
.mt-block { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 4px; opacity: 0;
  color: #d9d4ca; background: linear-gradient(145deg, #77716a, #34302c 55%, #5a544e);
  box-shadow: inset 0 2px 1px rgba(255,255,255,.35), 0 .09em 0 #1d1a18, 0 .16em .2em rgba(0,0,0,.45); }
.mt-block span { transform: scaleX(-1); }
.mt-rule { height: 4px; width: 0; background: #9d3f37; }
.mt-on .mt-block { animation: mt-drop 1.5s cubic-bezier(.5,0,.3,1) var(--d) forwards; }
.mt-on .mt-print { animation: mt-ink .01s linear calc(var(--d) + .75s) forwards; }
.mt-on .mt-rule { width: min(320px, 70vw); transition: width .6s ease var(--end); }
@keyframes mt-drop {
  0% { opacity: 0; transform: translateY(-3em) rotate(var(--r)); }
  15% { opacity: 1; }
  40% { opacity: 1; transform: translateY(0) rotate(0); }
  48% { opacity: 1; transform: translateY(.1em) scale(.95); }
  70% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(-1.6em) scale(1.15); }
}
@keyframes mt-ink { to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .mt-on .mt-block { animation: none; }
  .mt-print { opacity: 1; }
}`;

export default function MovingType({ title = 'SELECTED WORK', id }: MovingTypeProps) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          watcher.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  let n = 0;
  const words = title.split(' ');
  const total = title.replace(/ /g, '').length;

  return (
    <section
      ref={ref}
      id={id}
      className={`mt${on ? ' mt-on' : ''}`}
      style={{ '--end': `${total * 0.09 + 0.8}s` } as CSSProperties}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2 aria-label={title}>
        <button
          type="button"
          className="mt-title"
          aria-label={`Replay ${title}`}
          onClick={() => setRun((r) => r + 1)}
        >
          {words.map((word, w) => (
            <span key={`${run}-${w}`} className="mt-word" aria-hidden="true">
              {[...word].map((letter, i) => {
                const k = n++;
                return (
                  <span
                    key={i}
                    className="mt-slot"
                    style={
                      {
                        '--d': `${k * 0.09}s`,
                        '--r': `${((k * 37) % 25) - 12}deg`,
                      } as CSSProperties
                    }
                  >
                    <span className="mt-print">{letter}</span>
                    <span className="mt-block">
                      <span>{letter}</span>
                    </span>
                  </span>
                );
              })}
            </span>
          ))}
        </button>
      </h2>
      <div className="mt-rule" />
    </section>
  );
}
