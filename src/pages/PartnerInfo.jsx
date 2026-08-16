import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Eye, Calendar, Sparkles, TrendingUp, HeartHandshake } from 'lucide-react';

export default function PartnerInfo() {
  const benefits = [
    { title: 'Reach More Tourists', desc: 'Get featured directly in AI-optimized itineraries for tourists visiting your region.', icon: Eye },
    { title: 'Manage Your Availability', desc: 'Easy-to-use digital scheduler lets you toggle when you are On Duty or Off Duty.', icon: Calendar },
    { title: 'Get Direct Bookings', desc: 'Secure direct bookings without paying high commission cuts to tourist agents.', icon: Award },
    { title: 'Earn from Unused Capacity', desc: 'List empty taxi/jeep seats or guide slots to unlock secondary income.', icon: TrendingUp },
    { title: 'Build Your Reputation', desc: 'Collect verified reviews from travelers and showcase your local expertise.', icon: Sparkles },
    { title: 'Support Local Tourism', desc: 'Help promote authentic local experiences and sustain community heritage.', icon: HeartHandshake }
  ];

  return (
    <div className="bg-slate-50/50 py-16 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Hero Banner */}
        <div className="bg-emerald-800 text-white rounded-3xl p-8 md:p-12 text-left space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(5,150,105,0.2),transparent)]" />
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex rounded-full bg-emerald-700/50 px-3 py-1 text-xs font-bold text-emerald-100">
              Grow Your Business
            </span>
            <h1 className="text-3xl font-extrabold sm:text-4xl leading-tight">
              Turn your local expertise into opportunity.
            </h1>
            <p className="text-sm md:text-base text-emerald-100 leading-relaxed font-medium">
              Join YatraSaathi as a verified local partner. Connect directly with travelers looking for authentic experiences, manage your slots, and keep 100% of your listed earnings.
            </p>
            <div className="pt-2">
              <Link
                to="/register/partner"
                className="inline-flex items-center justify-center rounded-xl bg-white text-emerald-900 font-bold px-6 py-3 text-sm shadow-md hover:bg-emerald-50 transition-all active:scale-98"
              >
                Become a Local Partner
              </Link>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Why Partner With Us?</h2>
            <p className="text-xs text-slate-500 font-semibold">We build the digital tools so you can focus on welcoming guests</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 space-y-3 hover:shadow-md transition-shadow">
                  <div className="text-emerald-700 bg-emerald-50 rounded-lg p-2.5 w-max">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">{b.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Box */}
        <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-850">Ready to start hosting?</h3>
            <p className="text-xs text-slate-400 font-bold">Register as a Guide, Driver, Homestay Owner, or Artisan today.</p>
          </div>
          <Link
            to="/register/partner"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 text-sm transition-all active:scale-95 whitespace-nowrap"
          >
            Register Now
          </Link>
        </div>

      </div>
    </div>
  );
}
