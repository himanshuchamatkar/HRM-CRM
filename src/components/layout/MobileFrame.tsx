'use client';

import React from 'react';
import { Home, Calendar, MapPin, CheckSquare, User, Wifi, Battery } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
  activeMobileTab: string;
  setActiveMobileTab: (tab: string) => void;
}

export default function MobileFrame({ children, activeMobileTab, setActiveMobileTab }: MobileFrameProps) {
  // Current time for the phone status bar
  const getPhoneTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'visits', label: 'Visits', icon: MapPin },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-6rem)] py-6 px-4 bg-slate-100 dark:bg-slate-950/20">
      {/* Device Bezel */}
      <div className="relative w-full max-w-[390px] h-[800px] rounded-[50px] border-[12px] border-slate-900 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col ring-8 ring-slate-800/20">
        
        {/* Notch / Dynamic Island */}
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-full z-50 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-slate-800/80 mr-12" /> {/* Camera */}
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-900/40" /> {/* Sensor */}
        </div>

        {/* Status Bar */}
        <div className="h-12 pt-3 px-8 flex justify-between items-center text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/80 shrink-0 select-none z-40">
          <span>{getPhoneTime()}</span>
          <div className="flex items-center space-x-1.5">
            <Wifi className="w-3.5 h-3.5" />
            <span className="text-[10px]">5G</span>
            <Battery className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
          </div>
        </div>

        {/* Phone screen viewable body */}
        <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 flex flex-col relative">
          {children}
        </div>

        {/* Home Indicator & Bottom Nav */}
        <div className="bg-white/80 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 shrink-0 pb-6 z-40">
          {/* Bottom Tabs */}
          <nav className="flex justify-around items-center h-16">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeMobileTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMobileTab(item.id)}
                  className="flex flex-col items-center justify-center w-14 h-full relative"
                >
                  <Icon className={`w-5.5 h-5.5 transition-colors ${
                    isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
                  }`} />
                  <span className={`text-[10px] mt-1 font-semibold ${
                    isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
                  }`}>
                    {item.label}
                  </span>
                  {isSelected && (
                    <span className="absolute top-0 w-8 h-1 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Swipe Indicator bar */}
          <div className="w-32 h-1 bg-slate-900 dark:bg-slate-700 rounded-full mx-auto -mt-1.5" />
        </div>

      </div>

      {/* Screen frame watermark/label */}
      <span className="text-xs font-bold text-slate-400 dark:text-slate-500 mt-3 select-none">
        Demo Mode • Simulated Employee Handset (Amit Sharma)
      </span>
    </div>
  );
}
