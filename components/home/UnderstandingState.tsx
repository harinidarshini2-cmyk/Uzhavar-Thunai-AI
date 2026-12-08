'use client';

import React, { useEffect, useState } from 'react';
import { Loader, CheckCircle2, Zap } from 'lucide-react';
import DemoBadge from '@/components/common/DemoBadge';

const ANALYSIS_STEPS = [
  { icon: '📍', label: 'Analyzing market location' },
  { icon: '💰', label: 'Comparing price channels' },
  { icon: '🚛', label: 'Calculating transport costs' },
  { icon: '📊', label: 'Estimating spoilage risk' },
  { icon: '✨', label: 'Computing net realization' },
];

export default function UnderstandingState() {
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCompleted((prev) => {
        if (prev < ANALYSIS_STEPS.length) {
          return prev + 1;
        }
        return prev;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="understanding" className="scroll-mt-24">
      <div className="rounded-[1.75rem] bg-gradient-to-br from-emerald-50 to-lime-50 p-8 ring-1 ring-emerald-200 sm:p-10">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-10 w-10 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                <Zap className="h-5 w-5" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
                Understanding your harvest...
              </h2>
            </div>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-emerald-800">
              Our decision engine is analyzing market opportunities, costs, and risks to find the best selling strategy for you.
            </p>
          </div>
          <DemoBadge />
        </div>

        {/* Analysis Steps */}
        <div className="space-y-3">
          {ANALYSIS_STEPS.map((step, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 rounded-2xl p-4 transition-all duration-300 ${
                index < completed
                  ? 'bg-white ring-1 ring-emerald-200'
                  : index === completed
                    ? 'bg-white ring-2 ring-emerald-600'
                    : 'bg-white/50 ring-1 ring-emerald-100'
              }`}
            >
              {/* Status indicator */}
              <div className="flex-shrink-0">
                {index < completed ? (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600">
                    <CheckCircle2 className="h-5 w-5 text-white" />
                  </div>
                ) : index === completed ? (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 animate-spin">
                    <Loader className="h-5 w-5 text-white" />
                  </div>
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-200" />
                )}
              </div>

              {/* Label */}
              <span
                className={`text-sm font-semibold transition-all ${
                  index <= completed ? 'text-emerald-900' : 'text-stone-500'
                }`}
              >
                {step.label}
              </span>

              {/* Checkmark */}
              {index < completed && <div className="ml-auto text-emerald-600">✓</div>}
            </div>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="mt-8 w-full bg-emerald-100 rounded-full h-2 overflow-hidden ring-1 ring-emerald-200">
          <div
            className="h-full bg-gradient-to-r from-emerald-600 to-lime-500 transition-all duration-300 ease-out"
            style={{ width: `${(completed / ANALYSIS_STEPS.length) * 100}%` }}
          />
        </div>

        {completed === ANALYSIS_STEPS.length && (
          <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-emerald-200">
            <p className="text-sm font-semibold text-emerald-900">
              ✓ Analysis complete! Scroll below to see your personalized recommendation and market comparison.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
