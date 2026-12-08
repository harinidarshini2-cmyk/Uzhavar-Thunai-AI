import React from 'react';
import { LANGUAGE_HORIZON } from '@/lib/demo-data';
import { cn } from '@/lib/cn';

export default function LanguageHorizon() {
  return (
    <section id="languages" className="scroll-mt-24">
      <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-stone-200 sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950">
          Built for many Indian languages
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
          Language is a display layer. Decision numbers stay language-independent, so Tamil,
          English, Hindi, Gujarati and later languages can be added without rewriting the core.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {LANGUAGE_HORIZON.map((lang) => (
            <li
              key={lang.code}
              className={cn(
                'rounded-full px-3 py-2 text-sm font-semibold ring-1',
                lang.active
                  ? 'bg-emerald-800 text-white ring-emerald-800'
                  : 'bg-stone-50 text-stone-700 ring-dashed ring-stone-300'
              )}
            >
              {lang.native}
              <span className="ml-1.5 text-xs font-medium opacity-80">{lang.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
