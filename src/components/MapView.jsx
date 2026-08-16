import React from 'react';
import { MapPin, Navigation, Info, CloudRain, Sun } from 'lucide-react';

export default function MapView({ weatherSimulated }) {
  return (
    <div className="relative w-full h-[400px] md:h-full min-h-[350px] rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 shadow-xs flex flex-col">
      {/* Map Canvas Background (Simulated) */}
      <div className="absolute inset-0 bg-[#e2ece9] opacity-60 pointer-events-none" />
      
      {/* Map Grid / Grid Lines */}
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-20 pointer-events-none">
        {Array.from({ length: 64 }).map((_, i) => (
          <div key={i} className="border-t border-l border-emerald-800/30" />
        ))}
      </div>

      {/* Map Trails & Paths (SVG) */}
      <svg className="absolute inset-0 w-full h-full p-6" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Base Route Path */}
        <path
          d={
            weatherSimulated
              ? "M 50 80 Q 150 140 180 180 T 260 270 T 350 360"
              : "M 50 80 Q 120 180 160 210 T 240 290 T 350 360"
          }
          stroke="#059669"
          strokeWidth="3.5"
          strokeDasharray="6,4"
          className="transition-all duration-1000"
        />

        {/* Highlighted segment to current position */}
        <path
          d="M 50 80 Q 120 180 160 210"
          stroke="#047857"
          strokeWidth="4"
          className={weatherSimulated ? "hidden" : ""}
        />
        
        {/* Rerouted segment for weather */}
        {weatherSimulated && (
          <path
            d="M 50 80 Q 150 140 180 180"
            stroke="#b91c1c"
            strokeWidth="3"
            strokeDasharray="4,4"
          />
        )}
      </svg>

      {/* Markers placed absolutely over the grid */}
      <div className="absolute inset-0 p-6 pointer-events-none">
        
        {/* Start Point: Madikeri Bus Stand */}
        <div className="absolute top-[18%] left-[12%] flex flex-col items-center">
          <div className="bg-emerald-800 text-white p-1 rounded-full shadow-md animate-bounce">
            <Navigation className="h-3.5 w-3.5 rotate-45" />
          </div>
          <span className="bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-bold text-slate-800 mt-1 shadow-xs border border-slate-100">
            Start: Madikeri
          </span>
        </div>

        {/* Point 1: Waterfall / Cultural Center */}
        <div className="absolute top-[38%] left-[45%] flex flex-col items-center">
          {weatherSimulated ? (
            <>
              {/* Cultural Center Replacement */}
              <div className="bg-emerald-600 text-white p-1.5 rounded-full shadow-md ring-2 ring-white">
                <MapPin className="h-4 w-4" />
              </div>
              <span className="bg-emerald-50 px-1.5 py-0.5 rounded text-[9px] font-bold text-emerald-800 mt-1 shadow-xs border border-emerald-200">
                Cultural Center
              </span>
            </>
          ) : (
            <>
              {/* Waterfall Trail */}
              <div className="bg-emerald-700 text-white p-1.5 rounded-full shadow-md ring-2 ring-white">
                <MapPin className="h-4 w-4" />
              </div>
              <span className="bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-bold text-slate-800 mt-1 shadow-xs border border-slate-100">
                Hidden Waterfall
              </span>
            </>
          )}
        </div>

        {/* Point 2: Heritage Walk with Ravi */}
        <div className="absolute top-[52%] left-[42%] flex flex-col items-center">
          <div className="bg-emerald-700 text-white p-1.5 rounded-full shadow-md ring-2 ring-white">
            <MapPin className="h-4 w-4" />
          </div>
          <span className="bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-bold text-slate-800 mt-1 shadow-xs border border-slate-100">
            Heritage Walk
          </span>
        </div>

        {/* Point 3: Coorg Traditional Kitchen */}
        <div className="absolute top-[68%] left-[62%] flex flex-col items-center">
          <div className="bg-emerald-700 text-white p-1.5 rounded-full shadow-md ring-2 ring-white">
            <MapPin className="h-4 w-4" />
          </div>
          <span className="bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-bold text-slate-800 mt-1 shadow-xs border border-slate-100">
            Restaurant
          </span>
        </div>

        {/* Point 4: Village Craft Studio */}
        <div className="absolute bottom-[10%] left-[82%] flex flex-col items-center">
          <div className="bg-emerald-700 text-white p-1.5 rounded-full shadow-md ring-2 ring-white">
            <MapPin className="h-4 w-4" />
          </div>
          <span className="bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-bold text-slate-800 mt-1 shadow-xs border border-slate-100">
            Artisan Craft
          </span>
        </div>

        {/* Rerouted / Alert Indicator on Map */}
        {weatherSimulated && (
          <div className="absolute top-[28%] left-[32%] bg-red-100 border border-red-200 text-red-700 rounded-full px-2 py-0.5 text-[9px] font-bold shadow-sm flex items-center space-x-1 animate-pulse">
            <CloudRain className="h-2.5 w-2.5" />
            <span>Heavy Rain Alert</span>
          </div>
        )}
      </div>

      {/* Map Control Widget / Info Box (Matches Image Right Side Card) */}
      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs rounded-xl p-3 shadow-md border border-slate-100 max-w-[170px] pointer-events-auto">
        <div className="text-xs font-extrabold text-slate-800 leading-tight">Coorg, Karnataka</div>
        <div className="mt-1 flex items-center space-x-1 text-[10px] text-slate-500 font-semibold">
          {weatherSimulated ? (
            <>
              <CloudRain className="h-3 w-3 text-blue-500" />
              <span>12°C • Heavy Rain</span>
            </>
          ) : (
            <>
              <Sun className="h-3 w-3 text-amber-500" />
              <span>22°C • Light Rain</span>
            </>
          )}
        </div>
        
        <div className="mt-3 border-t border-slate-100 pt-2 space-y-1 text-[9px] text-slate-600">
          <div className="flex items-center space-x-1">
            <span className="inline-block w-2 h-0.5 bg-emerald-600" />
            <span className="font-bold">Your Route</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-800" />
            <span>Stay Point</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-700" />
            <span>Activity</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Restaurant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
