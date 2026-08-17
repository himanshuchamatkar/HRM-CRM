'use client';

import React, { useState, useEffect } from 'react';
import { useDemo } from '../context/DemoContext';
import PresenterBar from '../components/layout/PresenterBar';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import MobileFrame from '../components/layout/MobileFrame';
import MobileApp from '../components/mobile/MobileApp';

// Page Imports
import AdminDashboard from '../components/dashboard/AdminDashboard';
import Employees from '../components/hrms/Employees';
import AttendanceManager from '../components/hrms/AttendanceManager';
import OfficeLocations from '../components/hrms/OfficeLocations';
import LeaveManager from '../components/hrms/LeaveManager';
import ShiftsRoster from '../components/hrms/ShiftsRoster';
import PayrollManager from '../components/hrms/PayrollManager';
import ExpensesManager from '../components/hrms/ExpensesManager';
import AssetsManager from '../components/hrms/AssetsManager';
import RecruitmentManager from '../components/hrms/RecruitmentManager';
import OnboardingManager from '../components/hrms/OnboardingManager';
import PerformanceManager from '../components/hrms/PerformanceManager';

// CRM Imports
import CrmDashboard from '../components/crm/CrmDashboard';
import LeadsManager from '../components/crm/LeadsManager';
import Customer360 from '../components/crm/Customer360';
import VisitsManager from '../components/crm/VisitsManager';
import GPSTracker from '../components/crm/GPSTracker';
import MeetingsManager from '../components/crm/MeetingsManager';
import TasksManager from '../components/crm/TasksManager';

// Shared Imports
import AnnouncementsManager from '../components/crm/AnnouncementsManager';
import ReportsHub from '../components/crm/ReportsHub';
import SettingsManager from '../components/crm/SettingsManager';

