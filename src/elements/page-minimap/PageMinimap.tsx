'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties, RefObject } from 'react';

export interface PageMinimapProps {
  scrollRef?: RefObject<HTMLElement | null>;
  contentRef?: RefObject<HTMLElement | null>;
  width?: number;
  radius?: number;
  padding?: number;
  side?: 'left' | 'right';
  fixed?: boolean;
  className?: string;
}

const FIXED = {
  left: 'fixed top-4 bottom-4 left-4 z-50 h-auto max-h-[calc(100%-32px)] backdrop-blur-[20px] backdrop-saturate-[1.6]',
  right: 'fixed top-4 right-4 bottom-4 z-50 h-auto max-h-[calc(100%-32px)] backdrop-blur-[20px] backdrop-saturate-[1.6]'
};

const VIEW = [
  'absolute top-[var(--pm-pad)] right-[var(--pm-pad)] left-[var(--pm-pad)] cursor-grab rounded-[var(--pm-inner)] will-change-transform',
  "before:absolute before:inset-0 before:rounded-[inherit] before:bg-current before:opacity-7 before:[transition:opacity_0.15s_ease] before:content-['']",
  "after:absolute after:inset-0 after:rounded-[inherit] after:opacity-30 after:[box-shadow:inset_0_0_0_1px_currentColor] after:[transition:opacity_0.15s_ease] after:content-['']",
  'group-hover:before:opacity-10 group-hover:after:opacity-38',
  'group-[.is-dragging]:cursor-grabbing group-[.is-dragging]:before:opacity-12! group-[.is-dragging]:after:opacity-44!',
  'motion-reduce:before:[transition:none] motion-reduce:after:[transition:none]'
].join(' ');

