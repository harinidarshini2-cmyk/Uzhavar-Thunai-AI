'use client';

import React, { useState } from 'react';
import DemoDataNotice from '@/components/common/DemoDataNotice';
import Hero from '@/components/home/Hero';
import HowItWorks from '@/components/home/HowItWorks';
import FarmerQueryPreview from '@/components/home/FarmerQueryPreview';
import VoiceAssistantCard from '@/components/home/VoiceAssistantCard';
import HarvestCard from '@/components/home/HarvestCard';
import UnderstandingState from '@/components/home/UnderstandingState';
import MarketComparison from '@/components/home/MarketComparison';
import DecisionJourney from '@/components/home/DecisionJourney';
import DecisionPreview from '@/components/home/DecisionPreview';
import NetRealizationFlow from '@/components/home/NetRealizationFlow';
import WhyRecommendation from '@/components/home/WhyRecommendation';
import WhatIfSection from '@/components/home/WhatIfSection';
import TrustSection from '@/components/home/TrustSection';
import RoleEntryCards from '@/components/home/RoleEntryCards';
import LanguageHorizon from '@/components/home/LanguageHorizon';

export default function HomePage() {
  const [showUnderstanding, setShowUnderstanding] = useState(false);

  return (
    <div>
      <Hero />
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-16 sm:px-6 sm:py-14 lg:px-8">
        <DemoDataNotice />
        
        {/* Main decision journey flow */}
        <div id="journey" className="space-y-8">
          <DecisionJourney />
        </div>
        
        {/* How it works overview */}
        <HowItWorks />
        
        {/* Example farmer questions in multiple languages */}
        <FarmerQueryPreview />
        
        {/* Voice/Text input interface */}
        <VoiceAssistantCard />
        
        {/* Harvest details form */}
        <HarvestCard onSubmit={() => setShowUnderstanding(true)} />
        
        {/* Interactive understanding/analyzing state */}
        {showUnderstanding && (
          <UnderstandingState />
        )}
        
        {/* Market recommendation & comparison */}
        {showUnderstanding && (
          <section id="market-section" className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-extrabold tracking-tight text-emerald-950">
                🎯 Your Best Selling Strategy
              </h2>
              <p className="max-w-3xl text-base leading-relaxed text-stone-700">
                Based on your harvest details, here's the market that maximizes your net take-home after all costs and risks.
              </p>
            </div>
            <MarketComparison />
          </section>
        )}
        
        {/* Decision intelligence breakdown */}
        <DecisionPreview />
        
        {/* Why this recommendation explanation */}
        {showUnderstanding && (
          <WhyRecommendation />
        )}
        
        {/* Net realization details */}
        <NetRealizationFlow />
        
        {/* What-if simulation */}
        <WhatIfSection />
        
        {/* Trust & transparency section */}
        <TrustSection />
        
        {/* Language support horizon */}
        <LanguageHorizon />
        
        {/* Role entry cards */}
        <RoleEntryCards />
      </div>
    </div>
  );
}
