import React from 'react';
import { TrendingUp, Shield, Sparkles, AlertCircle } from 'lucide-react';
import { DEMO_MARKETS, inr } from '@/lib/demo-data';
import DemoBadge from '@/components/common/DemoBadge';
import { cn } from '@/lib/cn';

export default function MarketComparison() {
  const recommendedMarket = DEMO_MARKETS.find(m => m.recommended);
  
  return (
    <section id="markets" className="scroll-mt-24">
      <div className="mb-8">
        <div className="rounded-[1.75rem] bg-gradient-to-r from-emerald-50 to-emerald-100/50 p-6 ring-1 ring-emerald-200 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-emerald-700" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-800">Recommended Decision</h3>
              </div>
              <p className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
                {recommendedMarket?.name}
              </p>
              <p className="mt-2 text-base text-emerald-800">
                {recommendedMarket?.place} · {recommendedMarket?.pricePerKg}₹/kg
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-900">
                This market offers the best take-home value after accounting for transport, handling, spoilage risk, and mandi fees.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shrink-0">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">Expected Take Home</p>
              <p className="text-3xl font-extrabold text-emerald-950">
                {inr(recommendedMarket?.net || 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Section */}
      <div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950">Compare all markets</h2>
            <p className="mt-2 text-sm text-stone-600">
              Higher posted price doesn't always mean more money in your pocket.
            </p>
          </div>
          <DemoBadge />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {DEMO_MARKETS.map((market) => (
            <article
              key={market.id}
              className={cn(
                'relative rounded-[1.75rem] p-6 shadow-sm ring-1 transition hover:-translate-y-0.5 hover:shadow-lg',
                market.recommended
                  ? 'bg-emerald-900 text-white ring-emerald-700 shadow-emerald-900/20 border-2 border-amber-400/50'
                  : 'bg-white text-stone-900 ring-stone-200'
              )}
            >
              {market.recommended && (
                <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-950">
                  <Sparkles className="h-3 w-3" />
                  AI Recommended
                </span>
              )}
              <h3 className="text-xl font-extrabold">{market.name}</h3>
              <p className={cn('mt-1 text-sm', market.recommended ? 'text-emerald-100' : 'text-stone-500')}>
                {market.place}
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className={market.recommended ? 'text-emerald-200' : 'text-stone-500'}>Price</dt>
                  <dd className="font-bold">₹{market.pricePerKg}/kg</dd>
                </div>
                <div className="flex justify-between">
                  <dt className={market.recommended ? 'text-emerald-200' : 'text-stone-500'}>Transport</dt>
                  <dd className="font-bold">{inr(market.transport)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className={market.recommended ? 'text-emerald-200' : 'text-stone-500'}>Risk</dt>
                  <dd className="inline-flex items-center gap-1 font-bold">
                    <Shield className="h-3.5 w-3.5" />
                    {market.risk}
                  </dd>
                </div>
              </dl>
              <div
                className={cn(
                  'mt-6 rounded-2xl px-4 py-4',
                  market.recommended ? 'bg-white/10' : 'bg-emerald-50'
                )}
              >
                <p className={cn('text-xs font-bold uppercase tracking-wider', market.recommended ? 'text-amber-200' : 'text-emerald-800')}>
                  Net Realization
                </p>
                <p className="mt-1 text-3xl font-extrabold">{inr(market.net)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
