import React from 'react';
import { Info } from 'lucide-react';

export default function DemoDataNotice() {
  return (
    <div className="bg-amber-50/90 border border-amber-200/80 rounded-2xl p-4 flex items-start space-x-3 text-amber-900 text-xs shadow-sm">
      <div className="h-6 w-6 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
        <Info className="w-3.5 h-3.5" />
      </div>
      <div className="space-y-1">
        <div className="font-bold text-amber-950 flex items-center space-x-2">
          <span>DEMO DATA / ILLUSTRATIVE PROTOTYPE DATA</span>
          <span className="bg-amber-200/70 text-amber-900 px-2 py-0.5 rounded text-[10px] font-semibold">
            SIH 2026 Grounding
          </span>
        </div>
        <p className="text-amber-800/90 leading-relaxed">
          Market prices, logistics freight tariffs, cold storage rates, and buyer opportunities shown in this prototype are grounded illustrative datasets for testing and demonstration. They are not live government feeds or verified real-world tenders.
        </p>
      </div>
    </div>
  );
}
