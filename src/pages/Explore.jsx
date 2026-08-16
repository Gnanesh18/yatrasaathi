import React, { useState, useEffect } from 'react';
import { Star, ShieldCheck, MapPin, Calendar, Clock, Car, Compass, Navigation, RefreshCw, AlertCircle, Sparkles, CheckCircle } from 'lucide-react';
import { mockGuides, mockTransport, mockExperiences, localPlaces, calculateDistance } from '../data/mockData';
import MapView from '../components/MapView';

export default function Explore({ 
  bookedGuides, 
  setBookedGuides, 
  bookedTransport, 
  setBookedTransport,
  isPartnerOnDuty
}) {
  const [categoryTab, setCategoryTab] = useState('Local Gems'); // Local Gems, Guides, Transport, Experiences
  
  // Geolocation & Coords States
  const [coords, setCoords] = useState({ latitude: 12.4244, longitude: 75.7382 }); // Default Madikeri
  const [locationStatus, setLocationStatus] = useState('Default Location: Madikeri');
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationDenied, setLocationDenied] = useState(false);

  // Selected place for map highlighting
  const [selectedPlaceId, setSelectedPlaceId] = useState('place-1');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  // Booking states
  const [bookingStatusMsg, setBookingStatusMsg] = useState(null);

  useEffect(() => {
    // Attempt auto geolocation on load
    detectLocation(true);
  }, []);

  const detectLocation = (isAuto = false) => {
    setLoadingLocation(true);
    setLocationStatus('📍 Detecting location...');
    
    if (!navigator.geolocation) {
      setLocationStatus('Location access is unavailable.');
      setLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLon = position.coords.longitude;
        setCoords({ latitude: userLat, longitude: userLon });
        setLocationStatus(`📍 Detected near coordinates (${userLat.toFixed(3)}, ${userLon.toFixed(3)})`);
        setLocationDenied(false);
        setLoadingLocation(false);
      },
      (error) => {
        setLocationDenied(true);
        setLoadingLocation(false);
        setLocationStatus('Location access is unavailable.');
      }
    );
  };

  const handleBookGuide = (id, available) => {
    if (!available) return;
    if (bookedGuides.includes(id)) return;
    setBookedGuides(prev => [...prev, id]);
    triggerBookingToast('Guide Reservation Confirmed!');
  };

  const handleBookTransport = (id) => {
    if (bookedTransport.includes(id)) return;
    setBookedTransport(prev => [...prev, id]);
    triggerBookingToast('Transport Booking Confirmed!');
  };

  const triggerBookingToast = (msg) => {
    setBookingStatusMsg(msg);
    setTimeout(() => {
      setBookingStatusMsg(null);
    }, 3000);
  };

  // Rank places by "Nearest Good Places" criteria (Section 5)
  // Distance, rating, user interests, crowd levels, sustainability
  const getRankedPlaces = () => {
    return localPlaces.map(p => {
      const distance = calculateDistance(coords.latitude, coords.longitude, p.latitude, p.longitude);
      
      // Ranking equation
      let score = 100;
      score -= distance * 4; // closer is higher score
      score += p.rating * 15; // higher rating is better
      score += p.sustainabilityScore / 3; // add points for sustainable gems
      if (p.crowdLevel === 'Low') score += 20; // bonus for quiet, less crowded areas
      if (p.crowdLevel === 'Medium') score += 8;
      
      return { ...p, distance, score };
    })
    .sort((a, b) => b.score - a.score); // descending by score
  };

  const rankedPlaces = getRankedPlaces();

  // Filter local places by category chip
  const filteredPlaces = rankedPlaces.filter(p => {
    if (selectedCategoryFilter === 'All') return true;
    if (selectedCategoryFilter === 'Hidden Gems') return p.category === 'Hidden Gems';
    if (selectedCategoryFilter === 'Nature') return p.interests.includes('Nature');
    if (selectedCategoryFilter === 'Culture') return p.category === 'Culture';
    if (selectedCategoryFilter === 'Food') return p.category === 'Food';
    if (selectedCategoryFilter === 'Adventure') return p.interests.includes('Adventure');
    if (selectedCategoryFilter === 'Local Experiences') return p.category === 'Local Experiences';
    return true;
  });

  const categories = [
    'All', 'Hidden Gems', 'Nature', 'Culture', 'Food', 'Adventure', 'Local Experiences'
  ];

  return (
    <div className="bg-slate-50/50 py-10 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Booking toast status banner */}
        {bookingStatusMsg && (
          <div className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 animate-scaleUp">
            <CheckCircle className="h-5 w-5 text-emerald-500" />
            <span className="text-xs font-bold">{bookingStatusMsg}</span>
          </div>
        )}

        {/* Page Header */}
        <div className="text-left space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Discover Local</h1>
          <p className="text-sm text-slate-500 font-medium">Connect with trusted local providers and authentic experiences.</p>
        </div>

        {/* Geolocation Request Panel (Requirement 7) */}
        <div className="rounded-2xl border border-slate-105 bg-white p-5 shadow-xs text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm text-slate-800">Discover what's around you</h3>
            <p className="text-xs text-slate-550 font-semibold leading-relaxed">
              {locationDenied 
                ? 'Location access is unavailable. Choose a destination manually.' 
                : `${locationStatus}`}
            </p>
          </div>
          <div className="flex space-x-2">
            {locationDenied && (
              <span className="inline-flex items-center space-x-1 text-slate-400 bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl text-xs font-bold">
                <AlertCircle className="h-4 w-4" />
                <span>GPS Blocked</span>
              </span>
            )}
            <button
              onClick={() => detectLocation(false)}
              disabled={loadingLocation}
              className="inline-flex items-center space-x-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>{loadingLocation ? 'Detecting...' : 'Use My Location'}</span>
            </button>
          </div>
        </div>

        {/* Main Category Selection Tabs */}
        <div className="flex border-b border-slate-205 justify-start space-x-6 text-left">
          {['Local Gems', 'Guides', 'Transport (Idle Capacity)', 'Experiences'].map((tab) => (
            <button
              key={tab}
              onClick={() => setCategoryTab(tab)}
              className={`pb-3 text-sm font-bold border-b-2 transition-all relative ${
                categoryTab === tab
                  ? 'border-emerald-700 text-emerald-800'
                  : 'border-transparent text-slate-400 hover:text-slate-650'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* LOCAL GEMS ECOSYSTEM VIEW (Requirement 3) */}
        {categoryTab === 'Local Gems' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left side place cards list (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Category chips filters */}
              <div className="flex flex-wrap gap-2 text-left">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      selectedCategoryFilter === cat
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Nearest Good Places recommendations list */}
              <div className="space-y-4">
                {filteredPlaces.length === 0 ? (
                  <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center text-slate-400 font-semibold text-xs">
                    No places found matching this category filter.
                  </div>
                ) : (
                  filteredPlaces.map((place) => {
                    const isSelected = selectedPlaceId === place.id;
                    return (
                      <div 
                        key={place.id}
                        onClick={() => setSelectedPlaceId(place.id)}
                        className={`rounded-2xl border p-4 text-left flex flex-col md:flex-row gap-4 shadow-xs hover:shadow-md transition-all cursor-pointer ${
                          isSelected ? 'border-emerald-600 ring-1 ring-emerald-500/20 bg-emerald-50/10' : 'border-slate-105 bg-white'
                        }`}
                      >
                        <img 
                          src={place.image} 
                          alt={place.name} 
                          className="h-24 w-full md:w-32 rounded-xl object-cover self-center"
                        />
                        <div className="space-y-2 flex-grow">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-extrabold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded-sm">
                              {place.category}
                            </span>
                            <span className="flex items-center text-[10px] text-slate-400 font-bold">
                              <MapPin className="h-3 w-3 mr-0.5 text-slate-400" />
                              {place.distance} km
                            </span>
                          </div>
                          
                          <h3 className="text-sm font-bold text-slate-800">{place.name}</h3>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{place.description}</p>
                          
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] font-semibold text-slate-500">
                            <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-sm">🌱 Sustainable</span>
                            <span className="flex items-center">
                              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 mr-0.5" />
                              {place.rating}
                            </span>
                            <span>{place.price === 0 ? 'Free' : `₹${place.price}`}</span>
                            <span className="bg-blue-50 text-blue-700 px-1 rounded-sm">Crowd: {place.crowdLevel}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right side MapView Integration (5 cols) */}
            <div className="lg:col-span-5 h-[400px] lg:h-[620px] sticky top-24">
              <MapView weatherSimulated={false} />
            </div>
          </div>
        )}

        {/* GUIDES MARKETPLACE */}
        {categoryTab === 'Guides' && (
          <div className="space-y-6 text-left">
            <h2 className="text-xl font-bold text-slate-800">Verified Local Guides</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockGuides.map((guide) => {
                const isBooked = bookedGuides.includes(guide.id);
                // Duty Status Syncing (Ravi is offline if isPartnerOnDuty is toggled off)
                const isAvailable = guide.id === 'guide-1' ? isPartnerOnDuty : guide.available;
                
                return (
                  <div key={guide.id} className="rounded-2xl border border-slate-105 bg-white p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={guide.image} 
                          alt={guide.name} 
                          className="h-14 w-14 rounded-full object-cover ring-2 ring-emerald-500/20"
                        />
                        <div>
                          <div className="flex items-center space-x-1.5">
                            <h3 className="font-bold text-sm text-slate-800">{guide.name}</h3>
                            <ShieldCheck className="h-4 w-4 text-emerald-600" />
                          </div>
                          <p className="text-xs text-emerald-800 font-semibold">{guide.specialty}</p>
                          <div className="flex items-center space-x-1 text-[10px] text-slate-400 mt-0.5 font-semibold">
                            <span>{guide.languages.join(' • ')}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 border-t border-b border-slate-100 py-3 text-center text-xs">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase font-extrabold">Price</div>
                          <div className="font-bold text-slate-800">₹{guide.price}</div>
                          <div className="text-[9px] text-slate-400">/{guide.duration}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase font-extrabold">Distance</div>
                          <div className="font-bold text-slate-800 flex items-center justify-center space-x-0.5">
                            <MapPin className="h-3 w-3 text-slate-400" />
                            <span>{guide.distance.split(' ')[0]} km</span>
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase font-extrabold">Rating</div>
                          <div className="font-bold text-slate-800 flex items-center justify-center space-x-0.5">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            <span>{guide.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold px-1">
                        <span className="text-slate-400">Status:</span>
                        {isAvailable ? (
                          <span className="text-emerald-700 flex items-center space-x-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                            <span>🟢 Available</span>
                          </span>
                        ) : (
                          <span className="text-slate-400 flex items-center space-x-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-350" />
                            <span>⚪ Unavailable</span>
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleBookGuide(guide.id, isAvailable)}
                        disabled={isBooked || !isAvailable}
                        className={`w-full text-center rounded-xl py-2.5 text-xs font-bold transition-all active:scale-98 cursor-pointer ${
                          !isAvailable
                            ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                            : isBooked
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
                        }`}
                      >
                        {!isAvailable 
                          ? 'Unavailable' 
                          : isBooked 
                          ? 'Booked (Confirmed)' 
                          : 'View Profile / Book'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TRANSPORT MARKETPLACE */}
        {categoryTab === 'Transport (Idle Capacity)' && (
          <div className="space-y-6 text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Idle Capacity Marketplace</h2>
                <p className="text-xs text-slate-505 font-semibold">Turn unused local transport capacity into additional income.</p>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                Eco-Friendly Co-sharing
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockTransport.map((cab) => {
                const isBooked = bookedTransport.includes(cab.id);
                return (
                  <div key={cab.id} className="rounded-2xl border border-slate-105 bg-white p-5 shadow-xs flex flex-col md:flex-row gap-5 hover:shadow-md transition-all">
                    <img 
                      src={cab.image} 
                      alt={cab.provider} 
                      className="h-28 w-full md:w-36 rounded-xl object-cover self-center"
                    />
                    <div className="space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-sm text-slate-850">{cab.provider}</h3>
                          <span className="inline-flex items-center rounded-sm bg-amber-50 border border-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-800">
                            🚙 {cab.seats} seats left
                          </span>
                        </div>
                        <div className="text-xs text-slate-550 font-semibold">Route: {cab.route}</div>
                        <div className="flex items-center space-x-4 text-[10px] text-slate-400 font-semibold pt-1">
                          <span className="flex items-center space-x-1">
                            <Clock className="h-3.5 w-3.5 text-slate-400" />
                            <span>{cab.time}</span>
                          </span>
                          <span>₹{cab.price}/person</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleBookTransport(cab.id)}
                        disabled={isBooked}
                        className={`w-full rounded-xl py-2 text-xs font-bold transition-all cursor-pointer ${
                          isBooked
                            ? 'bg-emerald-50 text-emerald-850 border border-emerald-205 cursor-default'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
                        }`}
                      >
                        {isBooked ? 'Booking Confirmed' : 'Book Now'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* EXPERIENCES MARKETPLACE */}
        {categoryTab === 'Experiences' && (
          <div className="space-y-6 text-left">
            <h2 className="text-xl font-bold text-slate-800">Authentic Local Experiences</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {mockExperiences.map((exp) => (
                <div key={exp.id} className="rounded-2xl border border-slate-105 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                  <img 
                    src={exp.image} 
                    alt={exp.title} 
                    className="h-32 w-full object-cover"
                  />
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <h3 className="font-bold text-xs text-slate-800 line-clamp-2 leading-tight">{exp.title}</h3>
                      <p className="text-[10px] text-slate-400 font-semibold">By {exp.provider}</p>
                    </div>
                    
                    <div className="space-y-2 border-t border-slate-50 pt-2 text-[10px] font-semibold">
                      <div className="flex justify-between items-center text-slate-500">
                        <span>Price:</span>
                        <span className="font-bold text-slate-850">₹{exp.price}</span>
                      </div>
                      <div className="flex justify-between items-center text-emerald-800">
                        <span>Local Impact:</span>
                        <span className="font-bold">₹{exp.localImpact}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-500 pt-1">
                        <span>Rating:</span>
                        <span className="flex items-center space-x-0.5 text-slate-850 font-bold">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span>{exp.rating}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
