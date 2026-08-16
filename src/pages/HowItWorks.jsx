import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Compass, AlertTriangle, ShieldCheck, Heart, Navigation, ClipboardCheck, ArrowDown } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: 'STEP 1 — Tell Us About Your Journey',
      desc: 'Answer a few short questions about your travel destination, budget, duration, interests, and preferences.',
      details: [
        'Selectable interest chips (Nature, Culture, Adventure, Heritage)',
        'Checkboxes for avoiding crowded spots and prioritizing local businesses'
      ],
      icon: ClipboardCheck,
      color: 'text-emerald-700 bg-emerald-50',
      img: '/images/how-it-works/step1.jpg'
    },
    {
      id: 2,
      title: 'STEP 2 — AI Understands Your Context',
      desc: 'YatraSaathi processes your preferences alongside real-time surrounding parameters to design the safest route.',
      details: [
        'Checks weather warnings (rainfall, storm levels)',
        'Examines area safety indexes and tourist crowd limits',
        'Verifies verified partner calendar slots'
      ],
      icon: Sparkles,
      color: 'text-emerald-800 bg-emerald-100',
      img: '/images/how-it-works/step2.jpg'
    },
    {
      id: 3,
      title: 'STEP 3 — Discover Local',
      desc: 'Get matched with direct local providers instead of corporate travel agencies.',
      details: [
        'Verified native guides who speak regional languages',
        'Co-shared taxi and auto services with idle seat bookings',
        'Rural homestays and cottage artisan workshops'
      ],
      icon: Compass,
      color: 'text-teal-700 bg-teal-50',
      img: '/images/how-it-works/step3.jpg'
    },
    {
      id: 4,
      title: 'STEP 4 — Experience',
      desc: 'Follow your digital itinerary and interact with verified local providers.',
      details: [
        'Offline-capable schedule mapping',
        'Instant direct booking conformations',
        'Floating Saathi AI helper chat'
      ],
      icon: Navigation,
      color: 'text-emerald-600 bg-emerald-50/50',
      img: '/images/how-it-works/step4.jpg'
    },
    {
      id: 5,
      title: 'STEP 5 — Adapt',
      desc: 'If conditions change, YatraSaathi dynamically replans your journey in real time.',
      details: [
        'Automatic rerouting on heavy rain alerts',
        'Indoor museum or folk center alternatives',
        'Immediate local provider rescheduling suggestions'
      ],
      icon: AlertTriangle,
      color: 'text-amber-700 bg-amber-50',
      img: '/images/how-it-works/step5.jpg'
    },
    {
      id: 6,
      title: 'STEP 6 — Support Local',
      desc: 'See exactly where your spending goes. Our model maximizes financial benefit for the community.',
      details: [
        'Interactive community payout breakdown graphs',
        'Sustainability index ratings out of 100',
        'Direct tracking of local operators supported'
      ],
      icon: Heart,
      color: 'text-red-750 bg-red-50',
      img: '/images/how-it-works/step6.jpg'
    }
  ];

  return (
    <div className="bg-slate-50/50 py-12 md:py-16 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">How YatraSaathi Works</h1>
          <p className="text-sm text-slate-500 font-semibold leading-relaxed">
            One journey. One intelligent companion. A stronger local ecosystem.
          </p>
        </div>

        {/* Timeline representation */}
        <div className="relative text-left border-l-2 border-slate-205 ml-4 md:ml-8 space-y-12 pb-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="relative pl-8 md:pl-12 group">
                {/* Visual Timeline Marker Node */}
                <span className="absolute -left-[17px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-white border-2 border-emerald-700 shadow-xs group-hover:bg-emerald-700 transition-colors duration-300">
                  <span className="text-[11px] font-extrabold text-emerald-800 group-hover:text-white transition-colors duration-300">
                    {step.id}
                  </span>
                </span>

                {/* Card Container */}
                <div className="bg-white border border-slate-105 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-slate-200 transition-all duration-300 flex flex-col md:flex-row gap-6 items-center">
                  
                  {/* Left Column: Icon + Text */}
                  <div className="flex flex-col md:flex-row gap-6 items-start flex-grow">
                    {/* Icon panel */}
                    <div className={`p-3.5 rounded-xl ${step.color} shrink-0`}>
                      <Icon className="h-6 w-6" />
                    </div>

                    {/* Body Content */}
                    <div className="space-y-3">
                      <h3 className="text-base font-extrabold text-slate-800 leading-tight">{step.title}</h3>
                      <p className="text-xs text-slate-550 leading-relaxed font-semibold">{step.desc}</p>
                      
                      {/* List Items */}
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 text-[10px] font-semibold text-slate-500">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center space-x-1.5">
                            <span className="h-1 w-1 bg-emerald-600 rounded-full shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: Local Image */}
                  <div className="w-full md:w-40 h-28 shrink-0 overflow-hidden rounded-xl border border-slate-100 shadow-2xs">
                    <img 
                      src={step.img} 
                      alt={step.title} 
                      className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                </div>

                {/* Process Down Arrow Visual Connector */}
                {step.id < 6 && (
                  <div className="absolute -bottom-10 left-[7%] hidden md:flex items-center text-slate-300">
                    <ArrowDown className="h-5 w-5 animate-bounce" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Start Journey CTA */}
        <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center space-y-4 shadow-xs">
          <h3 className="text-lg font-bold text-slate-800">Ready to start?</h3>
          <p className="text-xs text-slate-500 font-semibold max-w-lg mx-auto">
            Design an optimized Coorg itinerary, book local transport, and travel securely with our AI guide.
          </p>
          <div className="pt-2">
            <Link
              to="/plan"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3.5 text-xs shadow-md transition-all active:scale-95"
            >
              Plan My Journey
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
