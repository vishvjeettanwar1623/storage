export type PolicySlug = 'privacy' | 'terms' | 'license' | 'cookies' | 'security';

interface PolicySection {
  heading: string;
  body: string[];
}

interface PolicyContent {
  title: string;
  updated: string;
  summary: string;
  sections: PolicySection[];
}

const POLICIES: Record<PolicySlug, PolicyContent> = {
  privacy: {
    title: 'Privacy policy',
    updated: 'December 31, 2026',
    summary:
      'This website is a static client-side component library. It does not collect, sell, or share personal information.',
    sections: [
      {
        heading: '1. Information collected',
        body: [
          'No account registration is required and no personal data is sent to remote tracking servers. Interactive demos run entirely in your browser using mock handlers.',
        ],
      },
      {
        heading: '2. Local storage and clipboard',
        body: [
          'Copy buttons interact with the browser Clipboard API only when you click them. Clipboard content is never read or transmitted.',
        ],
      },
      {
        heading: '3. Third-party resources',
        body: [
          'Fonts are loaded from Google Fonts when online. No advertising networks, analytics pixels, or session recorders are embedded.',
        ],
      },
      {
        heading: '4. Contact',
        body: [
          'If you deploy a forked version of this library publicly, replace this section with your own contact email and data-controller details.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of service',
    updated: 'December 31, 2026',
    summary:
      'By accessing or using the elements component library and its source snippets, you agree to the following terms.',
    sections: [
      {
        heading: '1. Use of source code',
        body: [
          'Components are provided as copy-paste reference implementations. Verify any third-party package licenses (such as Three.js or Hugeicons) before shipping in commercial software.',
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
          'Dependencies include Three.js (MIT), Lucide Icons (ISC), Hugeicons Core Free Icons (MIT), prism-react-renderer (MIT), Sonner (MIT), and Tailwind CSS (MIT).',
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
          'This static library does not require authentication and sets no marketing, analytics, or third-party tracking cookies.',
        ],
      },
      {
        heading: '2. Managing preferences',
        body: [
          'You can clear or block cookies in your browser settings without impacting previews or source code.',
        ],
      },
    ],
  },
  security: {
    title: 'Security policy',
    updated: 'December 31, 2026',
    summary:
      'Guidelines for safely using and deploying components, especially server-side helpers.',
    sections: [
      {
        heading: '1. Client-side components',
        body: [
          'All visual previews execute locally in the browser inside isolated React components.',
        ],
      },
      {
        heading: '2. Server helpers',
        body: [
          'The Feedback Widget includes optional server route helpers (route.ts and sendFeedback.ts). Keep API keys in environment variables, enable rate limiting, and validate payloads.',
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

interface PolicyPageProps {
  slug: PolicySlug;
  onSelectPolicy: (slug: PolicySlug) => void;
}

export function PolicyPage({ slug, onSelectPolicy }: PolicyPageProps) {
  const policy = POLICIES[slug];

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-8 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-[224px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="mb-2 border-b-2 border-black pb-1 font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-black uppercase">
            Legal
          </div>
          <nav
            className="flex flex-row gap-1.5 overflow-x-auto overscroll-contain lg:flex-col"
            aria-label="Policies"
          >
            {POLICY_LIST.map((item) => {
              const active = item.slug === slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onSelectPolicy(item.slug)}
                  className={`pressable flex h-9 shrink-0 items-center border-2 border-black px-3 text-start font-mono text-xs font-medium uppercase whitespace-nowrap ${
                    active
                      ? 'bg-black text-yellow'
                      : 'bg-poster text-black hover:bg-yellow'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="border-[3px] border-black bg-poster p-6 shadow-[6px_6px_0_#0c0c0c] sm:p-10">
          <header className="border-b-[3px] border-black pb-6">
            <div className="font-mono text-[0.6875rem] font-medium text-ink-muted uppercase">
              Updated {policy.updated}
            </div>
            <h1 className="mt-2 font-display text-[2.5rem] leading-[0.96] font-normal text-black uppercase">
              {policy.title}
            </h1>
            <p className="mt-3 max-w-[65ch] text-base font-medium leading-[1.5] text-ink-muted">
              {policy.summary}
            </p>
          </header>

          <div className="mt-8 space-y-8">
            {policy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl leading-none text-black uppercase">
                  {section.heading}
                </h2>
                <div className="mt-2 max-w-[65ch] space-y-3 text-sm leading-[1.6] text-ink-muted">
                  {section.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
