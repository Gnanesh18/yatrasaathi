import React, { useState } from 'react';
import { Star, CheckCircle, Clock, X, Calendar, Plus, ToggleLeft, ToggleRight, DollarSign, Activity } from 'lucide-react';
import Sidebar from '../components/Sidebar';

export default function Provider({ isPartnerOnDuty, setIsPartnerOnDuty, user }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Services list
  const [services, setServices] = useState([
    { id: 'srv-1', name: 'Heritage Walking Tour', price: 800, duration: '4 hours', available: true },
    { id: 'srv-2', name: 'Madikeri City Tour', price: 1000, duration: '5 hours', available: true },
    { id: 'srv-3', name: 'Coorg Village Experience', price: 900, duration: '4 hours', available: false }
  ]);

  // Bookings list
  const [bookings, setBookings] = useState([
    { id: 'bk-1', time: '09:00 AM', service: 'Heritage Walk', guests: 2, price: 800, status: 'Confirmed' },
    { id: 'bk-2', time: '01:00 PM', service: 'Fort History Tour', guests: 3, price: 1200, status: 'Confirmed' },
    { id: 'bk-3', time: '04:00 PM', service: 'Cultural Experience', guests: 2, price: 800, status: 'Pending' }
  ]);

  const toggleServiceAvailability = (id) => {
    setServices(prev =>
      prev.map(srv => (srv.id === id ? { ...srv, available: !srv.available } : srv))
    );
  };

  const handleApproveBooking = (id) => {
    setBookings(prev =>
      prev.map(bk => (bk.id === id ? { ...bk, status: 'Confirmed' } : bk))
    );
  };

  const handleDeclineBooking = (id) => {
    setBookings(prev =>
      prev.filter(bk => bk.id !== id)
    );
  };

  const totalEarnings = bookings
    .filter(b => b.status === 'Confirmed')
    .reduce((sum, b) => sum + b.price, 1450); // baseline cumulative earnings

  // Count active slots based on service toggles and duty state
  const availableSlotsCount = isPartnerOnDuty ? (services.filter(s => s.available).length + 1) : 0;

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] flex flex-col md:flex-row">
      {/* Sidebar navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Panel Content Area */}
      <main className="flex-1 p-6 md:p-8 space-y-6 text-left">
        
        {/* Profile Introduction Header & Go On/Off Duty Panel */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-5 gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Welcome, {user?.name || 'Ravi'}</h1>
            <p className="text-xs font-semibold text-slate-500 mt-1">
              {user?.specialty || 'Heritage Guide'} • Coorg District Partner
            </p>
          </div>

          {/* ON DUTY / OFF DUTY Toggle (Requirement 9) */}
          <div className="flex items-center space-x-3 bg-white border border-slate-100 rounded-2xl p-2.5 shadow-xs">
            <div className="text-left pr-2">
              <div className="text-xs font-bold text-slate-800">
                {isPartnerOnDuty ? '🟢 ON DUTY' : '⚪ OFF DUTY'}
              </div>
              <div className="text-[10px] text-slate-400 font-semibold leading-tight">
                {isPartnerOnDuty ? "Available for bookings" : "Currently unavailable"}
              </div>
            </div>
            <button
              onClick={() => setIsPartnerOnDuty(!isPartnerOnDuty)}
              className="text-slate-600 hover:text-slate-800 focus:outline-hidden transition-all cursor-pointer"
            >
              {isPartnerOnDuty ? (
                <ToggleRight className="h-9 w-9 text-emerald-700" />
              ) : (
                <ToggleLeft className="h-9 w-9 text-slate-300" />
              )}
            </button>
          </div>
        </div>

        {/* Top Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Bookings */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-[9px] font-extrabold uppercase text-slate-400 tracking-wider">Bookings</div>
            <div className="text-xl font-extrabold text-slate-800 mt-1">{bookings.length}</div>
            <div className="text-[9px] text-slate-455 font-semibold mt-0.5">Today</div>
          </div>

          {/* Earnings */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-[9px] font-extrabold uppercase text-slate-400 tracking-wider">Earnings</div>
            <div className="text-xl font-extrabold text-emerald-700 mt-1">₹{totalEarnings}</div>
            <div className="text-[9px] text-slate-455 font-semibold mt-0.5">Direct Payout</div>
          </div>

          {/* Available Slots */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-[9px] font-extrabold uppercase text-slate-400 tracking-wider">Available Slots</div>
            <div className="text-xl font-extrabold text-slate-800 mt-1">{availableSlotsCount}</div>
            <div className="text-[9px] text-slate-455 font-semibold mt-0.5">Linked to Duty Status</div>
          </div>

          {/* Rating */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-[9px] font-extrabold uppercase text-slate-400 tracking-wider">Rating</div>
            <div className="text-xl font-extrabold text-slate-800 mt-1 flex items-center space-x-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
              <span>4.8</span>
            </div>
            <div className="text-[9px] text-slate-455 font-semibold mt-0.5">120 reviews</div>
          </div>
        </div>

        {/* Dashboard Subview */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left: Bookings list */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                <h3 className="font-extrabold text-sm text-slate-800">Today's Bookings</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Chronological</span>
              </div>
              
              <div className="space-y-3">
                {bookings.map((bk) => (
                  <div 
                    key={bk.id} 
                    className={`rounded-xl border p-3 flex justify-between items-center transition-all ${
                      bk.status === 'Pending'
                        ? 'border-amber-250 bg-amber-50/20'
                        : 'border-slate-100 bg-slate-50/50'
                    }`}
                  >
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold text-slate-500">{bk.time}</span>
                        <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                          bk.status === 'Confirmed'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                            : 'bg-amber-50 text-amber-800 border border-amber-100'
                        }`}>
                          {bk.status}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800">{bk.service}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold">{bk.guests} Guests • Private Route</p>
                    </div>

                    <div className="text-right space-y-2">
                      <div className="text-xs font-bold text-slate-800">₹{bk.price}</div>
                      {bk.status === 'Pending' && (
                        <div className="flex space-x-1.5 justify-end">
                          <button
                            onClick={() => handleApproveBooking(bk.id)}
                            className="bg-emerald-700 hover:bg-emerald-800 text-white rounded-md p-1 font-bold text-[9px] px-2 shadow-xs transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleDeclineBooking(bk.id)}
                            className="bg-slate-200 hover:bg-slate-350 text-slate-700 rounded-md p-1 font-bold text-[9px] px-2 transition-colors cursor-pointer"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: My Services List with Availability Toggles */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                <h3 className="font-extrabold text-sm text-slate-800">My Services</h3>
                <button className="text-[10px] font-bold text-emerald-700 flex items-center space-x-0.5 hover:text-emerald-800 cursor-pointer">
                  <Plus className="h-3 w-3" />
                  <span>Add Service</span>
                </button>
              </div>

              <div className="space-y-3">
                {services.map((srv) => {
                  // Service availability is false if global duty status is off, or if individual service is off
                  const isSrvAvailable = isPartnerOnDuty && srv.available;
                  return (
                    <div key={srv.id} className="rounded-xl border border-slate-100 p-4 flex justify-between items-center bg-slate-50/30">
                      <div className="space-y-1 text-xs">
                        <h4 className="font-bold text-slate-800">{srv.name}</h4>
                        <p className="text-[10px] text-slate-400 font-semibold">₹{srv.price} / {srv.duration}</p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`text-[10px] font-bold ${isSrvAvailable ? 'text-emerald-700' : 'text-slate-400'}`}>
                          {isSrvAvailable ? 'Available' : 'Offline'}
                        </span>
                        <button
                          onClick={() => toggleServiceAvailability(srv.id)}
                          className="text-slate-655 hover:text-slate-855 transition-all cursor-pointer"
                        >
                          {srv.available ? (
                            <ToggleRight className="h-7 w-7 text-emerald-700" />
                          ) : (
                            <ToggleLeft className="h-7 w-7 text-slate-300" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* Other Tabs */}
        {activeTab !== 'dashboard' && (
          <div className="rounded-2xl border border-slate-100 bg-white p-8 text-slate-600 space-y-4">
            <h3 className="text-sm font-extrabold capitalize text-slate-800">{activeTab} Details</h3>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed">
              Managing reviews, scheduling, settings, and business profile details. Direct payout transfers occur automatically every Thursday.
            </p>
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className="inline-flex rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              Back to Dashboard
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
