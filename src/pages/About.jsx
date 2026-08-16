import React from 'react';
import { Heart, Compass, Shield, Users, Landmark, Target } from 'lucide-react';

export default function About() {
  const values = [
    { title: 'Safety First', desc: 'Real-time routing, active crowd indicators, and verified guides ensure a secure travel experience.', icon: Shield },
    { title: 'Sustainability', desc: 'Promoting eco-friendly homestays, walking tours, and low-footprint natural destinations.', icon: Heart },
    { title: 'Local Empowerment', desc: 'Direct revenue transfers ensure 80%+ of travel spending stays directly inside host communities.', icon: Users },
    { title: 'Authenticity', desc: 'Connecting travelers to ancient local crafts, traditional cuisines, and local storytellers.', icon: Landmark }
  ];


  return (
    <div className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">About YatraSaathi</h1>
          <p className="text-lg text-emerald-800 font-semibold">Travel with purpose. Empower local lives.</p>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-4 text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-850">Our Mission</h2>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                To revolutionize travel by connecting tourists with local communities, promoting authentic experiences, and ensuring tourism benefits reach the people and places that make every journey meaningful.
              </p>
            </div>
          </div>

          <div className="bg-emerald-800 text-white rounded-3xl p-8 space-y-4 text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex rounded-xl bg-emerald-700/50 p-2.5 text-emerald-100">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold">Our Vision</h2>
              <p className="text-sm text-emerald-100 leading-relaxed font-semibold">
                To become India's most trusted AI travel companion that creates meaningful impact for travelers, communities, and the environment.
              </p>
            </div>
          </div>
        </div>

        {/* Our Story (Problem & Solution) */}
        <div className="bg-slate-50/50 rounded-3xl border border-slate-100 p-8 md:p-10 text-left space-y-6">
          <h2 className="text-2xl font-bold text-slate-850">Our Story</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-650 leading-relaxed font-medium">
            <div className="space-y-3">
              <p className="font-bold text-slate-800">The Problem We Solve</p>
              <p>
                Tourism revenue does not always reach smaller local businesses, guides, artisans, and rural communities. Outdated platforms prioritize commercial tourism syndicates, meaning local experts are cut out.
              </p>
              <p>
                At the same time, travelers struggle to find authentic local foods, lesser-known heritage spots, and trusted local guides, ending up in overcrowded tourist traps.
              </p>
            </div>
            <div className="space-y-3">
              <p className="font-bold text-emerald-850">The YatraSaathi Solution</p>
              <p>
                YatraSaathi bridges this gap through state-of-the-art AI technology. By dynamically optimizing routes based on safety index ratings and weather forecasts, we coordinate tourist itineraries to feature certified local providers.
              </p>
              <p>
                Whether it is a rural homestay, a local guide, or a tribal artisan workshop, we help you discover the true soul of every destination while funneling earnings directly into host economies.
              </p>
            </div>
          </div>
        </div>

        {/* Our Impact Section */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Our Impact</h2>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Metrics that matter</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white border border-slate-100 shadow-xs rounded-2xl p-6 space-y-3 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-slate-800 text-sm">Empowering Local Communities</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                By bypassing third-party agencies, local guides and restaurant owners retain a higher share of their pricing.
              </p>
            </div>
            <div className="bg-white border border-slate-100 shadow-xs rounded-2xl p-6 space-y-3 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-slate-800 text-sm">Sustainable & Responsible Tourism</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We distribute footfall dynamically to prevent over-tourism in sensitive ecology zones like Coorg.
              </p>
            </div>
            <div className="bg-white border border-slate-100 shadow-xs rounded-2xl p-6 space-y-3 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-slate-800 text-sm">More Income for Local Providers</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We list taxi drivers' unused seats and guides' empty slots, unlocking additional micro-income opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Our Values</h2>
            <p className="text-xs text-slate-500 font-semibold">The principles guiding every trip plan we optimize</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
                  <div className="text-emerald-700 bg-emerald-50 rounded-lg p-2 w-max">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">{v.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>


      </div>
    </div>
  );
}
