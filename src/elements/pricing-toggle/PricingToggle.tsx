'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

const PLANS = [
  { name: 'Starter', monthly: 19, annual: 15, height: 'md:mt-16', bg: 'bg-[#e8f0f2]', items: ['3 projects', 'Community help'] },
  { name: 'Pro', monthly: 49, annual: 39, height: 'md:mt-0', bg: 'bg-[#fde68a]', items: ['Unlimited projects', 'Priority support', 'Custom tokens', '10 seats'], top: true },
  { name: 'Team', monthly: 129, annual: 99, height: 'md:mt-8', bg: 'bg-[#ede9fe]', items: ['SSO & audit logs', 'Dedicated support', 'Uptime SLA'] },
];

export function PricingToggle() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="flex w-full max-w-[820px] flex-col items-center gap-8">
      {/* Lever switch */}
      <button
        type="button"
        onClick={() => setAnnual((a) => !a)}
        className="flex items-center gap-3 rounded-full border-2 border-zinc-900 bg-white px-5 py-2 font-mono text-xs font-bold text-zinc-900 shadow-[0_6px_0_#18181b] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#18181b]"
      >
        <span className={!annual ? 'text-rose-600' : 'opacity-40'}>MONTHLY</span>
        <span className="relative h-5 w-11 rounded-full bg-zinc-900 p-0.5">
          <span
            className={`block h-4 w-4 rounded-full bg-amber-300 transition-transform duration-200 ${
              annual ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </span>
        <span className={annual ? 'text-emerald-700' : 'opacity-40'}>ANNUAL (-20%)</span>
      </button>

      {/* Stepped Podium Tiers */}
      <div className="grid w-full grid-cols-1 items-end gap-4 md:grid-cols-3">
        {PLANS.map((plan, idx) => (
          <div
            key={plan.name}
            className={`${plan.height} ${plan.bg} relative flex flex-col justify-between rounded-t-3xl border-2 border-b-8 border-zinc-900 p-6 text-zinc-900 shadow-xl`}
          >
            {plan.top && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-2 rounded-full border-2 border-zinc-900 bg-rose-500 px-3 py-0.5 font-mono text-[10px] font-bold text-white uppercase">
                ★ Podium #1
              </span>
            )}
            <div>
              <span className="font-mono text-[10px] font-bold opacity-50">TIER 0{idx + 1}</span>
              <h3 className="mt-1 text-2xl font-black tracking-tight">{plan.name}</h3>
              <div className="my-4 flex items-baseline gap-1">
                <span className="text-4xl font-black tabular-nums">${annual ? plan.annual : plan.monthly}</span>
                <span className="font-mono text-xs opacity-60">/mo</span>
              </div>
              <ul className="space-y-2 text-xs font-semibold">
                {plan.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-zinc-900 py-2.5 font-mono text-xs font-bold text-white uppercase hover:bg-zinc-700"
            >
              Pick {plan.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
