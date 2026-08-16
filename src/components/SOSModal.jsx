import React, { useState } from 'react';
import { AlertOctagon, Phone, X, Shield, MapPin } from 'lucide-react';

export default function SOSModal({ isOpen, onClose }) {
  const [calling, setCalling] = useState(null);

  if (!isOpen) return null;

  const handleCall = (name) => {
    setCalling(name);
    setTimeout(() => {
      setCalling(null);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-100 animate-scaleUp">
        
        {/* Banner */}
        <div className="bg-red-600 px-6 py-4 text-white flex items-center space-x-3">
          <div className="animate-pulse bg-white/20 p-2 rounded-full">
            <AlertOctagon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">Emergency Assistance</h3>
            <p className="text-xs text-red-100 font-medium">SOS Signal Ready</p>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Location details */}
          <div className="rounded-xl border border-red-100 bg-red-50/50 p-4 space-y-2">
            <div className="flex items-center space-x-2 text-red-800 font-semibold text-sm">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>Current GPS Location</span>
            </div>
            <div className="text-xs text-slate-655 font-mono pl-6">
              <div>Madikeri, Coorg, Karnataka, India</div>
              <div className="mt-0.5 text-slate-400">Coords: 12.4244° N, 75.7382° E</div>
            </div>
          </div>

          {/* Emergency Helplines */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Direct Contacts</div>
            
            {/* Tourist Helpline */}
            <div className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50">
              <div className="flex items-center space-x-3">
                <div className="bg-slate-100 p-2 rounded-md text-slate-700">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">National Tourist Helpline</div>
                  <div className="text-xs text-slate-400">Dial: 1363 (24/7 Multi-lingual)</div>
                </div>
              </div>
              <button
                onClick={() => handleCall('1363')}
                disabled={calling !== null}
                className={`inline-flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold shadow-xs ${
                  calling === '1363'
                    ? 'bg-amber-600 text-white animate-pulse'
                    : 'bg-red-50 text-red-700 hover:bg-red-100'
                }`}
              >
                <Phone className="h-3 w-3" />
                <span>{calling === '1363' ? 'Calling...' : 'Call 1363'}</span>
              </button>
            </div>

            {/* Local Police */}
            <div className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50">
              <div className="flex items-center space-x-3">
                <div className="bg-slate-100 p-2 rounded-md text-slate-700">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">Madikeri Police Station</div>
                  <div className="text-xs text-slate-400">Distance: 2.3 km • Dial: 100</div>
                </div>
              </div>
              <button
                onClick={() => handleCall('100')}
                disabled={calling !== null}
                className={`inline-flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold shadow-xs ${
                  calling === '100'
                    ? 'bg-amber-600 text-white animate-pulse'
                    : 'bg-red-50 text-red-700 hover:bg-red-100'
                }`}
              >
                <Phone className="h-3 w-3" />
                <span>{calling === '100' ? 'Calling...' : 'Call 100'}</span>
              </button>
            </div>

            {/* Local Hospital */}
            <div className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50">
              <div className="flex items-center space-x-3">
                <div className="bg-slate-100 p-2 rounded-md text-slate-700">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">Coorg District Hospital</div>
                  <div className="text-xs text-slate-400">Distance: 3.1 km • Dial: 108</div>
                </div>
              </div>
              <button
                onClick={() => handleCall('108')}
                disabled={calling !== null}
                className={`inline-flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold shadow-xs ${
                  calling === '108'
                    ? 'bg-amber-600 text-white animate-pulse'
                    : 'bg-red-50 text-red-700 hover:bg-red-100'
                }`}
              >
                <Phone className="h-3 w-3" />
                <span>{calling === '108' ? 'Calling...' : 'Call 108'}</span>
              </button>
            </div>
          </div>

          {/* Safety advice */}
          <div className="rounded-lg border border-amber-100 bg-amber-50 p-3 text-xs text-amber-800 font-semibold leading-relaxed">
            Share your location and emergency details with your selected emergency contact.
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-200 hover:bg-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors"
          >
            Cancel Alert
          </button>
        </div>

      </div>
    </div>
  );
}
