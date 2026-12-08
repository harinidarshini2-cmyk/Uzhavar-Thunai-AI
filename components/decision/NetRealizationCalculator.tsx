'use client';

import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRight, CheckCircle2, TrendingUp, DollarSign, Truck, Warehouse, Percent, ShieldCheck, ListOrdered, FileText } from 'lucide-react';

interface CalculationCosts {
  transport: number;
  loading: number;
  unloading: number;
  direct_handling: number;
  total_handling: number;
  market_charges: number;
  storage: number;
  spoilage_loss_value: number;
}

interface CalculationResult {
  crop: string;
  initial_quantity_kg: number;
  market_price_per_kg: number;
  spoilage_quantity_kg: number;
  effective_sale_quantity_kg: number;
  gross_sale_value: number;
  costs: CalculationCosts;
  total_deductions: number;
  expected_net_realization: number;
  net_realization_per_kg: number;
  net_realization_per_tonne: number;
  cost_percentage: number;
  calculation_trace: string[];
  assumptions: string[];
  timestamp: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export default function NetRealizationCalculator() {
  // Input parameters (Defaults matching the SIH demo scenario: Madurai Tomato 2,000 kg)
  const [crop, setCrop] = useState('Tomato');
  const [quantityKg, setQuantityKg] = useState<number>(2000);
  const [marketPricePerKg, setMarketPricePerKg] = useState<number>(28.0);
  const [targetMarket, setTargetMarket] = useState('Madurai Mattuthavani Regulated Market');
  const [transportDistanceKm, setTransportDistanceKm] = useState<number>(15.0);
  const [transportRatePerKm, setTransportRatePerKm] = useState<number>(22.0);
  const [storageDays, setStorageDays] = useState<number>(0);
  const [spoilageRatePct, setSpoilageRatePct] = useState<number>(3.0);
  const [mandiCessPercent, setMandiCessPercent] = useState<number>(1.0);

  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        crop,
        quantity_kg: Number(quantityKg),
        market_price_per_kg: Number(marketPricePerKg),
        farmer_location: 'Madurai',
        target_market: targetMarket,
        transport_distance_km: Number(transportDistanceKm),
        transport_rate_per_km: Number(transportRatePerKm),
        min_transport_trip_cost: 400.0,
        loading_cost_per_kg: 0.20,
        unloading_cost_per_kg: 0.15,
        direct_handling_cost: 0.0,
        mandi_cess_percent: Number(mandiCessPercent),
        mandi_user_fee: 50.0,
        storage_days: Number(storageDays),
        storage_rate_per_kg_day: 0.15,
        spoilage_rate: Number(spoilageRatePct) / 100.0,
      };

