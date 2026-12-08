import React from 'react';
import { ArrowDown } from 'lucide-react';
import { DEMO_NET_FLOW, inr } from '@/lib/demo-data';
import DemoBadge from '@/components/common/DemoBadge';
import { cn } from '@/lib/cn';

export default function NetRealizationFlow() {
  return (
    <section id="net-realization" className="scroll-mt-24">
      <div className="mb-6 flex max-w-2xl flex-wrap items-start justify-between gap-3">
        <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
          What you take home
        </h2>
        <p className="mt-3 text-base leading-relaxed text-stone-600">
          Highest posted price is not always the highest net realization after the journey.
        </p>
        </div>
        <DemoBadge />
      </div>

      <div className="flex flex-col">
        {DEMO_NET_FLOW.map((step, index) => (
          <React.Fragment key={step.id}>
            <div
              className={cn(
                'flex items-center justify-between gap-4 rounded-3xl px-5 py-5 ring-1 sm:px-8',
                step.kind === 'net'
                  ? 'bg-emerald-800 text-white ring-emerald-700 shadow-lg'
                  : 'bg-white ring-stone-200'
              )}
            >
              <p
                className={cn(
                  'text-sm font-bold uppercase tracking-wider sm:text-base',
                  step.kind === 'net' ? 'text-amber-200' : 'text-stone-600'
                )}
              >
                {step.label}
              </p>
              <div className="flex items-center gap-3">
                {step.kind === 'net' && <DemoBadge />}
                <p
                  className={cn(
                    'text-2xl font-extrabold tabular-nums sm:text-3xl',
                    step.kind === 'cost' && 'text-rose-800',
                    step.kind === 'gross' && 'text-stone-900',
                    step.kind === 'net' && 'text-white'
                  )}
                >
                  {inr(step.value)}
                </p>
              </div>
            </div>
            {index < DEMO_NET_FLOW.length - 1 && (
              <div className="flex justify-center py-1.5 text-emerald-700" aria-hidden>
                <ArrowDown className="h-6 w-6" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
