interface CardThumbnailProps {
  id: string;
}

export function CardThumbnail({ id }: CardThumbnailProps) {
  switch (id) {
    case 'particle-name':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#061220] via-[#091b2e] to-[#060910]">
          <div className="h-20 w-44 rounded-full bg-cyan-400/20 blur-2xl" />
          <span className="absolute bg-gradient-to-b from-cyan-200 via-sky-400 to-blue-600 bg-clip-text text-3xl font-black tracking-tight text-transparent drop-shadow-[0_4px_16px_rgba(34,211,238,0.45)]">
            Liquid
          </span>
        </div>
      );

    case 'burn-through':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#14110f]">
          <div className="h-24 w-24 rounded-full bg-gradient-to-br from-orange-500/80 via-amber-500/40 to-transparent blur-md" />
          <div className="absolute h-14 w-14 rounded-full bg-[#090807] ring-2 ring-orange-500/80 shadow-[0_0_24px_rgba(249,115,22,0.65)]" />
          <span className="absolute font-mono text-[10px] tracking-[0.25em] text-amber-200/90 uppercase">
            ember
          </span>
        </div>
      );

    case 'ink-bleed':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#e4dccb]">
          <div className="h-20 w-24 rounded-[46%_54%_62%_38%/52%_38%_62%_48%] bg-[#121110] shadow-[0_0_24px_rgba(0,0,0,0.28)]" />
          <div className="absolute top-6 right-12 h-3 w-3 rounded-full bg-[#121110]/85" />
          <div className="absolute bottom-7 left-14 h-2 w-2 rounded-full bg-[#121110]/75" />
        </div>
      );

    case 'paper-tear':
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0e0d0c]">
          <div className="h-[46%] w-full -rotate-2 bg-[#e4dccb] shadow-lg" />
          <div className="mt-auto h-[46%] w-full rotate-2 bg-[#e4dccb] shadow-lg" />
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] tracking-[0.28em] text-rose-400 uppercase">
            torn reveal
          </span>
        </div>
      );

    case 'scroll-unroll':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#0e0d0c]">
          <div className="h-2.5 w-32 rounded-full bg-gradient-to-b from-[#6b4d3f] to-[#241813] shadow-md" />
          <div className="flex h-16 w-28 flex-col justify-center gap-2 border-x-4 border-[#6f2f2a] bg-[#e4dccb] px-4">
            <span className="h-1.5 w-12 rounded-full bg-[#9d3f37]/80" />
            <span className="h-1.5 w-16 rounded-full bg-[#171412]/30" />
            <span className="h-1.5 w-10 rounded-full bg-[#171412]/20" />
          </div>
          <div className="h-3.5 w-32 rounded-full bg-gradient-to-b from-[#6b4d3f] to-[#241813] shadow-md" />
        </div>
      );

    case 'shoji-doors':
      return (
        <div className="relative flex h-full w-full items-center justify-center gap-2 overflow-hidden bg-[#13100d]">
          <div className="h-full w-1/2 -translate-x-2 border-r-4 border-[#241a14] bg-[#e4dccb]/95 bg-[linear-gradient(to_right,transparent_48%,#33251b_48%,#33251b_52%,transparent_52%),linear-gradient(to_bottom,transparent_31%,#33251b_31%,#33251b_35%,transparent_35%,transparent_65%,#33251b_65%,#33251b_69%,transparent_69%)]" />
          <div className="absolute h-10 w-10 rounded-full bg-amber-400/35 blur-lg" />
          <div className="h-full w-1/2 translate-x-2 border-l-4 border-[#241a14] bg-[#e4dccb]/95 bg-[linear-gradient(to_right,transparent_48%,#33251b_48%,#33251b_52%,transparent_52%),linear-gradient(to_bottom,transparent_31%,#33251b_31%,#33251b_35%,transparent_35%,transparent_65%,#33251b_65%,#33251b_69%,transparent_69%)]" />
        </div>
      );

    case 'stamp-press':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#0e0d0c]">
          <div className="relative flex h-20 w-44 items-center justify-between rounded-md bg-[#e4dccb] px-4 shadow-xl">
            <div className="flex flex-col gap-1.5">
              <span className="h-2 w-16 rounded-full bg-[#171412]/70" />
              <span className="h-1.5 w-20 rounded-full bg-[#171412]/25" />
            </div>
            <div className="flex h-12 w-12 -rotate-12 items-center justify-center rounded-md border-[3px] border-[#9d3f37] bg-[#9d3f37]/15 text-sm font-black text-[#9d3f37]">
              OK
            </div>
          </div>
        </div>
      );

    case 'shader-page-transitions':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0c0a16]">
          <div className="absolute -left-6 h-32 w-40 rounded-full bg-violet-500/55 blur-xl" />
          <div className="absolute -right-6 h-32 w-40 rounded-full bg-cyan-400/35 blur-xl" />
          <div className="relative rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] tracking-widest text-white uppercase backdrop-blur-md">
            5 shaders
          </div>
        </div>
      );

    case 'snow-cap':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#0b1020] to-[#09090f]">
          <div className="relative rounded-xl border border-violet-400/30 bg-violet-600/80 px-6 py-2.5 text-xs font-semibold text-white shadow-lg">
            <span className="absolute -top-2 right-1 left-1 h-3 rounded-t-full bg-gradient-to-b from-white to-slate-200 shadow-[0_2px_6px_rgba(255,255,255,0.35)]" />
            Snow Cap
          </div>
        </div>
      );

    case 'gift-box':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#190912] via-[#110a14] to-[#09090c]">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-md bg-gradient-to-br from-rose-600 to-red-800 shadow-[0_12px_28px_rgba(225,29,72,0.35)]">
            <span className="absolute inset-y-0 w-3 bg-amber-400" />
            <span className="absolute inset-x-0 h-3 bg-amber-400" />
            <span className="absolute -top-2.5 h-3 w-7 rounded-full border-2 border-amber-300 bg-amber-400/80" />
          </div>
        </div>
      );

    case 'string-lights':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08090f]">
          <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
            <path d="M-10 22 Q120 76 250 22" stroke="#334155" strokeWidth="2.5" fill="none" />
            <circle cx="40" cy="40" r="6" fill="#fbbf24" opacity="0.95" />
            <circle cx="80" cy="48" r="6" fill="#f43f5e" opacity="0.95" />
            <circle cx="120" cy="51" r="6" fill="#4ade80" opacity="0.95" />
            <circle cx="160" cy="48" r="6" fill="#38bdf8" opacity="0.95" />
            <circle cx="200" cy="40" r="6" fill="#c084fc" opacity="0.95" />
          </svg>
        </div>
      );

    case 'lenticular-print':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#090910]">
          <div className="h-20 w-32 -rotate-6 rounded-xl border border-white/15 bg-[repeating-linear-gradient(90deg,#4c1d95_0_4px,#0284c7_4px_8px,#db2777_8px_12px)] shadow-[0_14px_30px_rgba(0,0,0,0.6)]" />
        </div>
      );

    case 'frosted-window':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-rose-700/70">
          <div className="absolute inset-0 backdrop-blur-sm bg-white/10" />
          <div className="relative h-14 w-24 rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur-none" />
        </div>
      );

    case 'foldout':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#18181c]">
          <div className="flex h-20 items-stretch shadow-2xl">
            <div className="w-10 origin-right -skew-y-6 bg-[#e4dccb]" />
            <div className="w-12 bg-gradient-to-br from-indigo-900 to-violet-700" />
            <div className="w-10 origin-left skew-y-6 bg-[#d6cebc]" />
          </div>
        </div>
      );

    case 'peel-corner':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#0e0d0c]">
          <div className="relative h-24 w-36 overflow-hidden rounded-md bg-[#e4dccb] shadow-lg">
            <div
              className="absolute right-0 bottom-0 h-12 w-12 bg-gradient-to-tl from-[#0e0d0c] via-[#8f8676] to-[#fffaf0]"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
            />
          </div>
        </div>
      );

    case 'page-minimap':
      return (
        <div className="relative flex h-full w-full items-center justify-center gap-3 bg-[#0a0a0f]">
          <div className="flex h-24 w-32 flex-col gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <span className="h-4 w-full rounded bg-violet-400/25" />
            <span className="h-4 w-full rounded bg-cyan-400/20" />
            <span className="h-4 w-full rounded bg-white/10" />
            <span className="h-4 w-full rounded bg-white/10" />
          </div>
          <div className="relative h-24 w-7 rounded-md border border-white/15 bg-white/[0.05] p-1">
            <div className="h-8 w-full rounded-sm border border-white/40 bg-white/15" />
          </div>
        </div>
      );

    case 'frost-gradient':
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-tr from-[#07102a] via-[#2563eb] to-[#e0f2fe]">
          <div className="absolute top-5 left-10 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
          <div className="absolute top-12 right-12 h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
          <div className="absolute bottom-8 left-1/2 h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_8px_#fff]" />
        </div>
      );
