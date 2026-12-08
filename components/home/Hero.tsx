'use client';

import React from 'react';
import { ArrowRight, Mic } from 'lucide-react';
import SafePhoto from '@/components/common/SafePhoto';
import { LANGUAGES } from '@/lib/demo-data';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/cn';

export default function Hero() {
  const { language, setLanguage } = useLanguage();

  return (
    <section id="home" className="relative isolate min-h-[92vh] overflow-hidden scroll-mt-24">
      <SafePhoto
        src="/images/hero-farmer-field.png"
        alt="Farmer walking through green crop fields in rural India at harvest light"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fallbackClassName="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/92 via-emerald-950/78 to-emerald-900/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-emerald-950/30" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-between px-4 pb-14 pt-28 sm:px-6 sm:pb-16 lg:justify-center lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-amber-200">உழவர் துணை AI</p>
          <p className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            UZHAVAR THUNAI AI
          </p>
          <p className="mt-2 text-sm font-semibold text-emerald-100 sm:text-base">
            AI-Powered Farmer Decision Intelligence
          </p>

          <h1 className="mt-8 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Make the right selling decision for your harvest.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-emerald-50/95 sm:text-lg lg:text-xl">
            Understand market opportunities, transport and handling costs, spoilage risk and potential net realization — before you load the crop.
          </p>

          {/* Language Selector */}
          <div className="mt-8">
            <p className="text-xs font-semibold tracking-wider text-emerald-200 uppercase mb-3">Choose your language</p>
            <div
              className="inline-flex flex-wrap gap-2 rounded-2xl bg-black/25 p-2 ring-1 ring-white/20 backdrop-blur"
              role="group"
              aria-label="Language selector"
            >
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={cn(
                    'min-h-11 rounded-xl px-3 py-2 text-sm font-bold transition',
                    language === lang.code
                      ? 'bg-amber-400 text-emerald-950'
                      : 'text-white hover:bg-white/10'
                  )}
                >
                  {lang.native}
                </button>
              ))}
            </div>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#voice"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-amber-400 px-7 py-3 text-base font-extrabold text-emerald-950 shadow-lg shadow-amber-900/30 transition hover:bg-amber-300 hover:shadow-xl active:scale-95"
            >
              <Mic className="h-5 w-5" />
              Ask by Voice
            </a>
            <a
              href="#harvest"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-white/10 px-7 py-3 text-base font-bold text-white ring-1 ring-white/35 backdrop-blur transition hover:bg-white/20"
            >
              Tell Your Harvest
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Trust line at bottom */}
        <div className="flex items-center gap-2 text-sm text-emerald-100/80">
          <span className="h-1 w-8 rounded-full bg-amber-400" />
          <span>Transparent, offline-first decision support for Indian farmers</span>
        </div>
      </div>
    </section>
  );
}
