import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Calendar, Users, Wallet, Sparkles, Heart, Shield, MapPin, Star, AlertCircle, RefreshCw } from 'lucide-react';
import { localPlaces, calculateDistance } from '../data/mockData';

export default function TouristDashboard({ user }) {
  const userName = user?.name || 'Aarav Sharma';
  
  // Geolocation states
  const [locationStatus, setLocationStatus] = useState('Detecting location...');
  const [coords, setCoords] = useState({ latitude: 12.4244, longitude: 75.7382 }); // default Madikeri
  const [locationDenied, setLocationDenied] = useState(false);

  useEffect(() => {
    detectLocation();
  }, []);

  const detectLocation = () => {
    setLocationStatus('📍 Detecting location...');
    if (!navigator.geolocation) {
      setLocationStatus('📍 Madikeri, Coorg (GPS unavailable)');
      setCoords({ latitude: 12.4244, longitude: 75.7382 });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
        setLocationStatus(`📍 Detected Position (${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)})`);
        setLocationDenied(false);
      },
      (error) => {
        setLocationDenied(true);
        setLocationStatus('📍 Madikeri, Coorg (Location access denied)');
        setCoords({ latitude: 12.4244, longitude: 75.7382 });
      }
    );
  };

  // Rank local places by "Nearest Good Places" metric (distance + rating + sustainability + low crowd)
  const getRankedPlaces = () => {
    return localPlaces.map(place => {
      const distance = calculateDistance(coords.latitude, coords.longitude, place.latitude, place.longitude);
      
      // Calculate a smart relevance score
      // lower distance is better, higher rating is better, low crowd is better, higher sustainability is better
      let score = 100;
      score -= distance * 5; // deduct for distance (10km = -50 points)
      score += place.rating * 10; // add for rating (4.8 = +48 points)
      score += place.sustainabilityScore / 2; // add for sustainability (90 = +45 points)
      if (place.crowdLevel === 'Low') score += 15; // bonus for low crowds
      if (place.crowdLevel === 'Medium') score += 5;

      return { ...place, distance, score };
    })
    .sort((a, b) => b.score - a.score) // Sort descending by relevance score
    .slice(0, 3); // Get top 3
  };

  const recommendedPlaces = getRankedPlaces();

  const quickActions = [
    { name: 'Plan My Journey', path: '/plan', icon: Sparkles, desc: 'AI itinerary generator' },
    { name: 'Explore Nearby', path: '/explore', icon: Compass, desc: 'Discover local gems' },
    { name: 'Safety Assistance', path: '/safety', icon: Shield, desc: 'Emergency contacts & SOS' },
    { name: 'My Local Impact', path: '/impact', icon: Heart, desc: 'Revenue sharing splits' }
  ];

  return (
    <div className="bg-slate-50/50 py-10 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-4 gap-4 text-left">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Welcome back, {userName}</h1>
            
            {/* Geolocation Status bar */}
            <div className="flex items-center space-x-2 mt-1.5">
              <span className="text-xs font-bold text-slate-500">{locationStatus}</span>
              <button 
                onClick={detectLocation}
                className="text-slate-400 hover:text-emerald-700 p-0.5 rounded transition-colors"
                title="Refresh location"
              >
                <RefreshCw className="h-3 w-3" />
              </button>
            </div>
          </div>
          
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            Gold Impact Explorer
          </span>
        </div>

        {/* Core details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Active Trip Card */}
          <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row gap-6 text-left justify-between">
            <div className="space-y-4 flex-1">
              <span className="inline-flex rounded-sm bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800 uppercase tracking-wider">
                Upcoming Journey
              </span>
              <div>
                <h3 className="text-xl font-extrabold text-slate-800 font-sans">Coorg, Karnataka</h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-semibold mt-1">
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>3 Days</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>2 Travelers</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Wallet className="h-4 w-4" />
                    <span>₹8,000 Budget</span>
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Your AI route is safety-checked, avoids crowd surges, and prioritizes local verified operators.
              </p>
            </div>
            
            <div className="flex flex-col justify-end shrink-0 md:border-l md:border-slate-105 md:pl-6 pt-4 md:pt-0">
              <Link
                to="/itinerary"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-3 text-xs shadow-xs transition-colors active:scale-95"
              >
                Continue Journey
              </Link>
            </div>
          </div>

          {/* Local Impact Summary */}
          <div className="lg:col-span-4 bg-emerald-800 text-white rounded-3xl p-6 text-left flex flex-col justify-between shadow-md">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-emerald-100 tracking-widest">
                Local Economic Impact
              </span>
              <div className="text-3xl font-extrabold">₹6,560</div>
              <p className="text-xs text-emerald-100 font-semibold leading-relaxed">
                82% of your travel spend went directly to homestays, transport, guides, and craft artisans in Coorg.
              </p>
            </div>
            <Link
              to="/impact"
              className="text-xs text-white font-bold hover:underline flex items-center space-x-1 pt-4"
            >
              <span>View spend breakdown</span>
              <span>→</span>
            </Link>
          </div>

        </div>

        {/* Quick Actions Grid */}
        <div className="space-y-4 text-left">
          <h2 className="text-lg font-bold text-slate-800">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, idx) => {
              const Icon = action.icon;
              return (
                <Link
                  key={idx}
                  to={action.path}
                  className="bg-white border border-slate-105 rounded-2xl p-5 hover:shadow-md hover:border-slate-200 transition-all space-y-3 group"
                >
                  <div className="text-emerald-700 bg-emerald-50 rounded-xl p-2 w-max group-hover:bg-emerald-700 group-hover:text-white transition-colors duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-800">{action.name}</h3>
                    <p className="text-[10px] text-slate-400 font-semibold">{action.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Location-Aware Recommendations (Section 11) */}
        <div className="space-y-4 text-left">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">Recommended Near You</h2>
            <Link to="/explore" className="text-xs text-emerald-750 hover:underline font-bold">
              View all places
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedPlaces.map((place) => (
              <div 
                key={place.id} 
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <img 
                  src={place.image} 
                  alt={place.name}
                  className="h-36 w-full object-cover"
                />
                
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[9px] font-extrabold text-emerald-800">
                      <span>{place.category}</span>
                      <span className="flex items-center">
                        <MapPin className="h-2.5 w-2.5 text-slate-400 mr-0.5" />
                        {place.distance} km away
                      </span>
                    </div>
                    
                    <h3 className="font-bold text-sm text-slate-850 line-clamp-1">{place.name}</h3>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{place.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-50 text-[10px] font-bold text-slate-600">
                    <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-sm">
                      🌱 Sustainable
                    </span>
                    <span className="flex items-center">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-0.5" />
                      {place.rating}
                    </span>
                    <span>
                      {place.price === 0 ? 'Free' : `₹${place.price}`}
                    </span>
                  </div>

                  <div className="pt-2">
                    <Link
                      to="/explore"
                      className="w-full text-center inline-flex items-center justify-center rounded-lg bg-slate-50 border border-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-bold py-2 text-[10px] transition-colors"
                    >
                      Explore Place
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
