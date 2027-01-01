export type PolicySlug = 'privacy' | 'terms' | 'license' | 'cookies' | 'security';

export interface PolicySection {
  heading: string;
  body: string[];
}

export interface PolicyContent {
  title: string;
  updated: string;
  summary: string;
  sections: PolicySection[];
}

export const POLICIES: Record<PolicySlug, PolicyContent> = {
  privacy: {
    title: 'Privacy policy',
    updated: 'December 31, 2026',
    summary:
      'LazyDev is a client-side component library. It collects no personal information or accounts—only aggregate, anonymous visit and component-copy counters.',
    sections: [
      {
        heading: '1. Information collected',
        body: [
          'No account registration is required and no personal identifiers are collected. Anonymous global visit and copy counts are incremented via Supabase RPC functions.',
        ],
      },
      {
        heading: '2. Local storage and clipboard',
        body: [
          'Browser storage caches aggregate counts locally for faster display and offline fallback. Copy buttons interact with the Clipboard API only when clicked.',
        ],
      },
      {
        heading: '3. Third-party resources',
        body: [
          'Fonts are self-hosted via @fontsource packages so no requests are sent to external font CDNs. No advertising networks, trackers, or session recorders are embedded.',
        ],
      },
      {
        heading: '4. Contact',
        body: [
          'For privacy inquiries or data-related questions, contact charizard.pvt@gmail.com.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of service',
    updated: 'December 31, 2026',
    summary:
      'By accessing or using the LazyDev component library and its source snippets, you agree to the following terms.',
    sections: [
      {
        heading: '1. Use of source code',
        body: [
          'Components are provided as copy-paste reference implementations. Verify any third-party package licenses (such as lucide-react) before shipping in commercial software.',
        ],
      },
      {
        heading: '2. Acceptable use',
        body: [
          'Do not redistribute the site as a misleading clone, compromise hosted infrastructure, or strip required upstream attribution notices.',
        ],
      },
      {
        heading: '3. No warranty',
        body: [
          'The library and code samples are provided “as is”, without warranty of any kind, express or implied.',
        ],
      },
      {
        heading: '4. Updates',
        body: [
          'These terms may be revised periodically as new components and documentation are added.',
        ],
      },
    ],
  },
  license: {
    title: 'License',
    updated: 'December 31, 2026',
    summary:
      'Licensing overview for the application shell, UI components, and upstream third-party credits.',
    sections: [
      {
        heading: 'MIT License (application shell)',
        body: [
          'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction.',
          'The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.',
        ],
      },
      {
        heading: 'Third-party credits',
        body: [
          'Dependencies include Lucide Icons (ISC), prism-react-renderer (MIT), Sonner (MIT), Supabase JS (MIT), Tailwind CSS (MIT), and Fontsource font packages (OFL-1.1 / MIT).',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie policy',
    updated: 'December 31, 2026',
    summary: 'This site does not set advertising or cross-site tracking cookies.',
    sections: [
      {
        heading: '1. Cookies used here',
        body: [
          'No authentication or marketing cookies are set. Session storage is used only to avoid counting the same browser visit multiple times in one session.',
        ],
      },
      {
        heading: '2. Managing preferences',
        body: [
          'You can clear or block browser storage in your settings without impacting previews or source code.',
        ],
      },
    ],
  },
  security: {
    title: 'Security policy',
    updated: 'December 31, 2026',
    summary:
      'Guidelines for safely using and deploying components, especially database and server-side helpers.',
    sections: [
      {
        heading: '1. Client-side components',
        body: [
          'All visual previews execute locally in the browser inside isolated React components.',
        ],
      },
      {
        heading: '2. Public API keys',
        body: [
          'Only publishable client keys are exposed to the browser; write access to counters is scoped to atomic RPC functions with Row Level Security enabled.',
        ],
      },
    ],
  },
};

export const POLICY_LIST: { slug: PolicySlug; label: string }[] = [
  { slug: 'privacy', label: 'Privacy policy' },
  { slug: 'terms', label: 'Terms of service' },
  { slug: 'license', label: 'License' },
  { slug: 'cookies', label: 'Cookie policy' },
  { slug: 'security', label: 'Security policy' },
];
