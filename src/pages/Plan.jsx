import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, Users, Wallet, CloudRain, Shield, UsersRound, CalendarDays, CheckCircle2 } from 'lucide-react';

export default function Plan({ setPreferences }) {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('Coorg, Karnataka');
  const [duration, setDuration] = useState('3 Days');
  const [budget, setBudget] = useState('₹8,000');
  const [travelers, setTravelers] = useState('2 Travelers');
  const [selectedInterests, setSelectedInterests] = useState(['Nature', 'Culture', 'Food']);
  const [travelStyle, setTravelStyle] = useState('Balanced');
  const [preference, setPreference] = useState('Hidden gems');
  const [avoidCrowded, setAvoidCrowded] = useState(true);
  const [preferLocal, setPreferLocal] = useState(true);
  
  // Loading state
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Understanding your preferences...",
    "Finding hidden local experiences...",
    "Checking provider availability...",
    "Optimizing your route...",
    "Preparing your YatraSaathi journey..."
  ];

  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev >= loadingMessages.length - 1) {
            clearInterval(interval);
            // Completed! Set preferences & navigate
            setPreferences({
              destination,
              duration,
              budget,
              travelers,
              selectedInterests,
              travelStyle,
              preference,
              avoidCrowded,
              preferLocal
            });
            setTimeout(() => {
              navigate('/itinerary');
            }, 600);
            return prev;
          }
          return prev + 1;
        });
      }, 700); // changes message every 700ms (total ~3.5 seconds)
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleInterestToggle = (interest) => {
    setSelectedInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingStep(0);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center space-y-8 flex flex-col items-center justify-center min-h-[70vh]">
        {/* Animated outer circle */}
        <div className="relative flex items-center justify-center">
          <div className="h-24 w-24 rounded-full border-4 border-emerald-100 border-t-emerald-700 animate-spin" />
          <Sparkles className="absolute h-8 w-8 text-emerald-700 animate-pulse" />
        </div>
        
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-slate-800">Generating Your Journey</h3>
          <p className="text-sm font-semibold text-emerald-800 min-h-[20px] transition-all">
            {loadingMessages[loadingStep]}
          </p>
        </div>

        {/* Loading Progress indicators */}
        <div className="w-full max-w-xs bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-emerald-700 h-full transition-all duration-700 ease-out" 
            style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
          />
        </div>
        
        {/* Steps Checkmarks */}
        <div className="space-y-1.5 text-left w-full max-w-xs text-xs font-semibold text-slate-400">
          {loadingMessages.map((msg, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <CheckCircle2 className={`h-4 w-4 ${idx <= loadingStep ? 'text-emerald-600' : 'text-slate-200'}`} />
              <span className={idx === loadingStep ? 'text-slate-800' : idx < loadingStep ? 'text-slate-500' : ''}>
                {msg}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/50 py-10 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        
        {/* Page Header */}
        <div className="text-left space-y-2 mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Plan Your Journey</h1>
          <p className="text-sm text-slate-500 font-medium">Tell us your preferences. Our AI will create the perfect trip for you.</p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleGenerate} className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xs space-y-6 text-left">
          
          {/* Main Grid: Destination, Duration, Budget, Travelers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Destination */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full text-sm font-semibold rounded-lg border border-slate-200 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white"
                required
              />
            </div>

            {/* Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Trip Duration</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full text-sm font-semibold rounded-lg border border-slate-200 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white"
              >
                <option>1 Day</option>
                <option>2 Days</option>
                <option>3 Days</option>
                <option>5 Days</option>
                <option>7 Days</option>
              </select>
            </div>

            {/* Budget */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full text-sm font-semibold rounded-lg border border-slate-200 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white"
              >
                <option>₹5,000</option>
                <option>₹8,000</option>
                <option>₹12,000</option>
                <option>₹20,500</option>
              </select>
            </div>

            {/* Travelers */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Travelers</label>
              <select
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="w-full text-sm font-semibold rounded-lg border border-slate-200 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white"
              >
                <option>1 Traveler</option>
                <option>2 Travelers</option>
                <option>3 Travelers</option>
                <option>4+ Travelers</option>
              </select>
            </div>

          </div>

          {/* Interests Selectable Chips */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Interests</label>
            <div className="flex flex-wrap gap-2">
              {['Nature', 'Culture', 'Food', 'Adventure', 'Heritage'].map((interest) => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestToggle(interest)}
                    className={`rounded-lg px-4 py-2 text-xs font-bold border transition-all ${
                      isSelected
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Travel Style Buttons */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Travel Style</label>
            <div className="grid grid-cols-3 gap-2">
              {['Relaxed', 'Balanced', 'Packed'].map((style) => {
                const isSelected = travelStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setTravelStyle(style)}
                    className={`rounded-lg py-2.5 text-xs font-bold border text-center transition-all ${
                      isSelected
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preference Options */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">Preference</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {['Popular attractions', 'Hidden gems', 'Mix of both'].map((pref) => {
                const isSelected = preference === pref;
                return (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setPreference(pref)}
                    className={`rounded-lg py-2.5 text-xs font-bold border text-center transition-all ${
                      isSelected
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {pref}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Checkboxes */}
          <div className="pt-2 space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={avoidCrowded}
                onChange={(e) => setAvoidCrowded(e.target.checked)}
                className="h-4.5 w-4.5 rounded-sm border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
              />
              <span className="text-xs font-semibold text-slate-700">Avoid crowded places</span>
            </label>
            
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={preferLocal}
                onChange={(e) => setPreferLocal(e.target.checked)}
                className="h-4.5 w-4.5 rounded-sm border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
              />
              <span className="text-xs font-semibold text-slate-700">Prefer local businesses</span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white py-3.5 text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-98"
            >
              <Sparkles className="h-4.5 w-4.5" />
              <span>Generate My Journey</span>
            </button>
          </div>

        </form>

        {/* AI considers block footer */}
        <div className="mt-8 border border-slate-100 rounded-xl bg-white p-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 text-center">AI will consider</div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 text-center">
            {[
              { label: 'Weather', icon: CloudRain },
              { label: 'Safety', icon: Shield },
              { label: 'Crowd Levels', icon: UsersRound },
              { label: 'Availability', icon: CalendarDays },
              { label: 'Sustainability', icon: Heart },
              { label: 'Local Impact', icon: Sparkles }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex flex-col items-center space-y-1">
                  <Icon className="h-4 w-4 text-emerald-600" />
                  <span className="text-[10px] font-bold text-slate-600">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
