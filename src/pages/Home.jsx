import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Map, Shield, Heart, Compass, CheckCircle } from 'lucide-react';

export default function Home() {
  const destinations = [
    { name: 'Coorg', desc: 'Misty hills and organic coffee plantations.', img: '/images/destinations/coorg.jpg' },
    { name: 'Hampi', desc: 'Ancient stone heritage ruins and tales.', img: '/images/destinations/hampi.jpg' },
    { name: 'Wayanad', desc: 'Green mountain trails and spice gardens.', img: '/images/destinations/wayanad.jpg' },
    { name: 'Chikmagalur', desc: 'Scenic peaks and lush rainforest routes.', img: '/images/destinations/chikmagalur.jpg' }
  ];

  const steps = [
    { id: 1, name: 'Plan', desc: 'Answer 5 travel preferences to let our AI build your optimized route.' },
    { id: 2, name: 'Discover', desc: 'Find verified local guides, community restaurants, and off-beat spots.' },
    { id: 3, name: 'Experience', desc: 'Immerse yourself in authentic folk dances, organic farming, and basket weaving.' },
    { id: 4, name: 'Support Local', desc: 'Over 80% of your expenses go directly to local families and communities.' }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 py-12 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column Text */}
            <div className="lg:col-span-7 text-left space-y-6">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
                Travel <span className="text-emerald-700">smarter.</span><br />
                Discover <span className="text-emerald-700">deeper.</span><br />
                Support <span className="text-emerald-700">local.</span>
              </h1>
              <p className="max-w-2xl text-base md:text-lg text-slate-650 font-medium leading-relaxed">
                YatraSaathi is your AI-powered local travel companion for personalized journeys, authentic local experiences, safer travel and meaningful support for local communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  to="/plan"
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-emerald-800 hover:shadow-lg active:scale-98"
                >
                  Plan My Journey
                </Link>
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 shadow-xs transition-all hover:bg-slate-50 hover:border-slate-300"
                >
                  Explore Destinations
                </Link>
              </div>
            </div>
            {/* Right Column Image */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-4/3 overflow-hidden rounded-3xl bg-slate-100 shadow-xl border border-slate-150">
                <img
                  src="/images/hero/coorg-misty-coffee-estate.jpg"
                  alt="Scenic Indian Mountain Valley"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-lg border border-slate-100/50 flex items-center space-x-3 max-w-[200px]">
                <div className="rounded-full bg-emerald-50 p-2.5 text-emerald-700">
                  <Sparkles className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">AI Planned</div>
                  <div className="text-[10px] text-slate-400">100% Custom Route</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why YatraSaathi Features Section */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">Why YatraSaathi</h2>
            <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-500">
              We empower local economies by cutting out middlemen and optimizing real-time safety.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="group rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-left space-y-4 hover:bg-white hover:shadow-xl hover:border-slate-205 transition-all duration-300">
              <div className="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-850">AI-Powered Travel</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Personalized itineraries that adapt to your journey.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-left space-y-4 hover:bg-white hover:shadow-xl hover:border-slate-205 transition-all duration-300">
              <div className="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300">
                <Map className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-850">Local Experiences</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Discover authentic experiences and hidden destinations.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-left space-y-4 hover:bg-white hover:shadow-xl hover:border-slate-205 transition-all duration-300">
              <div className="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-855">Safer Journeys</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Context-aware safety information and emergency assistance.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group rounded-2xl border border-slate-100 bg-slate-50/50 p-6 text-left space-y-4 hover:bg-white hover:shadow-xl hover:border-slate-205 transition-all duration-300">
              <div className="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-850">Support Local Economy</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Connect with local guides, businesses and service providers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations (NEW) */}
      <section className="py-16 bg-slate-50/50 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">Popular Destinations</h2>
            <p className="max-w-2xl mx-auto text-sm text-slate-500 font-semibold">
              Explore handpicked, sustainable tourism regions curated directly by local experts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-lg transition-all text-left">
                <img 
                  src={dest.img} 
                  alt={dest.name} 
                  className="h-40 w-full object-cover"
                />
                <div className="p-5 space-y-2">
                  <h3 className="font-extrabold text-slate-850 text-base">{dest.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{dest.desc}</p>
                  <Link 
                    to="/plan" 
                    className="inline-flex items-center text-emerald-700 hover:text-emerald-800 text-xs font-bold pt-2 space-x-1"
                  >
                    <span>Plan a trip here</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (NEW) */}
      <section id="how-it-works" className="py-16 bg-white border-t border-slate-100 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">How It Works</h2>
            <p className="max-w-2xl mx-auto text-sm text-slate-500 font-semibold">
              A simple visual process to transition from planner to supporter.
            </p>
          </div>

          {/* Timeline Process */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative text-left">
            {steps.map((step) => (
              <div key={step.id} className="relative space-y-3 bg-slate-50 border border-slate-100 rounded-3xl p-6 hover:bg-white hover:shadow-md transition-all">
                <span className="absolute -top-3 left-6 h-8 w-8 rounded-full bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center">
                  {step.id}
                </span>
                <h3 className="font-extrabold text-slate-850 text-base pt-2">{step.name}</h3>
                <p className="text-xs text-slate-550 leading-relaxed font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-100 p-8 md:p-12 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-850">Ready to explore differently?</h3>
              <p className="text-xs text-slate-450 font-bold uppercase tracking-wider">Start optimizing your next journey right now.</p>
            </div>
            <Link
              to="/plan"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-6 py-4 text-sm font-bold text-white hover:bg-emerald-800 transition-all active:scale-95 whitespace-nowrap shadow-xs"
            >
              Plan My Journey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
