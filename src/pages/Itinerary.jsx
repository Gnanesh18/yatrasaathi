import React, { useState } from 'react';
import { CloudRain, Sparkles, Shield, Heart, HelpCircle, Compass, RefreshCw, AlertTriangle, ArrowRight, UserCheck, Calendar } from 'lucide-react';
import MapView from '../components/MapView';

export default function Itinerary({ 
  preferences, 
  itinerary, 
  setItinerary, 
  weatherSimulated, 
  setWeatherSimulated,
  bookedGuides,
  isPartnerOnDuty
}) {
  const [activeDay, setActiveDay] = useState('Day 1');
  const [replanning, setReplanning] = useState(false);
  const [replanStatus, setReplanStatus] = useState('');

  const dest = preferences.destination || 'Coorg, Karnataka';
  const dur = preferences.duration || '3 Days';
  const bud = preferences.budget || '₹8,000';
  const trav = preferences.travelers || '2 Travelers';

  const triggerWeatherSimulation = () => {
    setReplanning(true);
    setReplanStatus("Heavy rainfall warning detected near Madikeri...");
    
    setTimeout(() => {
      setReplanStatus("Recalculating routing indices for safety-critical parameters...");
    }, 800);

    setTimeout(() => {
      setReplanStatus("Selecting indoor & weather-safe local alternatives...");
    }, 1600);

    setTimeout(() => {
      setWeatherSimulated(true);
      setReplanning(false);
      setReplanStatus('');
    }, 2400);
  };

  return (
    <div className="bg-slate-50/50 py-8 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Page Title & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-left border-b border-slate-100 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Your Personalized Coorg Journey</h1>
            <p className="text-sm font-semibold text-slate-500 mt-1">
              {dur} • {trav} • {bud} Budget • Primary Style: {preferences.preference || 'Hidden Gems'}
            </p>
          </div>
          
          {/* Weather simulation button */}
          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={triggerWeatherSimulation}
              disabled={replanning}
              className={`inline-flex items-center space-x-2 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 shadow-xs border transition-all ${
                weatherSimulated
                  ? 'bg-amber-50 border-amber-200 text-amber-800'
                  : 'bg-white hover:bg-slate-50 border-slate-200 active:scale-95'
              }`}
            >
              <CloudRain className={`h-4 w-4 ${weatherSimulated ? 'text-amber-600' : 'text-slate-500'}`} />
              <span>{weatherSimulated ? 'Weather: Rainy (Replanned)' : 'Trigger Weather Update'}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Replanning Loading Banner */}
        {replanning && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4 text-left animate-pulse">
            <div className="flex items-center space-x-4">
              <div className="rounded-full bg-amber-600 p-2.5 text-white animate-spin">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-amber-900 text-sm">Dynamic Replanning In Progress</h3>
                <p className="text-xs text-amber-700 font-semibold">{replanStatus}</p>
              </div>
            </div>
            <div className="text-xs text-amber-800 font-mono bg-white/60 px-3 py-1.5 rounded-lg border border-amber-100 font-bold">
              Adjusting route...
            </div>
          </div>
        )}

        {/* Top 3 Score Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Sustainability Score */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs flex items-center space-x-4">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
              <Heart className="h-6 w-6" />
            </div>
            <div className="text-left">
              <div className="text-xs font-semibold text-slate-400">Sustainability Score</div>
              <div className="text-xl font-extrabold text-slate-800">89/100</div>
            </div>
          </div>

          {/* Safety Score */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs flex items-center space-x-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Shield className="h-6 w-6" />
            </div>
            <div className="text-left">
              <div className="text-xs font-semibold text-slate-400">Safety Score</div>
              <div className="text-xl font-extrabold text-slate-800">{weatherSimulated ? '92/100' : '87/100'}</div>
            </div>
          </div>

          {/* Local Economic Impact */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs flex items-center space-x-4">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <Compass className="h-6 w-6" />
            </div>
            <div className="text-left">
              <div className="text-xs font-semibold text-slate-400">Estimated Local Impact</div>
              <div className="text-xl font-extrabold text-slate-800">82%</div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Day timeline */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Day Navigation Tabs */}
            <div className="flex border-b border-slate-200">
              {['Day 1', 'Day 2', 'Day 3'].map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all ${
                    activeDay === day
                      ? 'border-emerald-700 text-emerald-800'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Weather Replanned Banner */}
            {weatherSimulated && activeDay === 'Day 1' && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-left">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-amber-900 text-xs">Weather Routing Triggered</h4>
                    <p className="text-[11px] text-amber-700 font-semibold leading-relaxed mt-0.5">
                      Outdoor waterfall trekking was cancelled due to unsafe heavy rains. An indoor heritage folk showcase and guide recommendation have been swapped.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Timeline cards */}
            <div className="space-y-4">
              {activeDay === 'Day 1' && (
                <>
                  {weatherSimulated ? (
                    <>
                      {/* Cancelled Trek */}
                      <div className="rounded-2xl border border-red-100 bg-red-50/30 p-4 text-left flex flex-col md:flex-row gap-4 relative overflow-hidden opacity-85">
                        <div className="absolute top-2 right-2 bg-red-150 border border-red-200 rounded-sm px-1.5 py-0.5 text-[8px] font-extrabold text-red-700 uppercase">
                          Cancelled
                        </div>
                        <img 
                          src="/images/experiences/hidden-waterfall.jpg" 
                          alt="Waterfall" 
                          className="h-20 w-28 rounded-lg object-cover grayscale self-center md:self-start"
                        />
                        <div className="space-y-1 flex-1">
                          <div className="text-[10px] font-bold text-red-600">08:30 AM • Nature Experience</div>
                          <h3 className="text-sm font-bold text-slate-500 line-through">Hidden Waterfall Trail</h3>
                          <p className="text-xs text-red-700 font-bold">Reason: Unsafe due to heavy rainfall warnings & mudslides.</p>
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-400 font-semibold">
                            <span>Cost: ₹200</span>
                            <span>Impact: ₹150</span>
                          </div>
                        </div>
                      </div>

                      {/* Transition visualizer */}
                      <div className="flex items-center justify-center space-x-2 text-xs text-emerald-800 font-bold">
                        <span>Original Trek</span>
                        <ArrowRight className="h-4 w-4" />
                        <span className="bg-emerald-50 px-2 py-0.5 rounded-sm border border-emerald-100 text-emerald-800">Coorg Cultural Center (Indoor)</span>
                      </div>

                      {/* Replacement */}
                      <div className="rounded-2xl border-2 border-emerald-600 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-sm relative hover:shadow-md transition-all">
                        <div className="absolute top-2 right-2 bg-emerald-50 border border-emerald-200 rounded-sm px-1.5 py-0.5 text-[8px] font-extrabold text-emerald-700 uppercase animate-pulse">
                          Weather Safe Swap
                        </div>
                        <img 
                          src="/images/experiences/spice-farm.jpg" 
                          alt="Culture Dance" 
                          className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                        />
                        <div className="space-y-1 flex-1">
                          <div className="text-[10px] font-bold text-emerald-700">08:30 AM • Heritage Experience</div>
                          <h3 className="text-sm font-extrabold text-slate-800">Coorg Cultural Experience</h3>
                          <p className="text-xs text-slate-500 font-medium">Indoor traditional folk dance, museum visit and tribal folklore display. Safe from heavy rains, located 2.4 km away.</p>
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-bold">
                            <span>Cost: ₹600</span>
                            <span className="text-emerald-700">Impact: ₹550</span>
                            <span className="bg-emerald-50 text-emerald-700 px-1 rounded-xs">Safety: Excellent</span>
                          </div>
                        </div>
                      </div>

                      {/* Recommendations for rainy day (Reacts to isPartnerOnDuty!) */}
                      <div className="rounded-xl border border-slate-100 bg-white p-4 text-left space-y-3 shadow-xs">
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Saathi Weather Suggestions</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div className="border border-slate-150 rounded-lg p-2.5 bg-slate-50/50">
                            <div className="text-[9px] font-extrabold text-emerald-800 uppercase">🍛 Recommended Dining</div>
                            <div className="text-xs font-bold text-slate-800 mt-1">Coorg Traditional Kitchen</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">1.8 km • Indoor seating</div>
                          </div>
                          
                          {/* Suggest alternative guide Meena Shetty if Ravi Kumar goes Off Duty */}
                          <div className="border border-slate-150 rounded-lg p-2.5 bg-slate-50/50">
                            <div className="text-[9px] font-extrabold text-emerald-800 uppercase">🧑‍🏫 Verified Guide Available</div>
                            <div className="text-xs font-bold text-slate-800 mt-1">
                              {isPartnerOnDuty ? 'Ravi Kumar' : 'Meena Shetty'}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5">
                              {isPartnerOnDuty ? '₹800/4h • Fluent Kannada' : '₹1000/4h • Fluent English'}
                            </div>
                          </div>

                          <div className="border border-slate-150 rounded-lg p-2.5 bg-slate-50/50">
                            <div className="text-[9px] font-extrabold text-emerald-800 uppercase">🚙 Weather-safe Cab</div>
                            <div className="text-xs font-bold text-slate-800 mt-1">Coorg Jeep Services</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">3 seats • ₹350/person</div>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    // Regular Day 1 Item 1: Waterfall trail
                    <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                      <img 
                        src="/images/experiences/hidden-waterfall.jpg" 
                        alt="Waterfall Trek" 
                        className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                      />
                      <div className="space-y-1 flex-1">
                        <div className="text-[10px] font-bold text-slate-500">08:30 AM • Nature Experience</div>
                        <h3 className="text-sm font-bold text-slate-800">Hidden Waterfall Trail</h3>
                        <p className="text-xs text-slate-500">A scenic hike through dense forest trails leading to a secluded waterfall.</p>
                        <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                          <span>Cost: ₹200</span>
                          <span className="text-emerald-700">Impact: ₹150</span>
                          <span className="bg-emerald-50 text-emerald-700 px-1 rounded-xs">Safety: Good</span>
                          <span className="bg-blue-50 text-blue-700 px-1 rounded-xs">Crowd: Low</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Day 1 Item 2: Heritage Walk with Ravi (Reacts to isPartnerOnDuty!) */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                    <img 
                      src="/images/guides/ravi.jpg" 
                      alt="Heritage Walk" 
                      className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-slate-500">11:30 AM • Verified Guide</div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-sm font-bold text-slate-800">Heritage Walk with Local Guide</h3>
                        {bookedGuides.includes('guide-1') && isPartnerOnDuty && (
                          <span className="inline-flex items-center space-x-0.5 rounded-sm bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700 border border-emerald-100">
                            <UserCheck className="h-2.5 w-2.5" />
                            <span>Booked</span>
                          </span>
                        )}
                        {!isPartnerOnDuty && (
                          <span className="inline-flex items-center rounded-sm bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-400 border border-slate-200 uppercase">
                            Off Duty
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        Walk through history with Ravi Kumar. Explore local heritage, architecture, and untold historical legends.
                        {!isPartnerOnDuty && <span className="text-red-650 font-bold block mt-1">Guide is currently offline and unavailable.</span>}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-550 font-semibold">
                        <span>Cost: ₹800</span>
                        <span className="text-emerald-700">Impact: ₹700</span>
                        <span className="bg-emerald-50 text-emerald-700 px-1 rounded-xs">⭐ 4.8</span>
                      </div>
                    </div>
                  </div>

                  {/* Day 1 Item 3: Dinner */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                    <img 
                      src="/images/food/coorg-local-cuisine.jpg" 
                      alt="Local Cuisine" 
                      className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-slate-500">01:30 PM • Local Restaurant</div>
                      <h3 className="text-sm font-bold text-slate-800">Local Cuisine Experience</h3>
                      <p className="text-xs text-slate-500">Authentic Kodava lunch featuring signature Pandi Curry, Akki Roti, and traditional spices at Coorg Traditional Kitchen.</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                        <span>Cost: ₹450</span>
                        <span className="text-emerald-700">Impact: ₹400</span>
                        <span className="bg-amber-50 text-amber-700 px-1 rounded-xs">Crowd: Medium</span>
                      </div>
                    </div>
                  </div>

                  {/* Day 1 Item 4: crafts */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                    <img 
                      src="/images/experiences/basket-weaving.jpg" 
                      alt="Artisan Craft" 
                      className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-slate-500">04:00 PM • Local Artisan</div>
                      <h3 className="text-sm font-bold text-slate-800">Village Craft Experience</h3>
                      <p className="text-xs text-slate-500">Handicrafts workshop. Learn traditional bamboo basket weaving and support tribal artisan families directly.</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                        <span>Cost: ₹300</span>
                        <span className="text-emerald-700">Impact: ₹280</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeDay === 'Day 2' && (
                <>
                  <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                    <img 
                      src="/images/experiences/coffee-plantation.jpg" 
                      alt="Coffee Farm" 
                      className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-slate-500">09:00 AM • Local Experience</div>
                      <h3 className="text-sm font-bold text-slate-800">Coffee Plantation Tour</h3>
                      <p className="text-xs text-slate-500">Walk through organic estate trails. Experience bean-to-cup coffee processing with local family farmers.</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                        <span>Cost: ₹500</span>
                        <span className="text-emerald-700">Impact: ₹450</span>
                        <span className="bg-emerald-50 text-emerald-700 px-1 rounded-xs">Safety: Good</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                    <img 
                      src="/images/experiences/scenic-viewpoint.jpg" 
                      alt="Raja seat" 
                      className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-slate-500">01:00 PM • Nature View</div>
                      <h3 className="text-sm font-bold text-slate-800">Raja's Seat Sunset Point</h3>
                      <p className="text-xs text-slate-500">Commanding views of misty hills, green valleys, and beautiful seasonal flower fields.</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                        <span>Cost: ₹50</span>
                        <span className="text-emerald-700">Impact: ₹30</span>
                        <span className="bg-blue-50 text-blue-700 px-1 rounded-xs">Crowd: Medium</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeDay === 'Day 3' && (
                <>
                  <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                    <img 
                      src="/images/experiences/monastery.jpg" 
                      alt="Golden Temple" 
                      className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-slate-500">10:00 AM • Heritage</div>
                      <h3 className="text-sm font-bold text-slate-800">Namdroling Monastery (Golden Temple)</h3>
                      <p className="text-xs text-slate-500">The largest teaching center of the Nyingma lineage of Tibetan Buddhism.</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                        <span>Cost: ₹100</span>
                        <span className="text-emerald-700">Impact: ₹80</span>
                        <span className="bg-red-50 text-red-700 px-1 rounded-xs">Crowd: High</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-white p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all">
                    <img 
                      src="/images/destinations/wayanad.jpg" 
                      alt="Dubare" 
                      className="h-20 w-28 rounded-lg object-cover self-center md:self-start"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-slate-500">02:00 PM • Adventure</div>
                      <h3 className="text-sm font-bold text-slate-800">Dubare Elephant Camp</h3>
                      <p className="text-xs text-slate-500">Observe Asian elephants, learn about conservation, and watch them bathe.</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-slate-500 font-semibold">
                        <span>Cost: ₹250</span>
                        <span className="text-emerald-700">Impact: ₹180</span>
                        <span className="bg-red-50 text-red-700 px-1 rounded-xs">Crowd: High</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>

          {/* Right Column: Map */}
          <div className="lg:col-span-5 h-[400px] lg:h-[620px] sticky top-24">
            <MapView weatherSimulated={weatherSimulated} />
          </div>

        </div>

      </div>
    </div>
  );
}
