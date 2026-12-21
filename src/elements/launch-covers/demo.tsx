import { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import LaunchCover, {
  type AccentStyle,
  type CoverLayout,
  type CoverTheme,
  type LaunchCoverHandle,
} from './LaunchCovers';

const MOCK_SCREENSHOT = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800">
    <rect width="1280" height="800" fill="#141415"/>
    <rect x="0" y="0" width="1280" height="52" fill="#19191b"/>
    <line x1="0" y1="52" x2="1280" y2="52" stroke="#2c2c30" stroke-width="1"/>
    <rect x="28" y="84" width="220" height="684" rx="12" fill="#0f0f10" stroke="#27272a"/>
    <rect x="52" y="116" width="120" height="12" rx="4" fill="#3f3f46"/>
    <rect x="52" y="148" width="160" height="10" rx="4" fill="#27272a"/>
    <rect x="52" y="172" width="144" height="10" rx="4" fill="#27272a"/>
    <rect x="276" y="84" width="976" height="220" rx="14" fill="#19191b" stroke="#27272a"/>
    <rect x="316" y="128" width="360" height="26" rx="6" fill="#ededed"/>
    <rect x="316" y="174" width="520" height="14" rx="4" fill="#52525b"/>
    <rect x="316" y="204" width="420" height="14" rx="4" fill="#3f3f46"/>
    <rect x="276" y="332" width="474" height="436" rx="14" fill="#19191b" stroke="#27272a"/>
    <rect x="778" y="332" width="474" height="436" rx="14" fill="#19191b" stroke="#27272a"/>
    <rect x="316" y="388" width="394" height="220" rx="10" fill="#0f0f10" stroke="#27272a"/>
    <circle cx="513" cy="498" r="68" fill="#52a9ff" opacity="0.2"/>
    <circle cx="513" cy="498" r="38" fill="#52a9ff"/>
    <rect x="818" y="388" width="394" height="24" rx="5" fill="#27272a"/>
    <rect x="818" y="436" width="394" height="140" rx="10" fill="#0f0f10" stroke="#27272a"/>
    <rect x="818" y="612" width="160" height="40" rx="8" fill="#ededed"/>
  </svg>
`)}`;

export function LaunchCoversDemo() {
  const coverRef = useRef<LaunchCoverHandle>(null);
  const [layout, setLayout] = useState<CoverLayout>('split');
  const [theme, setTheme] = useState<CoverTheme>('dark');
  const [accentStyle, setAccentStyle] = useState<AccentStyle>('stage');

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="overflow-hidden rounded-xl border border-[#ededed]/[0.08]">
        <LaunchCover
          ref={coverRef}
          screenshot={MOCK_SCREENSHOT}
          title="Field notes v2.4"
          subtitle="Export high-resolution release covers directly from a canvas stage."
          layout={layout}
          theme={theme}
          accentStyle={accentStyle}
          accent="#3b82f6"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#ededed]/[0.08] bg-[#19191b] p-1">
          {(['split', 'window', 'tilted'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLayout(l)}
              className={`h-7 rounded-md px-2.5 text-[12px] capitalize transition-colors ${
                layout === l
                  ? 'bg-[#232325] font-medium text-[#ededed]'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {l}
            </button>
          ))}
          <div className="mx-1 h-4 w-px bg-[#ededed]/[0.08]" />
          {(['dark', 'light', 'accent'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`h-7 rounded-md px-2.5 text-[12px] capitalize transition-colors ${
                theme === t
                  ? 'bg-[#232325] font-medium text-[#ededed]'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {t}
            </button>
          ))}
          <div className="mx-1 h-4 w-px bg-[#ededed]/[0.08]" />
          {(['stage', 'frame', 'word', 'none'] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAccentStyle(a)}
              className={`h-7 rounded-md px-2.5 text-[12px] capitalize transition-colors ${
                accentStyle === a
                  ? 'bg-[#232325] font-medium text-[#ededed]'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {a}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => coverRef.current?.download('release-cover.png')}
          className="btn-secondary inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[12px] font-medium"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          Export PNG
        </button>
      </div>
    </div>
  );
}
