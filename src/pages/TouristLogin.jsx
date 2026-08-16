import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { User, Mail, Lock, Phone, Globe, Sparkles } from 'lucide-react';

export default function TouristLogin({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isRegister = location.pathname.includes('/register');

  // Form states
  const [email, setEmail] = useState('tourist@yatrasaathi.com');
  const [password, setPassword] = useState('password');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [language, setLanguage] = useState('English');
  const [interests, setInterests] = useState([]);

  const handleInterestToggle = (interest) => {
    setInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin('tourist', { 
      name: email === 'tourist@yatrasaathi.com' ? 'Aarav Sharma' : email.split('@')[0], 
      email 
    });
    navigate('/tourist');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (regPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    onLogin('tourist', { name: name || 'Aarav Sharma', email: regEmail });
    navigate('/tourist');
  };

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4rem)] flex items-stretch">
      <div className="mx-auto max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 md:my-10 md:rounded-3xl overflow-hidden bg-white md:shadow-xl border border-slate-105">
        
        {/* Left Side: Tourist Inspiration (Travel-themed) */}
        <div className="md:col-span-5 relative bg-emerald-900 text-white p-8 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <img
              src="/images/hero/tourist-login-bg.jpg"
              alt="Indian Mountains Travel"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-900/60 to-transparent z-10" />
          
          <div className="relative z-20 text-left space-y-3">
            <div className="inline-flex rounded-full bg-white/20 p-2 text-emerald-100 backdrop-blur-xs">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-extrabold leading-tight">YatraSaathi Traveller</h3>
            <p className="text-xs text-emerald-100 font-semibold leading-relaxed">
              Explore ancient ruins, hidden waterfall trails, and authentic family-cooked meals across India.
            </p>
          </div>

          <div className="relative z-20 text-left space-y-2 pt-16 md:pt-0">
            <div className="text-[10px] uppercase font-bold tracking-widest text-emerald-300">Community Payouts</div>
            <div className="text-2xl font-extrabold">80%+ Direct Payout</div>
            <div className="text-[9px] text-emerald-150 font-semibold leading-relaxed">
              We ensure our travel spend is distributed directly to rural guides, local restaurants, and craft families.
            </div>
          </div>
        </div>

        {/* Right Side: Authentication forms */}
        <div className="md:col-span-7 p-6 md:p-10 text-left flex flex-col justify-center space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {isRegister ? 'Create Tourist Account' : 'Welcome Back, Traveller'}
            </h2>
            <p className="text-xs text-slate-500 font-bold leading-normal">
              {isRegister 
                ? 'Join YatraSaathi to plan custom, community-focused trips.' 
                : 'Plan smarter journeys and discover authentic local experiences.'}
            </p>
          </div>

          {!isRegister ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-550">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 pl-10 pr-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-550">Password</label>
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

              <div className="flex items-center justify-between text-xs font-bold">
                <label className="flex items-center space-x-2 cursor-pointer text-slate-600">
                  <input type="checkbox" className="h-4.5 w-4.5 rounded-sm border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer" />
                  <span>Remember Me</span>
                </label>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-emerald-700 hover:text-emerald-800">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full text-center inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 text-sm shadow-xs transition-all active:scale-98 cursor-pointer"
              >
                Login
              </button>

              <div className="text-center pt-2 text-xs font-semibold text-slate-550">
                Don't have an account?{' '}
                <Link to="/register/tourist" className="text-emerald-700 hover:underline">
                  Create Tourist Account
                </Link>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-550">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 pl-10 pr-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1"
                    placeholder="Enter full name"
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
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1"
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
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 px-3.5 py-2.5 bg-slate-50 focus:outline-hidden focus:ring-1"
                    placeholder="Phone number"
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

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-555">Preferred Language</label>
                <div className="relative">
                  <Globe className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full text-sm font-semibold rounded-lg border border-slate-205 pl-10 pr-3.5 py-2.5 bg-slate-50 focus:outline-hidden text-slate-700"
                  >
                    <option>English</option>
                    <option>Kannada</option>
                    <option>Hindi</option>
                    <option>Tamil</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-555 block">Travel Interests</label>
                <div className="flex flex-wrap gap-1.5">
                  {['Nature', 'Culture', 'Food', 'Adventure', 'Heritage'].map((interest) => {
                    const isSelected = interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleInterestToggle(interest)}
                        className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full text-center inline-flex items-center justify-center rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 text-sm shadow-xs transition-all active:scale-98 cursor-pointer"
              >
                Create Tourist Account
              </button>

              <div className="text-center pt-2 text-xs font-semibold text-slate-550">
                Already have an account?{' '}
                <Link to="/login/tourist" className="text-emerald-700 hover:underline">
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
