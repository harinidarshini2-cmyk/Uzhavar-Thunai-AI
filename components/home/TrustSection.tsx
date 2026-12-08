import React from 'react';
import { Check } from 'lucide-react';

const ITEMS = [
  'Market price',
  'Transport cost',
  'Handling cost',
  'Storage cost',
  'Risk factors',
  'Net realization',
];

export default function TrustSection() {
  return (
    <section id="trust" className="scroll-mt-24">
      <div className="overflow-hidden rounded-[1.75rem] bg-emerald-950 p-6 text-emerald-50 sm:p-10">
        <h2 className="max-w-xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Transparent decisions. No hidden assumptions.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
          This prototype is designed so every rupee on the path from mandi board to farmer pocket
          can be shown. It is not an official government portal and does not use live mandi feeds
          yet.
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <li
              key={item}
              className="inline-flex min-h-14 items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-base font-semibold ring-1 ring-white/10"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-emerald-950">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
