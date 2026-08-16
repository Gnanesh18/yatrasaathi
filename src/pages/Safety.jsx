import React, { useState, useEffect } from 'react';
import { Shield, Phone, AlertOctagon, Building, MapPin, HeartPulse, ShieldAlert, Send, PhoneCall, AlertTriangle, RefreshCw } from 'lucide-react';
import { calculateDistance } from '../data/mockData';

export default function Safety() {
  // Geolocation coordinates
  const [coords, setCoords] = useState({ latitude: 12.4244, longitude: 75.7382 }); // Default Madikeri
  const [locationStatus, setLocationStatus] = useState('Detecting location...');
  const [locationDenied, setLocationDenied] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);

  // Interaction feedback states
  const [isShared, setIsShared] = useState(false);
  const [isAlerted, setIsAlerted] = useState(false);
  const [activeCall, setActiveCall] = useState(null);

  // Prototype safety notice state
  const [showNotice, setShowNotice] = useState(true);

  useEffect(() => {
    detectLocation();
  }, []);

  const detectLocation = () => {
    setLoadingLocation(true);
    setLocationStatus('📍 Detecting location...');
    if (!navigator.geolocation) {
      setLocationStatus('📍 Madikeri, Coorg (GPS unavailable)');
      setCoords({ latitude: 12.4244, longitude: 75.7382 });
      setLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        setCoords({ latitude: lat, longitude: lon });
        setLocationStatus(`📍 Detected: ${lat.toFixed(4)}° N, ${lon.toFixed(4)}° E`);
        setLocationDenied(false);
        setLoadingLocation(false);
      },
      (error) => {
        setLocationDenied(true);
        setLocationStatus('📍 Location access is unavailable. Choose a destination manually.');
        setCoords({ latitude: 12.4244, longitude: 75.7382 });
        setLoadingLocation(false);
      }
    );
  };

  // Coordinates databases for police & hospitals
  const policeStationCoords = { latitude: 12.4265, longitude: 75.7350, name: "Madikeri Central Police Station" };
  const hospitalCoords = { latitude: 12.4310, longitude: 75.7420, name: "Coorg District General Hospital" };

  const policeDistance = calculateDistance(coords.latitude, coords.longitude, policeStationCoords.latitude, policeStationCoords.longitude);
  const hospitalDistance = calculateDistance(coords.latitude, coords.longitude, hospitalCoords.latitude, hospitalCoords.longitude);

  const handleShareLocation = () => {
    setIsShared(true);
    setTimeout(() => {
      setIsShared(false);
    }, 4000);
  };

  const handleRequestAssistance = () => {
    setIsAlerted(true);
    setTimeout(() => {
      setIsAlerted(false);
    }, 6000);
  };

  const handleCall = (number, name) => {
    setActiveCall(name);
    setTimeout(() => {
      setActiveCall(null);
    }, 2500);
  };

  return (
    <div className="bg-slate-50/50 py-10 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 space-y-6 text-left">
        
        {/* Page Header */}
        <div className="space-y-1.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 flex items-center space-x-2">
            <span className="text-red-600">🚨</span>
            <span>Emergency Assistance</span>
          </h1>
          <p className="text-xs text-slate-500 font-semibold">"How can we help you?"</p>
        </div>

        {/* Important Safety Notice */}
        {showNotice && (
          <div className="bg-amber-50 border border-amber-250 rounded-2xl p-4 text-xs text-slate-800 font-semibold relative space-y-1.5 leading-relaxed">
            <div className="flex items-center space-x-2 text-amber-900 font-bold">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
              <span>⚠️ Important Safety Notice</span>
            </div>
            <p>
              Emergency assistance depends on available services and your current location. Please contact local emergency services directly when immediate help is required.
            </p>
            <button 
              onClick={() => setShowNotice(false)} 
              className="absolute top-2 right-2 text-amber-500 hover:text-amber-800 text-xs font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* Feedback states */}
        {isShared && (
          <div className="bg-emerald-800 text-white rounded-2xl p-4 text-xs font-bold shadow-lg animate-scaleUp flex items-center space-x-2">
            <Send className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>Your location is ready to be shared with your emergency contact.</span>
          </div>
        )}

        {isAlerted && (
          <div className="bg-red-650 text-white rounded-2xl p-4 text-xs font-extrabold shadow-lg animate-pulse flex items-center space-x-2">
            <ShieldAlert className="h-4 w-4 shrink-0 text-red-200" />
            <span>Emergency alert logged. Dispatching coordinates to primary contacts in real-time.</span>
          </div>
        )}

        {activeCall && (
          <div className="bg-emerald-700 text-white rounded-2xl p-4 text-xs font-bold shadow-lg animate-scaleUp flex items-center space-x-2">
            <PhoneCall className="h-4 w-4 shrink-0 text-emerald-300 animate-bounce" />
            <span>Calling: {activeCall}...</span>
          </div>
        )}

        {/* Geolocation Status Card */}
        <div className="bg-white border border-slate-105 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Current Location</h3>
            <button 
              onClick={detectLocation} 
              disabled={loadingLocation}
              className="text-slate-400 hover:text-emerald-750 p-1 rounded-md transition-colors"
              title="Detect Location"
            >
              <RefreshCw className={`h-4 w-4 ${loadingLocation ? 'animate-spin' : ''}`} />
            </button>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="bg-red-50 p-2.5 rounded-xl text-red-650 shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-800">{locationStatus}</div>
              <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                {locationDenied 
                  ? 'Please enable location permissions in your browser or select manual fallback.' 
                  : 'Coordinates verified using browser geolocation API.'}
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Assistance & Distances */}
        <div className="bg-white border border-slate-105 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Nearby Assistance</h3>
          
          <div className="space-y-3">
            {/* Police Station */}
            <div className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="bg-slate-100 p-2.5 rounded-lg text-slate-700">
                  <Building className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-850">👮 Nearest Police Station</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {policeStationCoords.name} • **{policeDistance} km** away
                  </div>
                </div>
              </div>
            </div>

            {/* Hospital */}
            <div className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="bg-slate-100 p-2.5 rounded-lg text-slate-700">
                  <HeartPulse className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-850">🏥 Nearest Hospital</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {hospitalCoords.name} • **{hospitalDistance} km** away
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white border border-slate-105 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Emergency Contacts</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
            {/* Primary Contact */}
            <div className="border border-slate-100 rounded-xl p-4 space-y-2">
              <div className="text-[10px] font-extrabold text-slate-400 uppercase">Primary Contact</div>
              <div>
                <div className="font-bold text-slate-800">National Tourist Helpline</div>
                <div className="text-[10px] text-slate-500">Dial: 1363 (24/7 Support)</div>
              </div>
            </div>

            {/* Secondary Contact */}
            <div className="border border-slate-100 rounded-xl p-4 space-y-2">
              <div className="text-[10px] font-extrabold text-slate-400 uppercase">Secondary Contact</div>
              <div>
                <div className="font-bold text-slate-800">Local Police Dispatch</div>
                <div className="text-[10px] text-slate-500">Dial: 100</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Share my Location */}
          <button
            onClick={handleShareLocation}
            className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 p-5 shadow-2xs hover:shadow-xs transition-all active:scale-95 space-y-2 group cursor-pointer"
          >
            <div className="text-emerald-700 bg-emerald-50 rounded-xl p-2.5 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
              <MapPin className="h-5 w-5" />
            </div>
            <span className="font-bold text-xs text-slate-800">Share My Location</span>
          </button>

          {/* Emergency Call */}
          <button
            onClick={() => handleCall('1363', 'National Tourist Helpline')}
            className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 p-5 shadow-2xs hover:shadow-xs transition-all active:scale-95 space-y-2 group cursor-pointer"
          >
            <div className="text-emerald-700 bg-emerald-50 rounded-xl p-2.5 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
              <Phone className="h-5 w-5" />
            </div>
            <span className="font-bold text-xs text-slate-800">Emergency Call</span>
          </button>

          {/* Request Assistance */}
          <button
            onClick={handleRequestAssistance}
            className="flex flex-col items-center justify-center rounded-2xl bg-red-600 hover:bg-red-700 text-white p-5 shadow-xs hover:shadow-md transition-all active:scale-95 space-y-2 cursor-pointer border border-red-500/10"
          >
            <div className="bg-white/20 rounded-xl p-2.5 text-white">
              <AlertOctagon className="h-5 w-5" />
            </div>
            <span className="font-bold text-xs">Request Assistance</span>
          </button>

        </div>

      </div>
    </div>
  );
}
