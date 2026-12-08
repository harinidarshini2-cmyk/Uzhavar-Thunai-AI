'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';
import { EXAMPLE_QUERIES, LANGUAGES } from '@/lib/demo-data';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/cn';

export default function FarmerQueryPreview() {
  const { language, setLanguage, current } = useLanguage();
  const query = EXAMPLE_QUERIES[language];

  return (
    <section id="query" className="scroll-mt-24">
      <div className="rounded-[1.75rem] bg-gradient-to-br from-white via-emerald-50/30 to-white p-8 shadow-[0_18px_50px_-24px_rgba(20,83,45,0.35)] ring-1 ring-stone-200/80 sm:p-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <MessageSquare className="h-5 w-5 text-emerald-700" />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Example farmer questions</p>
        </div>
        
        <h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
          Ask the way you speak
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600">
          Pick a language and see how your question might sound. Uzhavar Thunai AI understands farming in Tamil, English, Hindi, Gujarati, and more.
        </p>

        {/* Current question display */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Your language: {current.name}</p>
            <span className="text-xs font-semibold text-stone-500">{current.code}</span>
          </div>
          <blockquote className="rounded-3xl bg-gradient-to-br from-emerald-900 to-emerald-950 p-6 text-lg font-semibold leading-relaxed text-amber-50 sm:p-8 sm:text-xl ring-1 ring-emerald-700/50 shadow-lg">
            "{query.text}"
          </blockquote>
        </div>

        {/* Language buttons */}
        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-4">Switch language to see the question</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={cn(
                  'min-h-16 rounded-2xl p-4 text-left ring-1 transition hover:-translate-y-0.5',
                  language === lang.code
                    ? 'bg-gradient-to-br from-emerald-50 to-lime-50 ring-emerald-600 shadow-md border-2 border-emerald-400'
                    : 'bg-white ring-stone-200 hover:bg-stone-50 hover:ring-stone-300'
                )}
              >
                <span className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                  {EXAMPLE_QUERIES[lang.code].label}
                </span>
                <span className="block text-sm font-semibold leading-snug text-stone-800 line-clamp-2">
                  {EXAMPLE_QUERIES[lang.code].text}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
