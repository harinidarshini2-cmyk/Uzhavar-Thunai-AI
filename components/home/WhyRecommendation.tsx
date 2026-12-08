'use client';

import React from 'react';
import { AlertCircle, TrendingUp, BarChart3, MapPin, Lightbulb } from 'lucide-react';
import DemoBadge from '@/components/common/DemoBadge';

const WHY_POINTS = [
  {
    icon: TrendingUp,
    title: 'Highest Net Take-Home',
    description:
      'While Market A offers ₹24/kg and Market C offers ₹23/kg, after accounting for transport (₹3.20/100kg), handling fees (₹0.60/100kg), mandi charges (₹0.40/100kg), and spoilage risk (₹2.20/100kg), Market A gives you ₹38,400 take-home vs. ₹36,500 from Market C.',
  },
  {
    icon: MapPin,
    title: 'Lowest Transport Risk',
    description:
      'At 15 km distance to Market A, you minimize the chance of spoilage during transit. Longer distances (like Market B at 225 km) mean higher spoilage loss, which erodes your final earnings even if the posted price looks higher.',
  },
  {
    icon: BarChart3,
    title: 'Predictable Market Access',
    description:
      'Madurai Mattuthavani is a regulated market with established trader networks. Your 2,000 kg of Grade A tomatoes will find buyers consistently, reducing the risk of being stuck with unsold stock.',
  },
  {
    icon: Lightbulb,
    title: 'Timing is Right Now',
    description:
      'Tomato prices are currently strong at ₹24/kg. Waiting 2-3 days risks a price drop as supply increases. Our recommendation: sell within 1 day to lock in current market value.',
  },
];

export default function WhyRecommendation() {
  return (
    <section id="why-recommendation" className="scroll-mt-24">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
              <Lightbulb className="h-6 w-6 text-amber-800" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
              Why this recommendation?
            </h2>
          </div>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-stone-700">
            Every suggestion is grounded in real costs and market data. Here's the transparent reasoning behind recommending Market A (Madurai Mattuthavani) for your 2,000 kg of tomatoes.
          </p>
        </div>

        {/* Explanation Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {WHY_POINTS.map((point, idx) => {
            const Icon = point.icon;
            return (
              <article
                key={idx}
                className="rounded-[1.75rem] bg-white p-6 ring-1 ring-stone-200 hover:ring-emerald-200 transition sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-extrabold text-emerald-950">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">{point.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Cost Breakdown Comparison */}
        <div className="rounded-[1.75rem] bg-gradient-to-br from-emerald-50 to-lime-50 p-8 ring-1 ring-emerald-200 sm:p-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-extrabold text-emerald-950">Transparent Cost Breakdown</h3>
              <p className="mt-1 text-sm text-stone-600">2,000 kg @ ₹24/kg at Madurai Mattuthavani</p>
            </div>
            <DemoBadge />
          </div>

          <div className="space-y-3">
            {[
              { label: 'Gross Market Price', value: '₹48,000', color: 'bg-emerald-600' },
              { label: 'Transport (15 km)', value: '-₹3,200', color: 'bg-rose-500' },
              { label: 'Mandi Fees (2%)', value: '-₹960', color: 'bg-rose-500' },
              { label: 'Handling & Loading', value: '-₹1,200', color: 'bg-rose-500' },
              { label: 'Spoilage Risk (3%)', value: '-₹4,400', color: 'bg-rose-500' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-sm font-semibold text-emerald-900">{item.label}</span>
                <span className={`text-lg font-extrabold text-white px-4 py-2 rounded-xl ${item.color}`}>
                  {item.value}
                </span>
              </div>
            ))}
            <div className="pt-4 border-t-2 border-emerald-300 flex items-center justify-between">
              <span className="text-lg font-extrabold text-emerald-950">NET REALIZATION</span>
              <span className="text-2xl font-extrabold text-emerald-700 px-6 py-3 rounded-2xl bg-white ring-2 ring-emerald-600">
                ₹38,240
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-emerald-200">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-emerald-900">
                <strong>Key insight:</strong> A market offering ₹28/kg but 200 km away would cost you ₹8,000 in transport + risk, netting only ₹37,200 — ₹1,040 less than the recommended market.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
