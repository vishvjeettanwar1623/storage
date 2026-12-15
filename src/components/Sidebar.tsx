import { useEffect } from 'react';
import { X } from 'lucide-react';
import { getGroupedElements } from '../registry';
import type { StoredElement } from '../types/element';
import type { ActiveNavSection } from './Navbar';

interface SidebarProps {
  elements: StoredElement[];
  selectedId: string | null;
  activeSection: ActiveNavSection;
  showDesktopRail: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelect: (id: string | null) => void;
  onHome: () => void;
  onComponents: () => void;
  onDocs: () => void;
  onChangelog: () => void;
}

export function Sidebar({
  elements,
  selectedId,
  activeSection,
  showDesktopRail,
  mobileOpen,
  onCloseMobile,
  onSelect,
  onHome,
  onComponents,
  onDocs,
  onChangelog,
}: SidebarProps) {
  const grouped = getGroupedElements(elements);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const handleSelect = (id: string | null) => {
    onSelect(id);
    onCloseMobile();
  };

  const primaryLinks: { id: ActiveNavSection; label: string; onClick: () => void }[] = [
    { id: 'home', label: 'Index', onClick: () => { onHome(); onCloseMobile(); } },
    { id: 'components', label: 'Catalog', onClick: () => { onComponents(); onCloseMobile(); } },
    { id: 'docs', label: 'Docs', onClick: () => { onDocs(); onCloseMobile(); } },
    { id: 'changelog', label: 'Log', onClick: () => { onChangelog(); onCloseMobile(); } },
  ];

  const navContent = (
    <div className="flex h-full flex-col bg-poster">
      <div className="flex h-[60px] shrink-0 items-center justify-between border-b-[3px] border-black bg-yellow px-4 lg:hidden">
        <span className="font-display text-xl tracking-[0.02em] text-black uppercase">
          Catalog
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close menu"
          className="pressable flex h-8 w-8 shrink-0 items-center justify-center border-2 border-black bg-poster text-black hover:bg-black hover:text-yellow"
        >
          <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <nav
        className="flex-1 overflow-y-auto overscroll-contain px-4 py-5"
        aria-label="Components"
      >
        <div className="mb-6 md:hidden">
          <div className="mb-2 border-b-2 border-black pb-1 font-mono text-[0.625rem] font-medium tracking-[0.12em] text-ink-muted uppercase">
            Pages
          </div>
          <ul className="space-y-1">
            {primaryLinks.map((link) => {
              const isCurrent = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={link.onClick}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`pressable flex h-9 w-full items-center border-2 border-black px-3 text-start font-mono text-xs font-medium tracking-[0.06em] uppercase ${
                      isCurrent ? 'bg-black text-yellow' : 'bg-poster text-black hover:bg-yellow'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => handleSelect(null)}
          aria-current={selectedId === null && activeSection === 'components' ? 'page' : undefined}
          className={`pressable flex h-10 w-full items-center justify-between gap-2 border-2 border-black px-3 text-start font-mono text-xs font-medium tracking-[0.06em] uppercase ${
            selectedId === null && activeSection === 'components'
              ? 'bg-black text-yellow'
              : 'bg-yellow text-black hover:bg-black hover:text-yellow'
          }`}
        >
          <span className="truncate">All items</span>
          <span className="shrink-0 tabular-nums">
            {String(elements.length).padStart(2, '0')}
          </span>
        </button>

        {Array.from(grouped.entries()).map(([category, items]) => (
          <div key={category} className="mt-6">
            <div className="mb-1.5 flex items-center justify-between border-b-2 border-black pb-1">
              <span className="font-mono text-[0.625rem] font-medium tracking-[0.1em] text-black uppercase">
                {category}
              </span>
              <span className="font-mono text-[0.625rem] text-ink-muted tabular-nums">
                {String(items.length).padStart(2, '0')}
              </span>
            </div>
            <ul className="space-y-0.5">
              {items.map((item) => {
                const isActive = selectedId === item.id;
                const plate = String(elements.indexOf(item) + 1).padStart(2, '0');
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`pressable flex h-8 w-full items-center justify-between gap-2 px-2 text-start text-sm font-medium ${
                        isActive
                          ? 'bg-signal text-black'
                          : 'text-black hover:bg-black hover:text-poster'
                      }`}
                    >
                      <span className="min-w-0 truncate">{item.name}</span>
                      <span
                        className={`shrink-0 font-mono text-[0.625rem] tabular-nums ${
                          isActive ? 'text-black/80' : 'text-ink-muted'
                        }`}
                      >
                        {plate}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {showDesktopRail && (
        <aside className="hidden w-[264px] shrink-0 border-e-[3px] border-black bg-poster lg:sticky lg:top-[60px] lg:block lg:h-[calc(100dvh-60px)]">
          {navContent}
        </aside>
      )}

      <div
        className="drawer-scrim fixed inset-0 z-40 lg:hidden"
        data-open={mobileOpen}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/70"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
        <aside
          data-open={mobileOpen}
          role="dialog"
          aria-modal="true"
          aria-label="Catalog menu"
          className="drawer-panel relative z-10 h-full w-[280px] max-w-[85vw] border-e-[3px] border-black"
        >
          {navContent}
        </aside>
      </div>
    </>
  );
}
