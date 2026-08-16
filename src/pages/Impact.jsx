import React from 'react';
import { Heart, Landmark, CheckCircle, BarChart3, HelpCircle, ShieldCheck } from 'lucide-react';

export default function Impact() {
  const spendingBreakdown = [
    { name: 'Local Homestay', amount: 2000, percentage: 25, color: 'bg-emerald-600' },
    { name: 'Local Guide', amount: 800, percentage: 10, color: 'bg-emerald-500' },
    { name: 'Local Transport', amount: 1200, percentage: 15, color: 'bg-teal-500' },
    { name: 'Local Restaurant', amount: 900, percentage: 11, color: 'bg-emerald-450' },
    { name: 'Local Artisan', amount: 600, percentage: 8, color: 'bg-green-400' },
    { name: 'Other (Taxes/Govt Fees)', amount: 2500, percentage: 31, color: 'bg-slate-300' }
  ];

  return (
    <div className="bg-slate-50/50 py-10 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-8">
        
        {/* Page Header */}
        <div className="text-left space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Your Local Impact</h1>
          <p className="text-sm text-slate-500 font-medium">See how your travel spend feeds directly into the local economy.</p>
        </div>

        {/* Top Stat Banner (Visual breakdown of total spend) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {/* Total Trip Spending */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
            <div className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Total Trip Spending</div>
            <div className="text-2xl font-extrabold text-slate-800 mt-2">₹8,000</div>
          </div>

          {/* Local Economic Impact */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs">
            <div className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Local Economic Impact</div>
            <div className="text-2xl font-extrabold text-emerald-700 mt-2">₹6,560</div>
          </div>

          {/* Local Impact % Circle */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs flex items-center justify-between">
            <div>
              <div className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Local Impact</div>
              <div className="text-2xl font-extrabold text-emerald-755 mt-2">82%</div>
            </div>
            {/* Minimal Circular Progress Indicator */}
            <div className="relative h-12 w-12 shrink-0">
              <svg className="h-full w-full" viewBox="0 0 36 36">
                <path
                  className="text-slate-100"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-emerald-600"
                  strokeWidth="3.5"
                  strokeDasharray="82, 100"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown Card with Progress Bars */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs text-left space-y-6">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-emerald-700" />
            <h3 className="text-base font-bold text-slate-800">Impact Breakdown</h3>
          </div>
          
          <div className="space-y-4">
            {spendingBreakdown.map((item, idx) => (
              <div key={idx} className="space-y-1.5 text-xs font-semibold">
                <div className="flex justify-between items-center text-slate-700">
                  <span className="font-bold">{item.name}</span>
                  <span className="text-slate-500 font-bold">₹{item.amount.toLocaleString('en-IN')} ({item.percentage}%)</span>
                </div>
                
                {/* Progress bar container */}
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`${item.color} h-full rounded-full transition-all duration-1000`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          
          {/* Sustainability Score */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs space-y-2">
            <div className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Sustainability Score</div>
            <div className="text-3xl font-extrabold text-emerald-700">89/100</div>
          </div>

          {/* Hidden Destinations */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs space-y-2">
            <div className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Hidden Destinations</div>
            <div className="text-3xl font-extrabold text-slate-800">2</div>
          </div>

          {/* Local Providers Supported */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs space-y-2">
            <div className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Providers Supported</div>
            <div className="text-3xl font-extrabold text-slate-800">4</div>
          </div>

        </div>

        {/* Impact message */}
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 shadow-xs text-left flex items-start space-x-3.5">
          <ShieldCheck className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-emerald-900 text-xs">Your journey is helping local communities thrive.</h4>
            <p className="text-[11px] text-emerald-700 font-semibold leading-relaxed">
              By using YatraSaathi, you ensure that over 82% of the money you spend stays in Coorg, directly paying local tour guides, home cooks, and cottage artisans without middleman commission cuts.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
