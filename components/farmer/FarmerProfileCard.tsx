'use client';

import React from 'react';
import { UserCheck, ShieldCheck, MapPin, Sprout, Scale, AlertCircle } from 'lucide-react';

export interface FarmerProfileState {
  farmer_id: string;
  full_name: string;
  phone_identifier: string;
  state: string;
  district: string;
  village: string;
  crops: string;
  quantity_range_kg: number;
  quality_grade: string;
  risk_preference: string;
  storage_availability: boolean;
  role: 'FARMER' | 'FPO' | 'BUYER';
  is_verified: boolean;
  verification_status: string;
}

export default function FarmerProfileCard({
  profile,
  onUpdateRole,
}: {
  profile: FarmerProfileState;
  onUpdateRole: (role: 'FARMER' | 'FPO' | 'BUYER') => void;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
      {/* Header & Verification Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="h-12 w-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-emerald-200">
            {profile.full_name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-slate-900 text-base">{profile.full_name}</h3>
              <span className="text-xs text-slate-400 font-mono">({profile.farmer_id})</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-500 mt-0.5">
              <span className="flex items-center">
                <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1" />
                {profile.village}, {profile.district}, {profile.state}
              </span>
              <span>•</span>
              <span>{profile.phone_identifier}</span>
            </div>
          </div>
        </div>

        {/* Prototype Verification Status */}
        <div className="flex items-center space-x-2 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-2xl">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <div className="text-left">
            <div className="text-xs font-bold text-emerald-900">Prototype Verification</div>
            <div className="text-[10px] text-emerald-700">SIH 2026 Test Identity • Verified</div>
          </div>
        </div>
      </div>

      {/* Role Switcher */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
          System Access Role Distinction
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['FARMER', 'FPO', 'BUYER'] as const).map((r) => {
            const isSelected = profile.role === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => onUpdateRole(r)}
                className={`py-2 px-3 rounded-xl font-bold text-xs transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {r === 'FARMER' && '👨‍🌾 Farmer Dashboard'}
                {r === 'FPO' && '🏢 FPO Aggregator'}
                {r === 'BUYER' && '🏪 Institutional Buyer'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Profile Constraints Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
          <span className="text-slate-400 block mb-1">Target Crop</span>
          <div className="flex items-center font-bold text-slate-800 text-sm">
            <Sprout className="w-4 h-4 text-emerald-600 mr-1.5" />
            {profile.crops}
          </div>
        </div>

        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
          <span className="text-slate-400 block mb-1">Harvest Volume</span>
          <div className="flex items-center font-bold text-slate-800 text-sm">
            <Scale className="w-4 h-4 text-emerald-600 mr-1.5" />
            {profile.quantity_range_kg.toLocaleString()} kg
          </div>
        </div>

        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
          <span className="text-slate-400 block mb-1">Quality & Grade</span>
          <div className="font-bold text-slate-800 text-sm">{profile.quality_grade}</div>
        </div>

        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
          <span className="text-slate-400 block mb-1">Risk Preference</span>
          <div className="font-bold text-slate-800 text-sm capitalize">
            {profile.risk_preference} Risk
          </div>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="text-[11px] text-slate-400 flex items-center space-x-1.5">
        <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
        <span>
          Prototype Verification does not store Aadhaar numbers, OTPs, or financial credentials.
        </span>
      </div>
    </div>
  );
}
