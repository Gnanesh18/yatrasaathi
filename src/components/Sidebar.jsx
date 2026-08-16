import React from 'react';
import { LayoutDashboard, Briefcase, Calendar, BookOpen, CircleDollarSign, Star, User } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'services', name: 'My Services', icon: Briefcase },
    { id: 'availability', name: 'Availability', icon: Calendar },
    { id: 'bookings', name: 'Bookings', icon: BookOpen },
    { id: 'earnings', name: 'Earnings', icon: CircleDollarSign },
    { id: 'reviews', name: 'Reviews', icon: Star },
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 border-r border-slate-100 bg-white p-4 md:min-h-[calc(100vh-4rem)]">
      <div className="mb-6 hidden md:block">
        <div className="flex items-center space-x-3 rounded-lg bg-emerald-50/50 p-3">
          <div className="rounded-full bg-emerald-600 p-2 text-white">
            <User className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs text-emerald-800 font-bold uppercase tracking-wider">Verified Guide</div>
            <div className="text-sm font-semibold text-slate-800">Ravi Kumar</div>
          </div>
        </div>
      </div>
      
      <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-all whitespace-nowrap md:w-full ${
                isActive
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-700'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
