import { isSupabaseConfigured, supabase } from './supabase';
import { reportError } from './telemetry';

/**
 * Global analytics store backed by Supabase (public.site_stats +
 * public.component_copies via atomic RPC functions), with graceful
 * localStorage caching/fallback if offline or unconfigured.
 */

const STORAGE_KEY = 'lazydev:analytics:v1';
const SESSION_KEY = 'lazydev:visit-recorded:v1';
export const ANALYTICS_EVENT = 'lazydev:analytics-updated';

export interface AnalyticsSnapshot {
  visits: number;
  totalCopies: number;
  copiesById: Record<string, number>;
  source: 'supabase' | 'local';
}

function getLocalSnapshot(): AnalyticsSnapshot {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { visits: 0, totalCopies: 0, copiesById: {}, source: 'local' };
    const parsed = JSON.parse(raw) as Partial<AnalyticsSnapshot>;
    return {
      visits: typeof parsed.visits === 'number' ? parsed.visits : 0,
      totalCopies: typeof parsed.totalCopies === 'number' ? parsed.totalCopies : 0,
      copiesById:
        parsed.copiesById && typeof parsed.copiesById === 'object'
          ? parsed.copiesById
          : {},
      source: 'local',
    };
  } catch {
    return { visits: 0, totalCopies: 0, copiesById: {}, source: 'local' };
  }
}

export function getAnalyticsSnapshot(): AnalyticsSnapshot {
  return getLocalSnapshot();
}

function saveLocalSnapshot(snapshot: AnalyticsSnapshot) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    window.dispatchEvent(new CustomEvent(ANALYTICS_EVENT, { detail: snapshot }));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

let inFlightFetch: Promise<AnalyticsSnapshot> | null = null;

export function fetchGlobalAnalytics(): Promise<AnalyticsSnapshot> {
  if (!supabase || !isSupabaseConfigured) return Promise.resolve(getLocalSnapshot());
  if (inFlightFetch) return inFlightFetch;

  const client = supabase;
  inFlightFetch = (async () => {
    try {
      const [statsRes, copiesRes] = await Promise.all([
        client.from('site_stats').select('visits').eq('id', 1).maybeSingle(),
        client.from('component_copies').select('element_id, copies'),
      ]);

      if (statsRes.error || copiesRes.error) {
        return getLocalSnapshot();
      }

      const copiesById: Record<string, number> = {};
      let totalCopies = 0;
      for (const row of copiesRes.data ?? []) {
        const count = Number(row.copies) || 0;
        copiesById[row.element_id] = count;
        totalCopies += count;
      }

      const snapshot: AnalyticsSnapshot = {
        visits: Number(statsRes.data?.visits) || 0,
        totalCopies,
        copiesById,
        source: 'supabase',
      };
      saveLocalSnapshot(snapshot);
      return snapshot;
    } catch (error) {
      reportError('analytics:fetch', error);
      return getLocalSnapshot();
    } finally {
      inFlightFetch = null;
    }
  })();

  return inFlightFetch;
}

/**
 * Increments the visit counter once per browser session so StrictMode
 * double-effects and route transitions do not inflate the count.
 */
export async function recordVisit(): Promise<AnalyticsSnapshot> {
  let alreadyCounted = false;
  try {
    alreadyCounted = Boolean(window.sessionStorage.getItem(SESSION_KEY));
    if (!alreadyCounted) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    }
  } catch {
    // Proceed without session guard if sessionStorage is unavailable.
  }

  if (alreadyCounted) {
    return fetchGlobalAnalytics();
  }

  if (supabase && isSupabaseConfigured) {
    try {
      const { error } = await supabase.rpc('increment_visit');
      if (!error) {
        return fetchGlobalAnalytics();
      }
    } catch (error) {
      reportError('analytics:increment_visit', error);
      // Fall through to local increment.
    }
  }

  const current = getLocalSnapshot();
  const next: AnalyticsSnapshot = {
    ...current,
    visits: current.visits + 1,
    source: 'local',
  };
  saveLocalSnapshot(next);
  return next;
}

export async function recordCopy(elementId: string): Promise<AnalyticsSnapshot> {
  // Optimistic local update for immediate UI feedback
  const current = getLocalSnapshot();
  const optimistic: AnalyticsSnapshot = {
    visits: current.visits,
    totalCopies: current.totalCopies + 1,
    copiesById: {
      ...current.copiesById,
      [elementId]: (current.copiesById[elementId] ?? 0) + 1,
    },
    source: isSupabaseConfigured ? 'supabase' : 'local',
  };
  saveLocalSnapshot(optimistic);

  if (supabase && isSupabaseConfigured) {
    try {
      const { error } = await supabase.rpc('increment_copy', { target_id: elementId });
      if (!error) {
        return fetchGlobalAnalytics();
      }
    } catch (error) {
      reportError('analytics:increment_copy', error);
      // Keep optimistic local snapshot.
    }
  }

  return optimistic;
}