      const res = await fetch(`${API_BASE_URL}/api/v1/decision/net-realization`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Calculation error: HTTP ${res.status}`);
      }

      const data: CalculationResult = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to connect to backend engine');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculate();
  }, [quantityKg, marketPricePerKg, transportDistanceKm, transportRatePerKm, storageDays, spoilageRatePct, mandiCessPercent]);

  // Preset Handlers
  const applyMaduraiDefault = () => {
    setCrop('Tomato');
    setQuantityKg(2000);
    setMarketPricePerKg(28.0);
    setTargetMarket('Madurai Mattuthavani Regulated Market');
    setTransportDistanceKm(15.0);
    setTransportRatePerKm(22.0);
    setStorageDays(0);
    setSpoilageRatePct(3.0);
  };

  const applyOddanchatramPreset = () => {
    setCrop('Tomato');
    setQuantityKg(2000);
    setMarketPricePerKg(31.5);
    setTargetMarket('Oddanchatram Vegetable Market');
    setTransportDistanceKm(88.0);
    setTransportRatePerKm(22.0);
    setStorageDays(0);
    setSpoilageRatePct(4.5);
  };

  const applyChennaiPreset = () => {
    setCrop('Tomato');
    setQuantityKg(5000);
    setMarketPricePerKg(36.0);
    setTargetMarket('Chennai Koyambedu Wholesale Market');
    setTransportDistanceKm(460.0);
    setTransportRatePerKm(35.0);
    setStorageDays(1);
    setSpoilageRatePct(6.0);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-md shadow-emerald-200">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg">
              Deterministic Net Realization Engine
            </h3>
            <p className="text-xs text-slate-500">
              Rule-based arithmetic deducting logistics, handling, mandi cess, storage, and spoilage loss
            </p>
          </div>
        </div>

        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 self-start sm:self-auto">
          <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
          Rules Calculate • Zero Hallucination
        </span>
      </div>

      {/* Preset Quick Selectors */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Demo Grounding Scenarios
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={applyMaduraiDefault}
            className="p-3 rounded-2xl border border-emerald-300 bg-emerald-50/50 hover:bg-emerald-100/70 text-left transition-all text-xs"
          >
            <span className="font-bold text-emerald-950 block">Madurai Local (Demo Scenario)</span>
            <span className="text-slate-500">2,000 kg @ ₹28.0/kg • 15 km transit</span>
          </button>
          <button
            type="button"
            onClick={applyOddanchatramPreset}
            className="p-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition-all text-xs"
          >
            <span className="font-bold text-slate-800 block">Oddanchatram Mandi</span>
            <span className="text-slate-500">2,000 kg @ ₹31.5/kg • 88 km transit</span>
          </button>
          <button
            type="button"
            onClick={applyChennaiPreset}
            className="p-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left transition-all text-xs"
          >
            <span className="font-bold text-slate-800 block">Chennai Koyambedu Hub</span>
            <span className="text-slate-500">5,000 kg @ ₹36.0/kg • 460 km transit</span>
          </button>
        </div>
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Qty */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Harvest Volume (kg)</label>
          <input
            type="number"
            value={quantityKg}
            onChange={(e) => setQuantityKg(Math.max(1, Number(e.target.value)))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
        </div>

        {/* Market Price */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Mandi Price (₹/kg)</label>
          <input
            type="number"
            step="0.5"
            value={marketPricePerKg}
            onChange={(e) => setMarketPricePerKg(Math.max(0, Number(e.target.value)))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
        </div>

        {/* Distance */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Transit Distance (km)</label>
          <input
            type="number"
            value={transportDistanceKm}
            onChange={(e) => setTransportDistanceKm(Math.max(0, Number(e.target.value)))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
        </div>

        {/* Storage Days */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Storage Duration (Days)</label>
          <input
            type="number"
            value={storageDays}
            onChange={(e) => setStorageDays(Math.max(0, Number(e.target.value)))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Advanced Parameters Slider Strip */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <div className="flex justify-between font-semibold text-slate-700 mb-1">
            <span>Estimated Spoilage Rate:</span>
            <span className="text-emerald-700">{spoilageRatePct}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            step="0.5"
            value={spoilageRatePct}
            onChange={(e) => setSpoilageRatePct(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <div className="flex justify-between font-semibold text-slate-700 mb-1">
            <span>Mandi Cess & Commission:</span>
            <span className="text-emerald-700">{mandiCessPercent}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="5"
            step="0.25"
            value={mandiCessPercent}
            onChange={(e) => setMandiCessPercent(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>

      {/* Results Display */}
      {result && (
        <div className="space-y-6 pt-2">
          {/* Primary Take-Home Badge Card */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
              Expected Net Realization (Take-Home Payout)
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="text-4xl sm:text-5xl font-extrabold text-white">
                ₹{result.expected_net_realization.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
              <div className="text-right sm:text-right">
                <span className="text-emerald-300 font-bold text-lg">
                  ₹{result.net_realization_per_kg.toFixed(2)}
                </span>
                <span className="text-slate-400 text-xs ml-1">/ kg</span>
                <div className="text-xs text-slate-400">
                  (₹{result.net_realization_per_tonne.toLocaleString('en-IN')}/Tonne)
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-700/60 text-xs">
              <div>
                <span className="text-slate-400 block">Gross Sale Value</span>
                <span className="font-bold text-slate-200">
                  ₹{result.gross_sale_value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Total Deductions</span>
                <span className="font-bold text-amber-300">
                  -₹{result.total_deductions.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Effective Sale Qty</span>
                <span className="font-bold text-slate-200">
                  {result.effective_sale_quantity_kg.toLocaleString()} kg
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Cost / Loss Share</span>
                <span className="font-bold text-slate-200">
                  {result.cost_percentage.toFixed(1)}% of potential
                </span>
              </div>
            </div>
          </div>

          {/* Itemized Cost Waterfall Grid */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3">Itemized Deductions & Cost Breakdown</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-500 block mb-1">Logistics Freight</span>
                <span className="font-bold text-slate-900 text-sm">₹{result.costs.transport.toFixed(2)}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-500 block mb-1">Loading & Unloading</span>
                <span className="font-bold text-slate-900 text-sm">₹{result.costs.total_handling.toFixed(2)}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-500 block mb-1">Mandi Fees & Cess</span>
                <span className="font-bold text-slate-900 text-sm">₹{result.costs.market_charges.toFixed(2)}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-500 block mb-1">Holding & Storage</span>
                <span className="font-bold text-slate-900 text-sm">₹{result.costs.storage.toFixed(2)}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-500 block mb-1">Spoilage Loss ({result.spoilage_quantity_kg} kg)</span>
                <span className="font-bold text-amber-700 text-sm">₹{result.costs.spoilage_loss_value.toFixed(2)}</span>
              </div>
              <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
                <span className="text-emerald-800 block mb-1">Total Deductions</span>
                <span className="font-bold text-emerald-950 text-sm">₹{result.total_deductions.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Transparent Calculation Trace */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs">
              <ListOrdered className="w-4 h-4 text-emerald-600" />
              <span>Trust-by-Design: Step-by-Step Calculation Trace</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600 font-mono">
              {result.calculation_trace.map((step, idx) => (
                <li key={idx} className="bg-white px-3 py-1.5 rounded-lg border border-slate-200/60">
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Explicit Assumptions List */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 text-xs">
            <div className="flex items-center space-x-2 text-slate-900 font-bold">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>Explicit Assumptions</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-500 text-[11px]">
              {result.assumptions.map((asm, idx) => (
                <li key={idx}>{asm}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
