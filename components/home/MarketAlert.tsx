import React from 'react';
import { Bell } from 'lucide-react';

export default function MarketAlert() {
  return (
    <section id="alerts" className="scroll-mt-24">
      <div className="flex flex-col gap-5 rounded-[1.75rem] bg-amber-50 p-6 ring-1 ring-amber-200 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-emerald-950">
            <Bell className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-emerald-950">Market movement detected</h2>
            <p className="mt-1 text-sm leading-relaxed text-stone-700">
              Tomato prices changed significantly in a nearby market.
            </p>
          </div>
        </div>
        <a
          href="#decision"
          className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-800 px-6 text-sm font-extrabold text-white transition hover:bg-emerald-700"
        >
          Recalculate My Decision
        </a>
      </div>
    </section>
  );
}
