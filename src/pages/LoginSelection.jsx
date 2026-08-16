import React from 'react';
import { Link } from 'react-router-dom';
import { User, Briefcase } from 'lucide-react';

export default function LoginSelection() {
  return (
    <div className="bg-slate-50/50 py-16 min-h-[calc(100vh-4rem)] flex items-center justify-center">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 w-full space-y-8">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900">Welcome to YatraSaathi</h1>
          <p className="text-sm text-slate-500 font-semibold">Choose how you want to continue.</p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          
          {/* Tourist Selection Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-slate-200 transition-all text-left">
            <div className="space-y-4">
              <div className="text-emerald-700 bg-emerald-50 rounded-2xl p-4 w-max">
                <User className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-800">Continue as Tourist</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Plan journeys, discover local experiences, find trusted providers, and travel safely.
                </p>
              </div>
            </div>
            
            <div className="mt-8">
              <Link
                to="/login/tourist"
                className="w-full text-center inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 text-sm transition-colors shadow-xs active:scale-98"
              >
                Tourist Login
              </Link>
            </div>
          </div>

          {/* Partner Selection Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-slate-200 transition-all text-left">
            <div className="space-y-4">
              <div className="text-emerald-700 bg-emerald-50 rounded-2xl p-4 w-max">
                <Briefcase className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-800">Continue as Local Partner</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Manage your listing, update services, toggle availability slots, and track earnings.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/login/partner"
                className="w-full text-center inline-flex items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 text-sm transition-colors active:scale-98"
              >
                Partner Login
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
