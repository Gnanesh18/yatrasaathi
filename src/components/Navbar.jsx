import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, Settings, Calendar, Heart, Shield, Compass, ChevronDown } from 'lucide-react';

export default function Navbar({ isAuthenticatedTourist, isAuthenticatedPartner, currentUser, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Check if we are in the provider route
  const isProvider = location.pathname.startsWith('/provider');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'For Local Partners', path: '/partner' },
    { name: 'About', path: '/about' },
  ];

  const handleLogoutClick = () => {
    onLogout();
    setIsDropdownOpen(false);
    setIsOpen(false);
    navigate('/');
  };

  // Dedicated Provider Header View
  if (isProvider && isAuthenticatedPartner) {
    return (
      <header className="sticky top-0 z-45 w-full border-b border-slate-100 bg-white shadow-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo & Name */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-emerald-800">YatraSaathi</span>
              <span className="text-[10px] text-slate-400">Local Partner Portal</span>
            </Link>
          </div>

          {/* Center */}
          <div className="hidden md:flex items-center space-x-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              Verified Partner
            </span>
          </div>

          {/* Right Profile Summary with Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-3 focus:outline-hidden hover:bg-slate-50 p-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <div className="text-right hidden sm:block">
                <div className="text-sm font-semibold text-slate-800">{currentUser?.name || 'Ravi Kumar'}</div>
                <div className="text-xs text-slate-500">{currentUser?.specialty || 'Heritage Guide'}</div>
              </div>
              <img
                src="/images/guides/ravi.jpg"
                alt="Partner Profile"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-emerald-500/20"
              />
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>

            {/* Partner Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white p-2 shadow-lg ring-1 ring-black/5 z-50">
                <Link
                  to="/provider"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-750"
                >
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Link>
                <Link
                  to="/provider"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-750"
                >
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </Link>
                <div className="my-1 border-t border-slate-100" />
                <button
                  onClick={handleLogoutClick}
                  className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-red-650 hover:bg-red-50 hover:text-red-750 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </header>
    );
  }

  // Tourist & Public Header View
  return (
    <header className="sticky top-0 z-45 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Tagline */}
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex flex-col">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold tracking-tight text-emerald-800">YatraSaathi</span>
            </div>
            <span className="text-[10px] text-slate-500 -mt-1 font-medium">Your AI-powered local travel companion</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-colors hover:text-emerald-700 ${
                  location.pathname === link.path ? 'text-emerald-800 font-bold' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          
          {/* Authenticated State vs Login */}
          {isAuthenticatedTourist ? (
            <div className="relative flex items-center space-x-3">
              {/* tastefull red SOS button (Requirement) */}
              <Link 
                to="/safety" 
                className="bg-red-50 hover:bg-red-100 border border-red-150 text-red-650 px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition-colors shadow-2xs animate-scaleUp"
              >
                <span>🚨</span>
                <span>SOS</span>
              </Link>

              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 text-slate-700 hover:text-emerald-800 focus:outline-hidden font-bold text-sm bg-slate-50 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <User className="h-4 w-4 text-emerald-750" />
                  <span>Hi, {currentUser?.name || 'Traveller'}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>

                {/* Tourist Dropdown */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white p-2 shadow-lg ring-1 ring-black/5 z-50">
                    <Link
                      to="/tourist"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-750"
                    >
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                    <Link
                      to="/tourist"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-750"
                    >
                      <Compass className="h-4 w-4" />
                      <span>My Trips</span>
                    </Link>
                    <Link
                      to="/tourist"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-750"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                    <div className="my-1 border-t border-slate-100" />
                    <button
                      onClick={handleLogoutClick}
                      className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-red-650 hover:bg-red-50 hover:text-red-750 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : isAuthenticatedPartner ? (
            <Link
              to="/provider"
              className="text-sm font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg hover:bg-emerald-100"
            >
              Dashboard: {currentUser?.name || 'Ravi'}
            </Link>
          ) : (
            <Link
              to="/login"
              className="text-sm font-bold text-slate-600 hover:text-emerald-755 transition-colors px-3 py-1.5"
            >
              Login
            </Link>
          )}

          <Link
            to="/plan"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-800 hover:shadow-md active:scale-95"
          >
            Plan My Journey
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-hidden"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white py-4 shadow-lg animate-fadeIn">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-3 py-2 text-base font-semibold hover:bg-slate-50 hover:text-emerald-700 ${
                  location.pathname === link.path ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 border-t border-slate-100 pt-4 space-y-2">
              
              {isAuthenticatedTourist ? (
                <>
                  <div className="px-3 py-2 text-sm font-bold text-slate-700">
                    Logged in as: {currentUser?.name}
                  </div>
                  <Link
                    to="/tourist"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-md px-3 py-2 text-base font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Traveller Dashboard
                  </Link>
                  <Link
                    to="/safety"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-md px-3 py-2 text-base font-bold text-red-650 hover:bg-red-50"
                  >
                    🚨 Emergency SOS (Safety)
                  </Link>
                  <button
                    onClick={handleLogoutClick}
                    className="flex w-full items-center space-x-2 rounded-md px-3 py-2 text-left text-base font-bold text-red-650 hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </>
              ) : isAuthenticatedPartner ? (
                <>
                  <Link
                    to="/provider"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-md px-3 py-2 text-base font-semibold text-slate-650 hover:bg-slate-50"
                  >
                    Partner Dashboard
                  </Link>
                  <button
                    onClick={handleLogoutClick}
                    className="flex w-full items-center space-x-2 rounded-md px-3 py-2 text-left text-base font-bold text-red-650 hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center rounded-lg border border-slate-200 py-2.5 text-center text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  Login
                </Link>
              )}

              <Link
                to="/plan"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-emerald-700 py-3 text-center text-sm font-bold text-white hover:bg-emerald-800"
              >
                Plan My Journey
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
