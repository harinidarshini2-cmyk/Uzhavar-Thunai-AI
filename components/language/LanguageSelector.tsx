'use client';

import React, { useEffect, useState } from 'react';
import { Globe, MicOff, CheckCircle2 } from 'lucide-react';

interface LanguageConfig {
  code: string;
  locale: string;
  name: string;
  native_name: string;
  script: string;
  text_input: boolean;
  voice_input: boolean;
  voice_output: boolean;
  status: string;
  voice_note: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export default function LanguageSelector({
  selectedLanguage,
  onSelectLanguage,
}: {
  selectedLanguage: string;
  onSelectLanguage: (code: string) => void;
}) {
  const [languages, setLanguages] = useState<LanguageConfig[]>([
    {
      code: 'ta-IN',
      locale: 'ta_IN',
      name: 'Tamil',
      native_name: 'தமிழ்',
      script: 'Tamil',
      text_input: true,
      voice_input: false,
      voice_output: false,
      status: 'text-ready',
      voice_note: 'Voice — Coming in Milestone 4',
    },
    {
      code: 'en-IN',
      locale: 'en_IN',
      name: 'English',
      native_name: 'English',
      script: 'Latin',
      text_input: true,
      voice_input: false,
      voice_output: false,
      status: 'text-ready',
      voice_note: 'Voice — Coming in Milestone 4',
    },
    {
      code: 'hi-IN',
      locale: 'hi_IN',
      name: 'Hindi',
      native_name: 'हिन्दी',
      script: 'Devanagari',
      text_input: true,
      voice_input: false,
      voice_output: false,
      status: 'text-ready',
      voice_note: 'Voice — Coming in Milestone 4',
    },
    {
      code: 'gu-IN',
      locale: 'gu_IN',
      name: 'Gujarati',
      native_name: 'ગુજરાતી',
      script: 'Gujarati',
      text_input: true,
      voice_input: false,
      voice_output: false,
      status: 'text-ready',
      voice_note: 'Voice — Coming in Milestone 4',
    },
  ]);

  useEffect(() => {
    async function fetchLangs() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/languages`);
        if (res.ok) {
          const data = await res.json();
          setLanguages(data);
        }
      } catch (err) {
        console.warn('Using local fallback language registry:', err);
      }
    }
    fetchLangs();
  }, []);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Pluggable Multilingual Architecture</h3>
            <p className="text-xs text-slate-500">Universal language-independent decision core</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
          Registry Configured
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {languages.map((lang) => {
          const isSelected = selectedLanguage === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => onSelectLanguage(lang.code)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-500/20 shadow-sm'
                  : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-base font-bold text-slate-900">{lang.native_name}</span>
                {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
              </div>
              <div className="text-xs text-slate-500 font-medium">{lang.name}</div>
              <div className="mt-2.5 flex flex-wrap gap-1">
                <span className="inline-flex items-center text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                  Text Ready
                </span>
                <span className="inline-flex items-center text-[10px] text-slate-500 bg-slate-200/70 px-1.5 py-0.5 rounded">
                  <MicOff className="w-2.5 h-2.5 mr-0.5" />
                  Voice (M4)
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-[11px] text-slate-500 flex items-center justify-between">
        <span>
          <strong>Architecture Note:</strong> Extensible for Marathi, Telugu, Kannada, Malayalam, Bengali & all Indic languages via registry.
        </span>
        <span className="font-semibold text-slate-700 shrink-0 ml-2">No code duplication</span>
      </div>
    </div>
  );
}
