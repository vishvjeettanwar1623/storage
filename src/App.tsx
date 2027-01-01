import { useCallback, useEffect, useMemo, useState } from 'react';
import { Toaster } from 'sonner';
import { CatalogView } from './components/CatalogView';
import { CommandMenu } from './components/CommandMenu';
import { ComponentPage } from './components/ComponentPage';
import { DocsPage } from './components/DocsPage';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { Navbar, type ActiveNavSection } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { PolicyPage } from './components/PolicyPage';
import { POLICY_LIST, type PolicySlug } from './data/policies';
import { Sidebar } from './components/Sidebar';
import { CATEGORY_ORDER, ELEMENTS } from './registry';
import { recordVisit } from './lib/analytics';
import type { ElementCategory } from './types/element';

type Route =
  | { page: 'home' }
  | { page: 'components'; category: 'All' | ElementCategory }
  | { page: 'element'; id: string }
  | { page: 'docs' }
  | { page: 'policy'; slug: PolicySlug }
  | { page: 'not-found' };

function parsePath(): Route {
  // Support legacy hash links like #/components/foo by reading them once
  const hashRaw = window.location.hash.replace(/^#\/?/, '').trim();
  const pathRaw = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
  const raw = hashRaw || pathRaw;
  if (!raw || raw === 'home') return { page: 'home' };
  if (raw === 'docs') return { page: 'docs' };
  if (raw === 'components') return { page: 'components', category: 'All' };
  if (raw.startsWith('components/')) {
    const id = raw.slice('components/'.length);
    if (ELEMENTS.some((el) => el.id === id)) return { page: 'element', id };
    return { page: 'components', category: 'All' };
  }
  if (raw.startsWith('policy/')) {
    const slug = raw.slice('policy/'.length) as PolicySlug;
    if (POLICY_LIST.some((p) => p.slug === slug)) return { page: 'policy', slug };
    return { page: 'policy', slug: 'privacy' };
  }
  return { page: 'not-found' };
}

function toPath(route: Route): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'components':
      return '/components';
    case 'element':
      return `/components/${route.id}`;
    case 'docs':
      return '/docs';
    case 'policy':
      return `/policy/${route.slug}`;
    case 'not-found':
      return window.location.pathname || '/404';
  }
}

function toTitle(route: Route): string {
  switch (route.page) {
    case 'home':
      return 'LazyDev — Building UI, minus the busywork';
    case 'components':
      return 'Catalog — LazyDev';
    case 'element': {
      const match = ELEMENTS.find((el) => el.id === route.id);
      return match ? `${match.name} — LazyDev` : 'Catalog — LazyDev';
    }
    case 'docs':
      return 'Docs — LazyDev';
    case 'policy': {
      const match = POLICY_LIST.find((p) => p.slug === route.slug);
      return match ? `${match.label} — LazyDev` : 'Legal — LazyDev';
    }
    case 'not-found':
      return '404 — LazyDev';
  }
}

