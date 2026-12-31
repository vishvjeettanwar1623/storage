interface Release {
  version: string;
  date: string;
  summary: string;
  items: { type: 'Added' | 'Improved' | 'Fixed'; text: string }[];
}

const RELEASES: Release[] = [
  {
    version: 'v4.0.0',
    date: 'December 2026',
    summary:
      'Street Poster redesign: crisp white, taxi yellow bands, dense carbon black, signal orange-red CTAs, and Anton / Barlow / Martian Mono typography.',
    items: [
      {
        type: 'Improved',
        text: 'Replaced muted dark and archival layouts with high-impact poster walls, inverted active flips, and an all-black 28-item index.',
      },
    ],
  },
  {
    version: 'v2.2.0',
    date: 'December 2026',
    summary:
      'Added 7 zero-dependency printmaking and scroll-driven components plus accessibility and toast feedback upgrades.',
    items: [
      {
        type: 'Added',
        text: 'Folding Fan, Fusuma Layers, Moving Type, Paper Lanterns, Red Thread, Woodblock Print, and Work Constellation.',
      },
      {
        type: 'Added',
        text: 'Toast notifications (Sonner), skip-to-content link, document title updates, and full mobile navigation menu.',
      },
    ],
  },
  {
    version: 'v1.2.0',
    date: 'December 2026',
    summary: 'Added 8 paper, ink, door, and fluid typography animations.',
    items: [
      {
        type: 'Added',
        text: 'Particle Name, Burn Through, Ink Bleed, Paper Tear, Scroll Unroll, Shoji Doors, Stamp Press, and Peel Corner.',
      },
      {
        type: 'Fixed',
        text: 'Replaced hardcoded SVG gradient IDs in Peel Corner with useId() to prevent DOM collisions.',
      },
    ],
  },
  {
    version: 'v1.0.0',
    date: 'December 2026',
    summary: 'Initial release with 13 interactive components.',
    items: [
      {
        type: 'Added',
        text: 'Gift Box, String Lights, Lenticular Print, Launch Covers, Knit, Shader Page Transitions, Frost Gradient, Frosted Window, Foldout, Feedback Widget, Page Minimap, Snow Cap, and 404 Page.',
      },
    ],
  },
];

const TYPE_STYLES: Record<'Added' | 'Improved' | 'Fixed', string> = {
  Added: 'bg-black text-yellow',
  Improved: 'bg-signal text-black',
  Fixed: 'bg-yellow text-black',
};

export function ChangelogPage() {
  return (
    <article className="w-full">
      <header className="border-b-[3px] border-black bg-yellow px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-display text-[3rem] leading-[0.92] font-normal text-black uppercase sm:text-[4.5rem]">
            Log
          </h1>
          <p className="mt-3 max-w-[60ch] text-base font-medium leading-[1.45] text-black">
            Component additions, fixes, and design releases.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-8">
        {RELEASES.map((rel) => (
          <section
            key={rel.version}
            className="border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-[3px] border-black pb-3">
              <h2 className="font-display text-3xl leading-none text-black tabular-nums">
                {rel.version}
              </h2>
              <span className="font-mono text-xs font-medium text-ink-muted uppercase">
                {rel.date}
              </span>
            </div>
            <p className="mt-3 max-w-[65ch] text-base leading-[1.5] text-black">
              {rel.summary}
            </p>
            <ul className="mt-4 divide-y-2 divide-black/15 border-t-2 border-black">
              {rel.items.map((item) => (
                <li
                  key={item.text}
                  className="grid gap-2 py-3 text-sm leading-[1.5] sm:grid-cols-[96px_minmax(0,1fr)] sm:items-start sm:gap-4"
                >
                  <span
                    className={`inline-flex w-fit px-2 py-0.5 font-mono text-[0.625rem] font-medium tracking-[0.06em] uppercase ${TYPE_STYLES[item.type]}`}
                  >
                    {item.type}
                  </span>
                  <span className="font-medium text-ink-muted">{item.text}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
