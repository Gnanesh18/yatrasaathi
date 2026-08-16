import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import AskSaathi from './components/AskSaathi';
import Home from './pages/Home';
import Plan from './pages/Plan';
import Itinerary from './pages/Itinerary';
import Explore from './pages/Explore';
import Safety from './pages/Safety';
import Impact from './pages/Impact';
import Provider from './pages/Provider';
import About from './pages/About';
import PartnerInfo from './pages/PartnerInfo';
import LoginSelection from './pages/LoginSelection';
import TouristLogin from './pages/TouristLogin';
import PartnerLogin from './pages/PartnerLogin';
import TouristDashboard from './pages/TouristDashboard';
import HowItWorks from './pages/HowItWorks';

// Protected Route Wrapper Component
function ProtectedRoute({ isAllowed, redirectPath, children }) {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }
  return children;
}

function AppContent() {
  const location = useLocation();

  // Authentication states (synchronized with localStorage)
  const [isAuthenticatedTourist, setIsAuthenticatedTourist] = useState(() => {
    const saved = localStorage.getItem('ys_tourist_auth');
    return saved === 'true';
  });
  
  const [isAuthenticatedPartner, setIsAuthenticatedPartner] = useState(() => {
    const saved = localStorage.getItem('ys_partner_auth');
    return saved === 'true';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('ys_user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  // Local partner On Duty/Off Duty status state
  const [isPartnerOnDuty, setIsPartnerOnDuty] = useState(() => {
    const saved = localStorage.getItem('ys_partner_duty');
    return saved !== 'false'; // default true
  });

  const [preferences, setPreferences] = useState({
    destination: 'Coorg, Karnataka',
    duration: '3 Days',
    budget: '₹8,000',
    travelers: '2 Travelers',
    selectedInterests: ['Nature', 'Culture', 'Food'],
    travelStyle: 'Balanced',
    preference: 'Hidden gems',
    avoidCrowded: true,
    preferLocal: true
  });
  
  const [weatherSimulated, setWeatherSimulated] = useState(false);
  const [bookedGuides, setBookedGuides] = useState([]);
  const [bookedTransport, setBookedTransport] = useState([]);

  // Persist states
  useEffect(() => {
    localStorage.setItem('ys_tourist_auth', isAuthenticatedTourist.toString());
  }, [isAuthenticatedTourist]);

  useEffect(() => {
    localStorage.setItem('ys_partner_auth', isAuthenticatedPartner.toString());
  }, [isAuthenticatedPartner]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ys_user_profile', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ys_user_profile');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ys_partner_duty', isPartnerOnDuty.toString());
  }, [isPartnerOnDuty]);

  const handleLogin = (role, userProfile) => {
    setCurrentUser(userProfile);
    if (role === 'tourist') {
      setIsAuthenticatedTourist(true);
      setIsAuthenticatedPartner(false);
    } else if (role === 'partner') {
      setIsAuthenticatedPartner(true);
      setIsAuthenticatedTourist(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticatedTourist(false);
    setIsAuthenticatedPartner(false);
    setCurrentUser(null);
    localStorage.removeItem('ys_tourist_auth');
    localStorage.removeItem('ys_partner_auth');
    localStorage.removeItem('ys_user_profile');
  };

  // Check if we are on provider dashboard
  const isProvider = location.pathname.startsWith('/provider');

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/20 font-sans antialiased text-slate-800">
      <Navbar 
        isAuthenticatedTourist={isAuthenticatedTourist} 
        isAuthenticatedPartner={isAuthenticatedPartner}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <div className="flex-grow">
        <Routes>
          {/* Public Tourist Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/partner" element={<PartnerInfo />} />
          <Route path="/plan" element={<Plan setPreferences={setPreferences} />} />
          <Route 
            path="/itinerary" 
            element={
              <Itinerary 
                preferences={preferences} 
                weatherSimulated={weatherSimulated} 
                setWeatherSimulated={setWeatherSimulated}
                bookedGuides={bookedGuides}
                isPartnerOnDuty={isPartnerOnDuty}
              />
            } 
          />
          <Route 
            path="/explore" 
            element={
              <Explore 
                bookedGuides={bookedGuides} 
                setBookedGuides={setBookedGuides}
                bookedTransport={bookedTransport}
                setBookedTransport={setBookedTransport}
                isPartnerOnDuty={isPartnerOnDuty}
              />
            } 
          />
          <Route 
            path="/safety" 
            element={
              <ProtectedRoute isAllowed={isAuthenticatedTourist} redirectPath="/login/tourist">
                <Safety />
              </ProtectedRoute>
            } 
          />
          <Route path="/impact" element={<Impact />} />
          
          {/* Authentication Selection & Login Routes */}
          <Route path="/login" element={<LoginSelection />} />
          <Route path="/login/tourist" element={<TouristLogin onLogin={handleLogin} />} />
          <Route path="/login/partner" element={<PartnerLogin onLogin={handleLogin} />} />
          <Route path="/register/tourist" element={<TouristLogin onLogin={handleLogin} />} />
          <Route path="/register/partner" element={<PartnerLogin onLogin={handleLogin} />} />
          
          {/* Protected Dashboards */}
          <Route 
            path="/tourist" 
            element={
              <ProtectedRoute isAllowed={isAuthenticatedTourist} redirectPath="/login/tourist">
                <TouristDashboard user={currentUser} />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/provider" 
            element={
              <ProtectedRoute isAllowed={isAuthenticatedPartner} redirectPath="/login/partner">
                <Provider 
                  isPartnerOnDuty={isPartnerOnDuty} 
                  setIsPartnerOnDuty={setIsPartnerOnDuty} 
                  user={currentUser}
                />
              </ProtectedRoute>
            } 
          />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      
      {/* Floating Chatbot Assistant displayed on tourist pages */}
      {!isProvider && <AskSaathi />}
      
      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-6 text-center text-xs text-slate-400 font-semibold mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-2">
          <div>© {new Date().getFullYear()} YatraSaathi. All rights reserved.</div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-emerald-700" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-emerald-700" onClick={(e) => e.preventDefault()}>Terms of Service</a>
            <span>•</span>
            <Link to="/partner" className="hover:text-emerald-800">Local Partner Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
