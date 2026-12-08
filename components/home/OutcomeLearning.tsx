'use client';

import React, { useState } from 'react';
import DemoBadge from '@/components/common/DemoBadge';

export default function OutcomeLearning() {
  const [price, setPrice] = useState('24');
  const [transport, setTransport] = useState('3,200');
  const [net, setNet] = useState('38,400');

  const fieldClass =
    'mt-1.5 w-full min-h-12 rounded-2xl border border-stone-200 bg-white px-4 text-sm font-semibold text-stone-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20';

  return (
    <section id="outcome" className="scroll-mt-24">
      <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-stone-200/80">
        <div className="relative h-36 w-full">
          <div className="absolute inset-0 bg-[linear-gradient(115deg,#14532d,#365314)]" />
          <div className="absolute inset-0 bg-emerald-950/55" />
          <div className="relative flex h-full items-end p-6">
            <h2 className="text-2xl font-extrabold text-white">After you sell</h2>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="mb-4 flex justify-end">
            <DemoBadge />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Actual Selling Price
              <input className={fieldClass} value={price} onChange={(e) => setPrice(e.target.value)} />
              <span className="mt-1 block font-medium normal-case tracking-normal text-stone-400">
                ₹ / kg
              </span>
            </label>
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Actual Transport Cost
              <input
                className={fieldClass}
                value={transport}
                onChange={(e) => setTransport(e.target.value)}
              />
            </label>
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Actual Net Realization
              <input className={fieldClass} value={net} onChange={(e) => setNet(e.target.value)} />
            </label>
          </div>
          <p className="mt-6 rounded-2xl bg-emerald-50 px-4 py-4 text-sm font-semibold text-emerald-950">
            Your outcome helps improve future recommendations.
          </p>
        </div>
      </div>
    </section>
  );
}
