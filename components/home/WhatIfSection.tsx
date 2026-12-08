'use client';

import React, { useState } from 'react';
import DemoBadge from '@/components/common/DemoBadge';

export default function WhatIfSection() {
  const [holdingDays, setHoldingDays] = useState(2);
  const [distance, setDistance] = useState(15);
  const [quantity, setQuantity] = useState(2000);
  const [fuelCost, setFuelCost] = useState(22);

  return (
    <section id="what-if" className="scroll-mt-24">
      <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_-24px_rgba(20,83,45,0.35)] ring-1 ring-stone-200/80 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">
              What if the situation changes?
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Controls are for layout demonstration only. No scenario engine is connected yet.
            </p>
          </div>
          <DemoBadge />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <label className="block text-sm font-bold text-stone-800">
              Holding Days
              <span className="ml-2 font-semibold text-emerald-800">{holdingDays} days</span>
              <input
                type="range"
                min={0}
                max={7}
                className="mt-3 w-full accent-emerald-700"
                value={holdingDays}
                onChange={(e) => setHoldingDays(Number(e.target.value))}
              />
            </label>
            <label className="block text-sm font-bold text-stone-800">
              Distance
              <span className="ml-2 font-semibold text-emerald-800">{distance} km</span>
              <input
                type="range"
                min={5}
                max={200}
                className="mt-3 w-full accent-emerald-700"
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
              />
            </label>
            <label className="block text-sm font-bold text-stone-800">
              Quantity
              <span className="ml-2 font-semibold text-emerald-800">
                {quantity.toLocaleString('en-IN')} kg
              </span>
              <input
                type="range"
                min={500}
                max={4000}
                step={100}
                className="mt-3 w-full accent-emerald-700"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </label>
            <label className="block text-sm font-bold text-stone-800">
              Fuel Cost
              <span className="ml-2 font-semibold text-emerald-800">₹{fuelCost}/km</span>
              <input
                type="range"
                min={12}
                max={40}
                className="mt-3 w-full accent-emerald-700"
                value={fuelCost}
                onChange={(e) => setFuelCost(Number(e.target.value))}
              />
            </label>
            <button
              type="button"
              className="inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-emerald-800 px-6 text-base font-extrabold text-white transition hover:bg-emerald-700 sm:w-auto"
            >
              Compare Scenario
            </button>
          </div>

          <div className="rounded-3xl bg-stone-50 p-6 ring-1 ring-stone-200">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">Preview result</p>
            <p className="mt-3 text-lg font-semibold leading-relaxed text-stone-800">
              Scenario comparison will appear here in a later milestone. Values on this page stay
              demo-only.
            </p>
            <p className="mt-6 text-sm text-stone-500">
              Holding {holdingDays} day{holdingDays === 1 ? '' : 's'} · {distance} km ·{' '}
              {quantity.toLocaleString('en-IN')} kg · ₹{fuelCost}/km
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
