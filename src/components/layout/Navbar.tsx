'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Bell, Sun, Moon, LogOut, Shield, Award, Landmark, MapPin } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const { userRole, currentUser, logout, notifications, clearNotifications } = useDemo();
  const [showNotifications, setShowNotifications] = useState(false);

  const getRoleIcon = () => {
    switch (userRole) {
      case 'Super Admin': return <Shield className="w-5 h-5 text-indigo-500" />;
      case 'HR Manager': return <Award className="w-5 h-5 text-emerald-500" />;
      case 'Finance Manager': return <Landmark className="w-5 h-5 text-amber-500" />;
      case 'Sales Manager': return <MapPin className="w-5 h-5 text-rose-500" />;
      default: return null;
    }
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between w-full h-16 px-6 border-b bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 transition-colors">
      {/* Brand Logo */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-600 text-white font-bold text-lg shadow-md shadow-indigo-200 dark:shadow-none">
          Ω
        </div>
        <div>
          <h1 className="font-bold text-slate-800 dark:text-slate-100 leading-tight">OmniSync</h1>
          <p className="text-xs text-slate-400 dark:text-slate-500">HRMS + CRM + Operations</p>
        </div>
      </div>

      {/* Right Tools */}
      <div className="flex items-center space-x-4">
        {/* Active Role Badge */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
          {getRoleIcon()}
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{userRole}</span>
        </div>

        {/* Theme Switcher */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                <span className="font-semibold text-sm text-slate-800 dark:text-slate-100">Live Alerts ({notifications.length})</span>
                {notifications.length > 0 && (
                  <button 
                    onClick={clearNotifications}
                    className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto py-1">
                {notifications.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-slate-400">
                    No new notifications
                  </div>
                ) : (
                  notifications.map((notif, index) => (
                    <div 
                      key={index}
                      className="px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 border-b border-slate-50 dark:border-slate-800/20 last:border-b-0 text-xs text-slate-600 dark:text-slate-300"
                    >
                      {notif}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Info & Logout */}
        <div className="flex items-center space-x-3 border-l border-slate-200 dark:border-slate-800 pl-4">
          <div className="hidden md:block text-right">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{currentUser?.name}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{currentUser?.designation}</p>
          </div>
          {currentUser?.photo ? (
            <img 
              src={currentUser.photo} 
              alt={currentUser.name} 
              className="w-9 h-9 rounded-full object-cover border border-indigo-100 dark:border-slate-700" 
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-slate-800 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">
              {currentUser?.name[0]}
            </div>
          )}
          
          <button 
            onClick={logout}
            className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
