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

    case 'knit':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#2b2633]">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(244,241,236,0.16)_0_6px,transparent_6px_14px),repeating-linear-gradient(-45deg,rgba(244,241,236,0.16)_0_6px,transparent_6px_14px)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120f17]/80 via-transparent to-[#120f17]/40" />
        </div>
      );

    case 'feedback-widget':
      return (
        <div className="relative flex h-full w-full items-center justify-end overflow-hidden bg-[#0a0a10] pr-0">
          <div className="flex h-20 w-28 items-center rounded-l-2xl border border-r-0 border-white/15 bg-white/[0.08] p-3 backdrop-blur-md">
            <div className="flex w-full flex-col gap-1.5">
              <span className="h-2 w-12 rounded-full bg-violet-400/70" />
              <span className="h-2 w-full rounded bg-white/15" />
              <span className="h-2 w-4/5 rounded bg-white/10" />
            </div>
          </div>
        </div>
      );

    case 'launch-covers':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#09090f]">
          <div className="flex h-20 w-36 flex-col items-center justify-end overflow-hidden rounded-lg border border-white/15 bg-gradient-to-b from-violet-900/60 to-zinc-950 p-2">
            <span className="mb-2 h-1.5 w-16 rounded-full bg-white/80" />
            <div className="h-10 w-24 rounded-t-md border border-b-0 border-white/20 bg-zinc-900" />
          </div>
        </div>
      );

    case 'not-found-404':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#08090f]">
          <span className="bg-gradient-to-b from-sky-300 via-blue-500 to-indigo-700/20 bg-clip-text text-5xl font-black tracking-tight text-transparent">
            404
          </span>
        </div>
      );

    case 'folding-fan':
      return (
        <div className="relative flex h-full w-full items-end justify-center overflow-hidden bg-[#0e0d0c] pb-2">
          <svg viewBox="-120 -115 240 125" className="h-28 w-52">
            {[-56, -28, 0, 28, 56].map((deg, i) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <path
                  d="M-14 -36 L-22 -102 A104 104 0 0 1 22 -102 L14 -36 Z"
                  fill={i === 2 ? '#9d3f37' : i % 2 ? '#d6ccb8' : '#e8dfcd'}
                  stroke="#6b4329"
                  strokeWidth="1.5"
                />
              </g>
            ))}
            <circle r="6" fill="#9d3f37" />
          </svg>
        </div>
      );

    case 'fusuma-layers':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#e4dccb]">
          <div className="absolute inset-y-0 left-0 w-1/3 border-r-4 border-[#1b1512] bg-[#cfc4ad]" />
          <div className="absolute inset-y-0 right-0 w-1/3 border-l-4 border-[#1b1512] bg-[#cfc4ad]" />
          <div className="h-24 w-24 rounded-t-full border-4 border-[#69625a] bg-[#8d857a]/35" />
          <span className="absolute left-[29%] h-3 w-3 rounded-full border-2 border-[#1b1512] bg-[#9d3f37]" />
          <span className="absolute right-[29%] h-3 w-3 rounded-full border-2 border-[#1b1512] bg-[#9d3f37]" />
        </div>
      );

    case 'moving-type':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 bg-[#e4dccb]">
          <div className="flex items-center gap-1.5">
            {['P', 'R', 'E', 'S', 'S'].map((ch, i) => (
              <span
                key={ch}
                className="flex h-9 w-8 items-center justify-center rounded border border-[#1d1a18] text-sm font-bold"
                style={
                  i === 2
                    ? {
                        background: 'linear-gradient(145deg,#77716a,#34302c)',
                        color: '#e8dfcd',
                        transform: 'translateY(-4px) rotate(-6deg)',
                      }
                    : { background: 'transparent', color: '#171412', borderColor: 'transparent' }
                }
              >
                {ch}
              </span>
            ))}
          </div>
          <span className="h-1 w-24 bg-[#9d3f37]" />
        </div>
      );

    case 'paper-lanterns':
      return (
        <div className="relative flex h-full w-full items-start justify-center gap-4 overflow-hidden bg-[#0e0d0c]">
          {[22, 34, 18].map((cord, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="w-px bg-[#6d665b]" style={{ height: cord }} />
              <span
                className="flex h-12 w-9 items-center justify-center rounded-[46%] border-y-4 border-[#241a14]"
                style={{
                  backgroundColor: i === 1 ? '#f0d9ab' : '#3a352d',
                  boxShadow: i === 1 ? '0 0 22px 2px rgba(214,120,70,0.45)' : 'none',
                }}
              />
            </div>
          ))}
        </div>
      );

    case 'red-thread':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0e0d0c]">
          <svg viewBox="0 0 200 120" className="h-full w-full">
            <path
              d="M100 0 C65 25, 135 45, 72 60 C115 78, 85 95, 130 120"
              fill="none"
              stroke="#a8453c"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="72" cy="60" r="4" fill="#c4554a" />
            <ellipse cx="64" cy="56" rx="7" ry="4" transform="rotate(30 64 56)" fill="none" stroke="#c4554a" strokeWidth="1.5" />
            <ellipse cx="80" cy="56" rx="7" ry="4" transform="rotate(-30 80 56)" fill="none" stroke="#c4554a" strokeWidth="1.5" />
            <circle cx="114" cy="100" r="3.5" fill="#fbf7ee" />
          </svg>
        </div>
      );

    case 'woodblock-print':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#0e0d0c]">
          <div className="relative h-24 w-20 overflow-hidden bg-[#e8dfcd] shadow-lg">
            <span className="absolute top-3 right-3 h-5 w-5 rounded-full bg-[#9d3f37]" />
            <svg viewBox="0 0 80 96" className="h-full w-full">
              <path d="M0 72 L24 44 L44 62 L62 40 L80 68 V96 H0 Z" fill="#646a70" opacity="0.7" />
              <path d="M0 80 Q25 68 50 78 T80 74 V96 H0 Z" fill="#1b1816" />
            </svg>
            <span className="absolute right-2 bottom-2 h-3 w-3 bg-[#9d3f37]" />
          </div>
        </div>
      );

    case 'work-constellation':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#e4dccb]">
          <svg viewBox="0 0 220 120" className="h-full w-full">
            <path d="M30 85 Q65 30 90 38 Q120 72 150 66 Q175 28 195 45" fill="none" stroke="#2a2521" strokeWidth="1.5" />
            <circle cx="30" cy="85" r="5.5" fill="#171412" />
            <circle cx="90" cy="38" r="7" fill="#9d3f37" />
            <circle cx="150" cy="66" r="5" fill="#171412" />
            <circle cx="195" cy="45" r="6" fill="#171412" />
          </svg>
        </div>
      );

    case 'ferrofluid':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#dcd8d0]">
          <svg viewBox="-60 -60 120 120" className="h-28 w-28">
            <circle r="30" fill="#111111" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <polygon
                key={deg}
                points="-4,-24 0,-42 4,-24"
                fill="#111111"
                transform={`rotate(${deg})`}
              />
            ))}
            <ellipse cx="-10" cy="-12" rx="9" ry="5" fill="#f1ece2" opacity="0.55" transform="rotate(-30 -10 -12)" />
          </svg>
        </div>
      );

    case 'frosted-glass':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1b2429]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,#a8402f_0%,transparent_45%),radial-gradient(circle_at_78%_28%,#c98a3d_0%,transparent_42%),radial-gradient(circle_at_68%_78%,#2f5d66_0%,transparent_45%)] opacity-80" />
          <div className="absolute inset-0 bg-[#becdd4]/30 backdrop-blur-[2px]" />
          <div className="relative h-14 w-28 rounded-full bg-[#0e1114]/65 shadow-[0_0_24px_12px_rgba(14,17,20,0.45)]" />
          <span className="absolute top-6 right-12 h-2.5 w-2 rounded-full bg-white/80" />
          <span className="absolute bottom-8 left-14 h-3 w-2.5 rounded-full bg-white/75" />
        </div>
      );

    case 'ink-in-water':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#e8dfcc]">
          <div className="absolute -left-6 h-24 w-28 rounded-[58%_42%_48%_52%] bg-[#191613]/85 blur-[1px]" />
          <div className="absolute right-10 bottom-4 h-12 w-12 rounded-full bg-[#9d3f37]/80" />
          <span className="relative font-serif text-2xl font-bold tracking-[0.14em] text-[#171412]">
            INK
          </span>
        </div>
      );

    case 'sand-writing':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#17110c]">
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-serif text-3xl font-bold tracking-wider text-[#be9a70]">
              2026
            </span>
            <span className="h-0.5 w-24 bg-[#be9a70]/45" />
            <span className="h-0.5 w-16 bg-[#be9a70]/30" />
          </div>
        </div>
      );

    case 'shatter-glass':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#07090a]">
          <svg viewBox="0 0 220 120" className="h-full w-full">
            <rect x="28" y="16" width="164" height="88" fill="#182023" stroke="#d2ebe6" strokeOpacity="0.45" />
            <path d="M110 60 L28 24 M110 60 L75 16 M110 60 L150 16 M110 60 L192 42 M110 60 L185 104 M110 60 L118 104 M110 60 L44 104" stroke="#dcf5f0" strokeWidth="1.2" opacity="0.75" />
            <polygon points="110,60 150,16 192,42" fill="#dcf5f0" opacity="0.16" />
            <circle cx="110" cy="60" r="3" fill="#ffffff" />
          </svg>
        </div>
      );

    default:
      return (
        <div className="bg-dot-matrix relative flex h-full w-full items-center justify-center bg-[#09090f]">
          <div className="h-12 w-12 rounded-xl border border-white/15 bg-white/[0.06]" />
        </div>
      );
  }
}
