'use client';

import React, { useMemo, useState } from 'react';
import { Sprout, CheckCircle } from 'lucide-react';
import DemoBadge from '@/components/common/DemoBadge';

const todayLabel = () =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

export default function HarvestCard({ onSubmit }: { onSubmit?: () => void }) {
  const harvestToday = useMemo(() => todayLabel(), []);
  const [crop, setCrop] = useState('Tomato');
  const [quantity, setQuantity] = useState('2,000 kg');
  const [location, setLocation] = useState('Madurai');
  const [quality, setQuality] = useState('Grade A');
  const [harvestDate, setHarvestDate] = useState(`Today · ${harvestToday}`);
  const [risk, setRisk] = useState('Moderate');
  const [submitted, setSubmitted] = useState(false);

  const fieldClass =
    'mt-1.5 w-full min-h-12 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-950 outline-none transition focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/20';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onSubmit?.();
    document.getElementById('understanding')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="harvest" className="scroll-mt-24">
      <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_-24px_rgba(20,83,45,0.35)] ring-1 ring-stone-200/80">
        <div className="h-3 bg-gradient-to-r from-emerald-800 via-lime-700 to-amber-500" />
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-lime-100 text-emerald-800">
                <Sprout className="h-7 w-7" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">
                  Tell us about your harvest
                </h2>
                <p className="mt-2 text-sm text-stone-600">
                  Enter crop details for personalized market recommendations.
                </p>
              </div>
            </div>
            <DemoBadge />
          </div>

          <form
            className="space-y-6"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
                Crop
                <input className={fieldClass} value={crop} onChange={(e) => setCrop(e.target.value)} />
              </label>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
                Quantity
                <input
                  className={fieldClass}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </label>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
                Location
                <input
                  className={fieldClass}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </label>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
                Quality
                <select className={fieldClass} value={quality} onChange={(e) => setQuality(e.target.value)}>
                  <option>Grade A</option>
                  <option>Grade B</option>
                  <option>Mixed</option>
                </select>
              </label>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
                Harvest Date
                <input
                  className={fieldClass}
                  value={harvestDate}
                  onChange={(e) => setHarvestDate(e.target.value)}
                />
              </label>
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
                Spoilage Risk
                <select className={fieldClass} value={risk} onChange={(e) => setRisk(e.target.value)}>
                  <option>Low</option>
                  <option>Moderate</option>
                  <option>High</option>
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <button
                type="submit"
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-800 px-6 text-base font-extrabold text-white shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-700 hover:shadow-xl active:scale-95 sm:w-auto"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    Harvest Analysis Ready
                  </>
                ) : (
                  'Analyze My Harvest'
                )}
              </button>
              {submitted && (
                <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
                  <p className="text-sm font-semibold text-emerald-900">
                    ✓ Harvest details received. Scroll below to see personalized market recommendations.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