export function App() {
  const [route, setRoute] = useState<Route>(() => parsePath());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Normalize legacy #/... URLs to clean paths on first mount
  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      window.history.replaceState(null, '', toPath(parsePath()));
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((next: Route) => {
    setRoute(next);
    setMobileMenuOpen(false);
    const nextPath = toPath(next);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.title = toTitle(route);
  }, [route]);

  useEffect(() => {
    recordVisit();
  }, []);

  useEffect(() => {
    const onPopState = () => setRoute(parsePath());
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const presentCategories = useMemo(
    () => CATEGORY_ORDER.filter((cat) => ELEMENTS.some((el) => el.category === cat)),
    []
  );

  const zeroDepCount = useMemo(
    () => ELEMENTS.filter((el) => !el.dependencies || el.dependencies.length === 0).length,
    []
  );

  const selectedId = route.page === 'element' ? route.id : null;
  const selectedIndex = ELEMENTS.findIndex((el) => el.id === selectedId);
  const selectedElement = selectedIndex >= 0 ? ELEMENTS[selectedIndex] : undefined;

  const showSidebar = route.page === 'components' || route.page === 'element';
  const activeSection: ActiveNavSection =
    route.page === 'element'
      ? 'components'
      : route.page === 'not-found'
        ? 'home'
        : route.page;

  const handleSelectElement = (id: string | null) => {
    if (id) navigate({ page: 'element', id });
    else navigate({ page: 'components', category: 'All' });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-poster text-black">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        totalCount={ELEMENTS.length}
        activeSection={activeSection}
        showDesktopSidebar={showSidebar}
        onHome={() => navigate({ page: 'home' })}
        onComponents={() => navigate({ page: 'components', category: 'All' })}
        onDocs={() => navigate({ page: 'docs' })}
        onToggleSidebar={() => setMobileMenuOpen((open) => !open)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="flex w-full flex-1">
        <Sidebar
          elements={ELEMENTS}
          selectedId={selectedId}
          activeSection={activeSection}
          showDesktopRail={showSidebar}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onSelect={handleSelectElement}
          onHome={() => navigate({ page: 'home' })}
          onComponents={() => navigate({ page: 'components', category: 'All' })}
          onDocs={() => navigate({ page: 'docs' })}
        />

        <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-1 flex-col outline-none">
          {route.page === 'home' && (
            <LandingPage
              elements={ELEMENTS}
              onBrowseAll={(category = 'All') =>
                navigate({ page: 'components', category })
              }
              onSelectElement={(id) => navigate({ page: 'element', id })}
              onOpenDocs={() => navigate({ page: 'docs' })}
            />
          )}

          {route.page === 'components' && (
            <CatalogView
              key={route.category}
              elements={ELEMENTS}
              initialCategory={route.category}
              onSelect={(id) => navigate({ page: 'element', id })}
            />
          )}

          {route.page === 'element' && selectedElement && (
            <ComponentPage
              key={selectedElement.id}
              element={selectedElement}
              plateNumber={selectedIndex + 1}
              onSelect={handleSelectElement}
            />
          )}

          {route.page === 'docs' && (
            <DocsPage
              totalElements={ELEMENTS.length}
              zeroDepCount={zeroDepCount}
              onBrowseAll={() =>
                navigate({ page: 'components', category: 'All' })
              }
            />
          )}

          {route.page === 'policy' && (
            <PolicyPage
              slug={route.slug}
              onSelectPolicy={(slug) => navigate({ page: 'policy', slug })}
            />
          )}

          {route.page === 'not-found' && (
            <NotFoundPage
              onHome={() => navigate({ page: 'home' })}
              onBrowseAll={() => navigate({ page: 'components', category: 'All' })}
            />
          )}
        </main>
      </div>

      <Footer
        totalCount={ELEMENTS.length}
        presentCategories={presentCategories}
        onHome={() => navigate({ page: 'home' })}
        onBrowseAll={(category = 'All') =>
          navigate({ page: 'components', category })
        }
        onOpenDocs={() => navigate({ page: 'docs' })}
        onOpenPolicy={(slug) => navigate({ page: 'policy', slug })}
      />

      {searchOpen && (
        <CommandMenu
          open
          elements={ELEMENTS}
          onClose={() => setSearchOpen(false)}
          onSelect={(id) => {
            setSearchOpen(false);
            handleSelectElement(id);
          }}
        />
      )}

      <Toaster
        theme="light"
        position="bottom-right"
        offset={20}
        mobileOffset={16}
        toastOptions={{
          style: {
            background: '#0c0c0c',
            border: '2px solid #0c0c0c',
            borderRadius: '0px',
            color: '#ffd60a',
            fontFamily: '"Martian Mono", ui-monospace, monospace',
            fontSize: '0.75rem',
          },
        }}
      />
    </div>
  );
}

export default App;