import { KeyRound, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Page() {
  const { userRole, login } = useDemo();
  
  // Theme state
  const [darkMode, setDarkMode] = useState(false);

  // Desktop route tabs navigation
  const [activeTab, setActiveTab] = useState('hrms-dashboard');

  // Employee mobile app navigation
  const [activeMobileTab, setActiveMobileTab] = useState('home');

  // Filter pass-through states (for KPI click navigation)
  const [leaveFilter, setLeaveFilter] = useState('');
  const [expenseFilter, setExpenseFilter] = useState('');
  const [visitFilter, setVisitFilter] = useState('');

  // Login form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('demo123');
  const [loginError, setLoginError] = useState(false);

  // Reset tab when role changes
  useEffect(() => {
    if (userRole === 'HR Manager') {
      setActiveTab('hrms-dashboard');
    } else if (userRole === 'Finance Manager') {
      setActiveTab('payroll');
    } else if (userRole === 'Sales Manager') {
      setActiveTab('crm-dashboard');
    } else if (userRole === 'Super Admin') {
      setActiveTab('hrms-dashboard');
    }
  }, [userRole]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email);
    if (!success) {
      setLoginError(true);
    } else {
      setLoginError(false);
    }
  };

  const handleQuickDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
    login(demoEmail);
  };

  // Render subpages inside admin desktop dashboard
  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'hrms-dashboard': 
        return (
          <AdminDashboard 
            setActiveTab={setActiveTab} 
            setLeaveFilter={setLeaveFilter}
            setExpenseFilter={setExpenseFilter}
            setVisitFilter={setVisitFilter}
          />
        );
      case 'employees': 
        return <Employees />;
      case 'attendance': 
        return <AttendanceManager />;
      case 'leave': 
        return <LeaveManager initialFilter={leaveFilter} />;
      case 'shifts': 
        return <ShiftsRoster />;
      case 'payroll': 
        return <PayrollManager />;
      case 'expenses': 
        return <ExpensesManager initialFilter={expenseFilter} />;
      case 'assets': 
        return <AssetsManager />;
      case 'recruitment': 
        return <RecruitmentManager />;
      case 'onboarding': 
        return <OnboardingManager />;
      case 'performance': 
        return <PerformanceManager />;
      
      // CRM
      case 'crm-dashboard': 
        return <CrmDashboard />;
      case 'leads': 
        return <LeadsManager />;
      case 'customers': 
        return <Customer360 />;
      case 'visits': 
        return <VisitsManager initialFilter={visitFilter} />;
      case 'gps': 
        return <GPSTracker />;
      case 'meetings': 
        return <MeetingsManager />;
      case 'tasks': 
        return <TasksManager />;
      
      // Shared
      case 'announcements': 
        return <AnnouncementsManager />;
      case 'reports': 
        return <ReportsHub />;
      case 'settings': 
        return <SettingsManager />;
      default: 
        return <AdminDashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className={darkMode ? 'dark bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans transition-colors' : 'bg-slate-50 text-slate-900 min-h-screen flex flex-col font-sans transition-colors'}>
      {/* Telemetry Presenter Bar */}
      <PresenterBar />

      {userRole === null ? (
        /* RENDER PREMIUM SaaS LOGIN SCREEN */
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-100 dark:bg-slate-950/20 min-h-[calc(100vh-3rem)]">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-3xl p-8 space-y-6 text-xs text-left">
            {/* Branding logo */}
            <div className="flex items-center space-x-3 justify-center">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold text-xl shadow-lg shadow-indigo-200 dark:shadow-none">
                Ω
              </div>
              <div className="text-left leading-tight">
                <h2 className="text-base font-black text-slate-850 dark:text-slate-100">OmniSync</h2>
                <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Integrated HRMS & CRM</p>
              </div>
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Demonstration Sign-In</h3>
              <p className="text-slate-400">Interactive frontend-only prototype client display.</p>
            </div>

            {/* Error flag */}
            {loginError && (
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl font-semibold flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Demo account not found. Try bypass buttons below.</span>
              </div>
            )}

            {/* Login form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Account Email address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@demo.com, employee@demo.com"
                  className="w-full p-2.5 border rounded-xl dark:bg-slate-950 font-semibold"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full p-2.5 border rounded-xl dark:bg-slate-950 font-bold"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 dark:shadow-none transition-all flex items-center justify-center space-x-2 text-xs"
              >
                <KeyRound className="w-4.5 h-4.5" />
                <span>Sign In Securely</span>
              </button>
            </form>

            {/* Demo bypass click buttons */}
            <div className="border-t dark:border-slate-800 pt-5 space-y-3">
              <p className="text-center font-bold text-slate-400 text-[10px] uppercase tracking-wide">Or Bypass login with Roles</p>
              
              <div className="grid grid-cols-2 gap-2 text-center font-bold">
                {[
                  { label: "Super Admin", email: "admin@demo.com", bg: "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-100" },
                  { label: "HR Manager", email: "hr@demo.com", bg: "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-100" },
                  { label: "Finance Dept", email: "finance@demo.com", bg: "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-100" },
                  { label: "Sales Manager", email: "sales@demo.com", bg: "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-100" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickDemoLogin(item.email)}
                    className={`py-2 px-3 border rounded-xl transition-all ${item.bg}`}
                  >
                    {item.label}
                  </button>
                ))}
                
                <button
                  onClick={() => handleQuickDemoLogin("employee@demo.com")}
                  className="col-span-2 py-2 px-3 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-100 rounded-xl transition-all font-bold"
                >
                  Continue as Employee (Mobile App)
                </button>
              </div>
            </div>

            {/* disclaimer */}
            <div className="flex items-center space-x-2 p-2 bg-slate-50 dark:bg-slate-900 border rounded-xl">
              <HelpCircle className="w-4 h-4 text-indigo-500 shrink-0" />
              <span className="text-[10px] text-slate-400">Password is set to <strong>demo123</strong> for all demo credentials.</span>
            </div>
          </div>
        </div>
      ) : userRole === 'Employee' ? (
        /* RENDER MOBILE CONTAINER FOR EMPLOYEE */
        <MobileFrame activeMobileTab={activeMobileTab} setActiveMobileTab={setActiveMobileTab}>
          <MobileApp activeMobileTab={activeMobileTab} setActiveMobileTab={setActiveMobileTab} />
        </MobileFrame>
      ) : (
        /* RENDER DESKTOP ADMIN SHELL INTERFACE */
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          {/* Main workspace container */}
          <main className="flex-1 overflow-y-auto flex flex-col h-[calc(100vh-4rem)] bg-slate-50/50 dark:bg-slate-950/40">
            {/* Header navbar */}
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            
            {/* Inner scroll workspace */}
            <div className="flex-1">
              {renderActiveTabContent()}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
