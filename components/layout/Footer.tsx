import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-4 border-t border-emerald-900/10 bg-emerald-950 text-emerald-50">
      <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
        <p className="text-lg font-extrabold tracking-tight">UZHAVAR THUNAI AI</p>
        <p className="mt-1 text-sm font-medium text-amber-200">உழவர் துணை AI</p>
        <p className="mt-3 text-sm font-medium text-emerald-200/90">
          AI-Powered Farmer Decision Intelligence
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-widest text-emerald-300/80">
          <span>Smart India Hackathon 2026</span>
          <span className="h-1 w-1 rounded-full bg-emerald-400" />
          <span>SIH26132</span>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-emerald-200/60">
          Independent student innovation prototype. Not an official government website. Figures
          shown are demo data, not live market or department feeds.
        </p>
      </div>
    </footer>
  );
}
