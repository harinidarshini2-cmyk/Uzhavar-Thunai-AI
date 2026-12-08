'use client';

import React, { useState } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { FUTURE_LANGUAGES, LANGUAGES } from '@/lib/demo-data';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/cn';
import DemoBadge from '@/components/common/DemoBadge';

export default function VoiceAssistantCard() {
  const { language, setLanguage, current } = useLanguage();
  const [listening, setListening] = useState(false);
  const [recognized, setRecognized] = useState('');

  return (
    <section id="voice" className="scroll-mt-24">
      <div className="rounded-[1.75rem] bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 p-8 text-emerald-50 shadow-[0_20px_60px_-12px_rgba(6,78,59,0.4)] sm:p-10 md:p-12 ring-1 ring-emerald-700/50">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Text and Info */}
          <div className="flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center">
                  <Volume2 className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-200">Ask in your voice</p>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Speak your question
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-emerald-100/80">
                Tell us about your harvest in your own language. The AI understands farming context and returns clear recommendations.
              </p>
            </div>

            {/* Language Selection */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-emerald-200">Select language:</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={cn(
                      'min-h-14 rounded-xl px-3 py-2 text-sm transition ring-2 font-semibold',
                      language === lang.code
                        ? 'bg-amber-400 text-emerald-950 ring-amber-300 shadow-lg'
                        : 'bg-white/10 text-emerald-50 ring-white/20 hover:bg-white/15'
                    )}
                  >
                    <span className="block font-extrabold">{lang.native}</span>
                    <span className="block text-[11px] opacity-80">{lang.name}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-emerald-300 font-medium">Active: {current.localeLabel}</p>
            </div>

            {/* Demo Notice */}
            <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <div className="flex items-start gap-2">
                <DemoBadge className="shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-emerald-100/80">
                  Speech recognition and language processing are under development. This demo shows the UI flow and decision framework.
                </p>
              </div>
            </div>
          </div>

          {/* Voice Interface */}
          <div className="flex flex-col items-center justify-center gap-8 rounded-3xl bg-gradient-to-b from-emerald-900/40 to-emerald-950/40 p-8 ring-1 ring-white/10">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-200 mb-2">
                Ready to listen
              </p>
              <p className="text-sm text-emerald-200">
                {listening ? 'Listening...' : 'Tap microphone to start'}
              </p>
            </div>

            {/* Main Microphone Button */}
            <button
              type="button"
              onClick={() => {
                setListening(!listening);
                if (!listening) {
                  setRecognized('');
                }
              }}
              className={cn(
                'group flex h-40 w-40 items-center justify-center rounded-full text-white shadow-2xl shadow-amber-900/40 transition active:scale-95',
                listening
                  ? 'bg-gradient-to-br from-rose-500 to-rose-600 ring-8 ring-rose-400/40 animate-pulse'
                  : 'bg-gradient-to-br from-amber-400 to-amber-500 hover:shadow-2xl hover:from-amber-300 hover:to-amber-400 ring-2 ring-amber-300/50'
              )}
              aria-pressed={listening}
              aria-label="Ask by voice"
            >
              {listening ? (
                <MicOff className="h-16 w-16" strokeWidth={1.5} />
              ) : (
                <Mic className="h-16 w-16 group-hover:scale-110 transition" strokeWidth={1.5} />
              )}
            </button>

            {/* Recognized Text Display */}
            {recognized && (
              <div className="w-full rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-200 mb-2">
                  Recognized
                </p>
                <blockquote className="text-lg font-semibold leading-relaxed text-emerald-100">
                  "{recognized}"
                </blockquote>
              </div>
            )}

            <a
              href="#harvest"
              className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-white/15 px-6 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
            >
              Continue to harvest details
            </a>
          </div>
        </div>

        {/* Future Languages */}
        <div className="mt-12 rounded-2xl border border-emerald-700/30 bg-white/5 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-3">
            Coming soon in more languages
          </p>
          <div className="flex flex-wrap gap-2">
            {FUTURE_LANGUAGES.map((lang) => (
              <span
                key={lang.code}
                className="rounded-full bg-emerald-900/40 px-3 py-1.5 text-xs font-medium text-emerald-100/70 ring-1 ring-dashed ring-emerald-700/40"
              >
                {lang.native}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
