'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LANGUAGES } from '@/lib/demo-data';
import { useLanguage } from '@/context/LanguageContext';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#query', label: 'Ask' },
  { href: '#decision', label: 'Decision' },
  { href: '#what-if', label: 'What-If' },
  { href: '#roles', label: 'Enter' },
];

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-[#f6f1e7]/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-800 text-xl" aria-hidden>
            🌾
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-extrabold tracking-tight text-emerald-950">
              UZHAVAR THUNAI AI
            </span>
            <span className="block truncate text-[11px] font-medium text-stone-600">
              உழவர் துணை AI · Farmer Decision Intelligence
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-stone-700 transition hover:bg-emerald-50 hover:text-emerald-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div
          className="hidden rounded-2xl bg-white p-1 shadow-sm ring-1 ring-stone-200 md:flex"
          role="group"
          aria-label="Language"
        >
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={cn(
                'min-h-11 rounded-xl px-2.5 py-1.5 text-xs font-bold transition',
                language === lang.code
                  ? 'bg-emerald-800 text-white'
                  : 'text-stone-600 hover:bg-stone-100'
              )}
            >
              {lang.native}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl bg-white text-emerald-900 shadow-sm ring-1 ring-stone-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-[#f6f1e7] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-stone-800 hover:bg-emerald-50"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={cn(
                  'min-h-12 rounded-xl px-3 py-2 text-sm font-bold ring-1',
                  language === lang.code
                    ? 'bg-emerald-800 text-white ring-emerald-800'
                    : 'bg-white text-stone-700 ring-stone-200'
                )}
              >
                {lang.native}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
