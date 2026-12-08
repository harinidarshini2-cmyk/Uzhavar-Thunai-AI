import React from 'react';
import { Building2, Sprout } from 'lucide-react';

export default function RoleEntryCards() {
  return (
    <section id="roles" className="scroll-mt-24">
      <h2 className="text-3xl font-extrabold tracking-tight text-emerald-950">Who is this for?</h2>
      <p className="mt-2 text-sm text-stone-600">Entry cards only. No login or backend action is attached.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <article className="rounded-[1.75rem] bg-white p-6 ring-1 ring-stone-200 sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-800 text-white">
            <Sprout className="h-6 w-6" />
          </span>
          <h3 className="mt-4 text-2xl font-extrabold text-emerald-950">Farmer</h3>
          <p className="mt-2 text-base leading-relaxed text-stone-600">
            Get personalized selling intelligence
          </p>
          <a
            href="#decision"
            className="mt-6 inline-flex min-h-14 items-center justify-center rounded-2xl bg-emerald-800 px-6 text-sm font-extrabold text-white hover:bg-emerald-700"
          >
            Open farmer view
          </a>
        </article>
        <article className="rounded-[1.75rem] bg-emerald-900 p-6 text-white sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-emerald-950">
            <Building2 className="h-6 w-6" />
          </span>
          <h3 className="mt-4 text-2xl font-extrabold">Institutional Buyer / FPO</h3>
          <p className="mt-2 text-base leading-relaxed text-emerald-100">
            Discover procurement opportunities
          </p>
          <a
            href="#how-it-works"
            className="mt-6 inline-flex min-h-14 items-center justify-center rounded-2xl bg-amber-400 px-6 text-sm font-extrabold text-emerald-950 hover:bg-amber-300"
          >
            Open buyer / FPO view
          </a>
        </article>
      </div>
    </section>
  );
}
