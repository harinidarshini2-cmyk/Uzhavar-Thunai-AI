import React from 'react';
import { ArrowDown, MessageSquareText, Scale, Sprout, Wallet } from 'lucide-react';

const STEPS = [
  { title: 'Tell us the harvest', body: 'Crop, quantity, place and quality — in text.', icon: Sprout },
  { title: 'See the market picture', body: 'Prices, distance and charges, shown plainly.', icon: MessageSquareText },
  { title: 'Compare take-home money', body: 'Net realization after costs and risk.', icon: Scale },
  { title: 'Choose where and when', body: 'A clear selling path you can explain.', icon: Wallet },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24">
      <h2 className="text-center text-3xl font-extrabold tracking-tight text-emerald-950">
        How it works
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-stone-600">
        Built so a farmer can follow the path in a few seconds — not a software dashboard.
      </p>
      <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="relative rounded-3xl bg-white p-5 ring-1 ring-stone-200">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold text-emerald-800">0{index + 1}</span>
                <Icon className="h-5 w-5 text-emerald-800" />
              </div>
              <h3 className="font-extrabold text-emerald-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.body}</p>
              {index < STEPS.length - 1 && (
                <ArrowDown className="absolute -bottom-3 right-5 hidden h-4 w-4 text-emerald-700 lg:block lg:-right-3 lg:bottom-1/2 lg:rotate-[-90deg]" aria-hidden />
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
