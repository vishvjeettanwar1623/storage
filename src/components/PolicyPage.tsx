import { POLICIES, POLICY_LIST, type PolicySlug } from '../data/policies';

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
