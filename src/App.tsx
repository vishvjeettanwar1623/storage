import { useCallback, useEffect, useMemo, useState } from 'react';
import { Toaster } from 'sonner';
import { CatalogView } from './components/CatalogView';
import { ChangelogPage } from './components/ChangelogPage';
import { ComponentPage } from './components/ComponentPage';
import { DocsPage } from './components/DocsPage';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { Navbar, type ActiveNavSection } from './components/Navbar';
import { POLICY_LIST, PolicyPage, type PolicySlug } from './components/PolicyPage';
import { Sidebar } from './components/Sidebar';
import { CATEGORY_ORDER, ELEMENTS } from './registry';
import type { ElementCategory } from './types/element';

type Route =
  | { page: 'home' }
  | { page: 'components'; category: 'All' | ElementCategory }
  | { page: 'element'; id: string }
  | { page: 'docs' }
  | { page: 'changelog' }
  | { page: 'policy'; slug: PolicySlug };

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') return { page: 'home' };
  if (raw === 'docs') return { page: 'docs' };
  if (raw === 'changelog') return { page: 'changelog' };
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
  return { page: 'home' };
}

function toHash(route: Route): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'components':
      return '#/components';
    case 'element':
      return `#/components/${route.id}`;
    case 'docs':
      return '#/docs';
    case 'changelog':
      return '#/changelog';
    case 'policy':
      return `#/policy/${route.slug}`;
  }
}

function toTitle(route: Route): string {
  switch (route.page) {
    case 'home':
      return 'ELEMENTS — Interactive React Library';
    case 'components':
      return 'Catalog — ELEMENTS';
    case 'element': {
      const match = ELEMENTS.find((el) => el.id === route.id);
      return match ? `${match.name} — ELEMENTS` : 'Catalog — ELEMENTS';
    }
    case 'docs':
      return 'Docs — ELEMENTS';
    case 'changelog':
      return 'Log — ELEMENTS';
    case 'policy': {
      const match = POLICY_LIST.find((p) => p.slug === route.slug);
      return match ? `${match.label} — ELEMENTS` : 'Legal — ELEMENTS';
    }
  }
}

export function App() {
  const [route, setRoute] = useState<Route>(() => parseHash());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useCallback((next: Route) => {
    setRoute(next);
    setMobileMenuOpen(false);
    const hash = toHash(next);
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.title = toTitle(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => setRoute(parseHash());
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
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
    route.page === 'element' ? 'components' : route.page;
