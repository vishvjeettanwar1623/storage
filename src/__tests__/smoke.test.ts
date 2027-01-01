import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ELEMENTS_META } from '../registry/elementsMeta';

const ROOT = resolve(process.cwd());
const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
const VALID_CATEGORIES = new Set([
  'New',
  'Text Animations',
  'Animations',
  'Backgrounds',
  'Components',
  'UI Blocks',
]);

describe('LazyDev catalog & deployment smoke checks', () => {
  it('contains 107 unique, regex-valid elements with valid categories', () => {
    expect(ELEMENTS_META.length).toBe(107);
    const seen = new Set<string>();
    for (const item of ELEMENTS_META) {
      expect(ID_PATTERN.test(item.id), `Invalid element id: ${item.id}`).toBe(true);
      expect(seen.has(item.id), `Duplicate element id: ${item.id}`).toBe(false);
      seen.add(item.id);
      expect(VALID_CATEGORIES.has(item.category), `Invalid category: ${item.category}`).toBe(true);
      expect(item.fileNames.length).toBeGreaterThan(0);
    }
  });

  it('keeps Supabase whitelist migration in sync with ELEMENTS_META', () => {
    const sqlPath = resolve(ROOT, 'supabase/migrations/002_whitelist_elements.sql');
    expect(existsSync(sqlPath)).toBe(true);
    const sql = readFileSync(sqlPath, 'utf8');
    for (const item of ELEMENTS_META) {
      expect(sql, `Missing ${item.id} in 002_whitelist_elements.sql`).toContain(`'${item.id}'`);
    }
  });

  it('keeps critical security headers in vercel.json and public/_headers', () => {
    const vercel = readFileSync(resolve(ROOT, 'vercel.json'), 'utf8');
    const headers = readFileSync(resolve(ROOT, 'public/_headers'), 'utf8');
    for (const name of [
      'Content-Security-Policy',
      'Strict-Transport-Security',
      'Cross-Origin-Opener-Policy',
      'X-Content-Type-Options',
      'X-Frame-Options',
      'Referrer-Policy',
      'Permissions-Policy',
    ]) {
      expect(vercel).toContain(name);
      expect(headers).toContain(name);
    }
  });

  it('ships required internet-standard public files and LICENSE', () => {
    for (const rel of [
      'LICENSE',
      'public/robots.txt',
      'public/sitemap.xml',
      'public/llms.txt',
      'public/og-image.png',
      'public/.well-known/security.txt',
      'public/.well-known/ard.json',
      'supabase/migrations/000_init_analytics.sql',
      'supabase/migrations/001_harden_increment_copy.sql',
      'supabase/migrations/002_whitelist_elements.sql',
    ]) {
      expect(existsSync(resolve(ROOT, rel)), `Missing ${rel}`).toBe(true);
    }
  });

  it('keeps static asset exclusions synced between vercel.json and public/_redirects', () => {
    const vercel = JSON.parse(readFileSync(resolve(ROOT, 'vercel.json'), 'utf8')) as {
      rewrites: { source: string }[];
    };
    const rewriteSource = vercel.rewrites[0].source;
    const redirects = readFileSync(resolve(ROOT, 'public/_redirects'), 'utf8');
    for (const asset of ['favicon.svg', 'og-image.png', 'robots.txt', 'sitemap.xml', 'llms.txt']) {
      expect(redirects).toContain(`/${asset}`);
      expect(rewriteSource).toContain(asset.replace('.', '\\.'));
    }
    expect(redirects).toContain('/.well-known/*');
    expect(rewriteSource).toContain('\\.well-known/');
  });

  it('targets master branch in GitHub Actions CI workflow', () => {
    const ci = readFileSync(resolve(ROOT, '.github/workflows/ci.yml'), 'utf8');
    expect(ci).toContain('branches: [master]');
  });
});