const PageMinimap = ({
  scrollRef,
  contentRef,
  width = 124,
  radius = 14,
  padding = 5,
  side = 'right',
  fixed = false,
  className = ''
}: PageMinimapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cloneHostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const map = mapRef.current;
    const frame = windowRef.current;
    const track = trackRef.current;
    const cloneHost = cloneHostRef.current;
    const view = viewRef.current;
    if (!map || !frame || !track || !cloneHost || !view) return undefined;
    const scroller: HTMLElement =
      scrollRef?.current || (document.scrollingElement as HTMLElement) || document.documentElement;
    const content: HTMLElement = contentRef?.current || (scroller.firstElementChild as HTMLElement) || document.body;
    const isWindow = !scrollRef?.current;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const inset = Math.max(0, padding);
    const inner = Math.max(1, width - inset * 2);
    let scale = 1;
    let offset = 0;
    let raf = 0;
    let rebuildTimer = 0;
    let drag: { id: number; grab: number; start: number; armed: boolean } | null = null;

    const metrics = () => ({
      top: isWindow ? window.scrollY : scroller.scrollTop,
      height: isWindow ? window.innerHeight : scroller.clientHeight,
      total: isWindow ? document.documentElement.scrollHeight : scroller.scrollHeight
    });

    const fit = () => {
      scale = inner / Math.max(1, content.offsetWidth);
      map.style.height = `${Math.ceil(metrics().total * scale) + inset * 2}px`;
    };

    const update = () => {
      raf = 0;
      const { top, height, total } = metrics();
      cloneHost.style.transform = `scale(${scale})`;
      const mapHeight = frame.clientHeight;
      const scaledTotal = total * scale;
      const maxScroll = Math.max(1, total - height);
      offset = scaledTotal > mapHeight ? Math.round((top / maxScroll) * (scaledTotal - mapHeight)) : 0;
      const viewHeight = Math.min(mapHeight, Math.max(14, Math.round(height * scale)));
      const viewTop = Math.max(0, Math.min(mapHeight - viewHeight, Math.round(top * scale - offset)));
      track.style.transform = `translate3d(0, ${-offset}px, 0)`;
      track.style.height = `${scaledTotal}px`;
      view.style.transform = `translate3d(0, ${viewTop}px, 0)`;
      view.style.height = `${viewHeight}px`;
    };

    const rebuild = () => {
      const clone = content.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      clone.querySelectorAll('video').forEach(el => {
        el.removeAttribute('autoplay');
        (el as HTMLVideoElement).muted = true;
      });
      clone.removeAttribute('id');
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('inert', '');
      clone.style.width = `${content.offsetWidth}px`;
      clone.style.margin = '0';
      cloneHost.replaceChildren(clone);
      fit();
      update();
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const scrollTo = (value: number, smooth: boolean) => {
      const { height, total } = metrics();
      const clamped = Math.max(0, Math.min(total - height, value));
      const behavior = smooth && !reduce ? 'smooth' : 'auto';
      if (isWindow) window.scrollTo({ top: clamped, behavior });
      else scroller.scrollTo({ top: clamped, behavior });
    };

    const local = (event: PointerEvent) => event.clientY - frame.getBoundingClientRect().top;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      const y = local(event);
      const { top, height } = metrics();
      const viewTop = top * scale - offset;
      const viewHeight = height * scale;
      if (y >= viewTop && y <= viewTop + viewHeight) {
        drag = { id: event.pointerId, grab: y - viewTop, start: y, armed: true };
      } else {
        drag = { id: event.pointerId, grab: viewHeight / 2, start: y, armed: false };
        scrollTo((y + offset) / scale - height / 2, true);
      }
      map.setPointerCapture(event.pointerId);
      map.classList.add('is-dragging');
    };

    const onMove = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      const y = local(event);
      if (!drag.armed && Math.abs(y - drag.start) < 3) return;
      drag.armed = true;
      const { height, total } = metrics();
      const mapHeight = frame.clientHeight;
      const scaledTotal = total * scale;
      if (scaledTotal > mapHeight) {
        const usable = Math.max(1, mapHeight - height * scale);
        const ratio = Math.max(0, Math.min(1, (y - drag.grab) / usable));
        scrollTo(ratio * (total - height), false);
      } else {
        scrollTo((y - drag.grab) / scale, false);
      }
    };

    const onUp = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      drag = null;
      map.classList.remove('is-dragging');
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      scrollTo(metrics().top + event.deltaY, false);
    };

    const onResize = () => {
      fit();
      schedule();
    };

    const target: EventTarget = isWindow ? window : scroller;
    target.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    const resizer = new ResizeObserver(() => {
      window.clearTimeout(rebuildTimer);
      rebuildTimer = window.setTimeout(rebuild, 120);
    });
    resizer.observe(content);
    resizer.observe(map);
    const mutations = new MutationObserver(() => {
      window.clearTimeout(rebuildTimer);
      rebuildTimer = window.setTimeout(rebuild, 200);
    });
    mutations.observe(content, { childList: true, subtree: true, characterData: true });
    map.addEventListener('pointerdown', onDown);
    map.addEventListener('pointermove', onMove);
    map.addEventListener('pointerup', onUp);
    map.addEventListener('pointercancel', onUp);
    map.addEventListener('wheel', onWheel, { passive: false });
    rebuild();

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(rebuildTimer);
      target.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      resizer.disconnect();
      mutations.disconnect();
      map.removeEventListener('pointerdown', onDown);
      map.removeEventListener('pointermove', onMove);
      map.removeEventListener('pointerup', onUp);
      map.removeEventListener('pointercancel', onUp);
      map.removeEventListener('wheel', onWheel);
    };
  }, [scrollRef, contentRef, width, padding]);

  return (
    <div
      ref={mapRef}
      className={`group box-border flex-none cursor-pointer touch-none rounded-[var(--pm-radius)] bg-[color-mix(in_srgb,currentColor_5%,transparent)] select-none [--pm-inner:max(0px,calc(var(--pm-radius)_-_var(--pm-pad)))] [&.is-dragging]:cursor-grabbing ${fixed ? FIXED[side] : 'relative h-full max-h-full'} ${className}`.trim()}
      style={
        {
          width,
          '--pm-radius': `${Math.max(0, radius)}px`,
          '--pm-pad': `${Math.max(0, padding)}px`
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <div ref={windowRef} className="absolute inset-[var(--pm-pad)] isolate overflow-hidden rounded-[var(--pm-inner)]">
        <div ref={trackRef} className="absolute inset-x-0 top-0 will-change-transform">
          <div ref={cloneHostRef} className="pointer-events-none absolute top-0 left-0 origin-top-left" />
        </div>
      </div>
      <div ref={viewRef} className={VIEW} />
    </div>
  );
};

export default PageMinimap;
