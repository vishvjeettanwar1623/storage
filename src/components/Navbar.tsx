import { Menu } from 'lucide-react';

export type ActiveNavSection = 'home' | 'components' | 'docs' | 'changelog' | 'policy';

interface NavbarProps {
  totalCount: number;
  activeSection: ActiveNavSection;
  showDesktopSidebar: boolean;
  onHome: () => void;
  onComponents: () => void;
  onDocs: () => void;
  onChangelog: () => void;
  onToggleSidebar: () => void;
}

export function Navbar({
  totalCount,
  activeSection,
  showDesktopSidebar,
  onHome,
  onComponents,
  onDocs,
  onChangelog,
  onToggleSidebar,
}: NavbarProps) {
  const navItems: { id: ActiveNavSection; label: string; onClick: () => void }[] = [
    { id: 'home', label: 'Index', onClick: onHome },
    { id: 'components', label: `Catalog (${totalCount})`, onClick: onComponents },
    { id: 'docs', label: 'Docs', onClick: onDocs },
    { id: 'changelog', label: 'Log', onClick: onChangelog },
  ];

  return (
    <header className="sticky top-0 z-30 w-full border-b-[3px] border-black bg-poster">
      <div className="flex h-[60px] w-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-5 lg:gap-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Open menu"
              className={`pressable inline-flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-poster text-black hover:bg-black hover:text-yellow ${
                showDesktopSidebar ? 'lg:hidden' : 'md:hidden'
              }`}
            >
              <Menu className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onHome}
              className="pressable shrink-0 bg-black px-2.5 py-1 font-display text-[1.5rem] leading-none tracking-[0.02em] text-yellow uppercase hover:bg-signal hover:text-black"
            >
              elements
            </button>
          </div>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`pressable h-9 px-3 font-mono text-[0.6875rem] font-medium tracking-[0.08em] whitespace-nowrap uppercase ${
                    isActive
                      ? 'bg-black text-poster'
                      : 'text-black hover:bg-yellow'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
