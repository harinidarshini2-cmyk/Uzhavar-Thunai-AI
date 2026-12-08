import React from 'react';
import { CalendarClock, CircleHelp, Coins, MapPin, Truck } from 'lucide-react';

const ITEMS = [
  {
    key: 'WHERE',
    title: 'Best market opportunity',
    body: 'Compare nearby mandis and buyers by take-home value, not board price alone.',
    icon: MapPin,
  },
  {
    key: 'WHEN',
    title: 'Recommended selling window',
    body: 'See whether selling now or holding a short time is likely to help or hurt.',
    icon: CalendarClock,
  },
  {
    key: 'HOW MUCH',
    title: 'Quantity to sell',
    body: 'Decide how much of the lot to move today versus keep back.',
    icon: Coins,
  },
  {
    key: 'HOW',
    title: 'Selling / logistics strategy',
    body: 'Choose a practical path: local mandi, aggregation, or longer haul.',
    icon: Truck,
  },
  {
    key: 'WHY',
    title: 'Transparent explanation',
    body: 'Every suggestion will show the cost and risk reasons behind it.',
    icon: CircleHelp,
  },
] as const;

export default function DecisionPreview() {
  return (
    <section id="decision" className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            Prototype / foundation interface
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-emerald-950">
            Decision intelligence preview
          </h2>
        </div>
        <span className="rounded-full bg-stone-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-700">
          Visual preview
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.key}
              className={cnCard(item.key === 'WHY')}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[11px] font-extrabold tracking-[0.18em] text-amber-200">
                  {item.key}
                </span>
                <Icon className="h-5 w-5 text-amber-200" />
              </div>
              <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">{item.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function cnCard(highlight: boolean) {
  return highlight
    ? 'rounded-[1.75rem] bg-emerald-900 p-6 text-white shadow-lg ring-1 ring-emerald-700 sm:col-span-2 lg:col-span-1'
    : 'rounded-[1.75rem] bg-emerald-950 p-6 text-white ring-1 ring-emerald-900';
}
