import React from 'react';
import { ArrowDown } from 'lucide-react';

const STEPS = [
  'Farmer',
  'Voice / Text',
  'Harvest',
  'Market intelligence',
  'Net realization',
  'Where · When · How much · How',
  'Why',
];

export default function DecisionJourney() {
  return (
    <div className="rounded-[1.75rem] bg-white/80 p-5 shadow-sm ring-1 ring-stone-200/70 sm:p-6">
      <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-emerald-800">
        How a selling decision is made
      </p>
      <ol className="flex flex-col items-center gap-1 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-2 sm:gap-y-3">
        {STEPS.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-800 px-3 py-1.5 text-xs font-bold text-white">
              {step}
            </span>
            {index < STEPS.length - 1 && (
              <ArrowDown className="h-4 w-4 text-emerald-700 sm:-rotate-90" aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
