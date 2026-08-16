import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Briefcase, Mail, Lock, Phone, Globe, User, MapPin, BarChart3, Star, Landmark } from 'lucide-react';

export default function PartnerLogin({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isRegister = location.pathname.includes('/register');

  // Form states
  const [email, setEmail] = useState('partner@yatrasaathi.com');
  const [password, setPassword] = useState('password');
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [category, setCategory] = useState('Local Guide');
  const [pLocation, setPLocation] = useState('Coorg, Karnataka');
  const [languages, setLanguages] = useState(['Kannada', 'English']);

  const handleLanguageToggle = (lang) => {
    setLanguages(prev =>
      prev.includes(lang)
        ? prev.filter(l => l !== lang)
        : [...prev, lang]
    );
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin('partner', { 
      name: email === 'partner@yatrasaathi.com' ? 'Ravi Kumar' : name || 'Local Partner', 
      email,
      specialty: category || 'Local Guide',
      rating: 4.8
    });
    navigate('/provider');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (regPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    onLogin('partner', {
      name: name || 'Local Partner',
      email: regEmail,
      specialty: category || 'Local Guide',
      rating: 5.0
    });
    navigate('/provider');
  };

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] flex items-stretch">
      <div className="mx-auto max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 md:my-10 md:rounded-3xl overflow-hidden bg-white md:shadow-xl border border-slate-105">
        
        {/* Left Side: Business & Earnings Showcase (Partner-themed) */}
        <div className="md:col-span-5 relative bg-emerald-950 text-white p-8 flex flex-col justify-between overflow-hidden">
          {/* Background image: Local craft maker / guide */}
          <div className="absolute inset-0 z-0 opacity-25">
            <img
              src="/images/hero/partner-login-bg.jpg"
              alt="Local Indian Artisan Craft Workshop"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-900/80 to-transparent z-10" />

          <div className="relative z-20 text-left space-y-3">
            <div className="inline-flex rounded-full bg-white/20 p-2 text-emerald-100 backdrop-blur-xs">
              <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-extrabold leading-tight">YatraSaathi Partner</h3>
            <p className="text-xs text-emerald-150 font-semibold leading-relaxed">
              List walking tours, homestay rooms, transport vehicles, or artisan courses to receive bookings directly.
            </p>
          </div>

          {/* Quick Metrics display */}
          <div className="relative z-20 text-left space-y-4 pt-16 md:pt-0">
            <div className="text-[10px] uppercase font-bold tracking-widest text-emerald-300">Partner Earnings</div>
            
            <div className="bg-emerald-900/80 rounded-xl p-3 border border-emerald-800 space-y-2 max-w-[200px]">
              <div className="flex items-center justify-between text-[9px] text-emerald-200 font-bold uppercase">
                <span>Ravi's Revenue</span>
                <span className="flex items-center text-amber-400">
                  <Star className="h-2.5 w-2.5 fill-amber-400 mr-0.5" /> 4.8
                </span>
              </div>
              <div className="text-xl font-extrabold">₹3,450 / week</div>
              <div className="w-full bg-emerald-950 h-1 rounded-full overflow-hidden">
                <div className="bg-emerald-450 h-full w-[70%]" />
              </div>
            </div>

            <div className="text-[9px] text-emerald-200 font-semibold leading-relaxed">
              Accept bookings, toggle duty slots, and manage service listings from a single operations panel.
            </div>
          </div>
        </div>

        {/* Right Side: Signin Form */}
        <div className="md:col-span-7 p-6 md:p-10 text-left flex flex-col justify-center space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {isRegister ? 'Register as Local Partner' : 'Welcome Back, Local Partner'}
            </h2>
            <p className="text-xs text-slate-500 font-bold leading-normal">
              {isRegister 
                ? 'Create a partner account to offer services.'
                : 'Manage your services, availability, bookings and earnings.'}
            </p>
          </div>

          {!isRegister ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-550">Email / Phone</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 pl-10 pr-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 pl-10 pr-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-end text-xs font-bold">
                <a href="#" onClick={(e) => e.preventDefault()} className="text-emerald-700 hover:text-emerald-800">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full text-center inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 text-sm shadow-xs transition-all active:scale-98 cursor-pointer"
              >
                Partner Login
              </button>

              <div className="text-center pt-2 text-xs font-semibold text-slate-550">
                Don't have an account?{' '}
                <Link to="/register/partner" className="text-emerald-700 hover:underline">
                  Register as Local Partner
                </Link>
              </div>
            </form>
          ) : (
            // Partner Register Form
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-550">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 pl-10 pr-3.5 py-2.5 bg-slate-50 focus:outline-hidden"
                    placeholder="Enter full name"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-550">Business / Service Name</label>
                <div className="relative">
                  <Landmark className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 pl-10 pr-3.5 py-2.5 bg-slate-50 focus:outline-hidden"
                    placeholder="e.g. Coorg Heritage Guides"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Email</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden"
                    placeholder="Email"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden"
                    placeholder="Phone"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Password</label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Confirm</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-xs font-semibold rounded-lg border border-slate-205 px-2 py-2.5 bg-slate-50 text-slate-700"
                  >
                    <option>Local Guide</option>
                    <option>Transport</option>
                    <option>Homestay</option>
                    <option>Restaurant</option>
                    <option>Local Experience</option>
                    <option>Artisan</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-2.5 top-3.5 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={pLocation}
                      onChange={(e) => setPLocation(e.target.value)}
                      className="w-full text-xs font-semibold rounded-lg border border-slate-205 pl-8 pr-2 py-2.5 bg-slate-50 text-slate-700"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-555 block">Languages</label>
                <div className="flex flex-wrap gap-1.5">
                  {['Kannada', 'English', 'Hindi', 'Tamil'].map((lang) => {
                    const isSelected = languages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => handleLanguageToggle(lang)}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full text-center inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 text-sm shadow-xs transition-all active:scale-98 cursor-pointer"
              >
                Create Partner Account
              </button>

              <div className="text-center pt-2 text-xs font-semibold text-slate-550">
                Already have an account?{' '}
                <Link to="/login/partner" className="text-emerald-700 hover:underline">
                  Login
                </Link>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
