'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Play, Pause, RotateCcw, ChevronRight, ChevronLeft, Info, HelpCircle } from 'lucide-react';

const DEMO_STEPS = [
  { step: 1, title: "Super Admin Login", description: "Click 'Super Admin' role. View login page and click 'Continue as Admin'." },
  { step: 2, title: "Dashboard Stats Review", description: "Look at the main dashboard KPI cards: Present Today (112), On Leave (9), Pending Expenses (₹84,500). Cards are clickable!" },
  { step: 3, title: "Employee Directory", description: "Click 'Employees' in the sidebar to view the directory. Use search and filter by department." },
  { step: 4, title: "Employee Profile 360", description: "Select 'Amit Sharma' from the table. Explore the tabs: Overview, Attendance, Leave, Tasks, Documents." },
  { step: 5, title: "Office Geo-Fencing", description: "Go to settings/locations. Observe the Mumbai and Wardha office circles with editable radiuses." },
  { step: 6, title: "Leave Approval", description: "Go to 'Leave Requests'. Observe Pooja Hegde's pending request. Click 'Approve' and watch the toast alert." },
  { step: 7, title: "Payroll & Salary slips", description: "Go to 'Payroll processing'. Click 'Generate Payroll' to see processing animation, then check a salary slip." },
  { step: 8, title: "CRM Lead Pipeline", description: "Go to CRM -> 'Leads & Pipeline'. Switch to the Kanban board and drag 'Sunil Bajaj' to 'Contacted'." },
  { step: 9, title: "Customer 360 Page", description: "Go to CRM -> 'Customer 360'. Click 'ABC Industries' to review their historical contacts, notes, and visit history." },
  { step: 10, title: "Live GPS Track Map", description: "Go to CRM -> 'Live GPS track'. Click 'Start Simulation' in the GPS panel below. Watch employee markers drive along routes." },
  { step: 11, title: "Open Employee App", description: "Now switch to 'Employee App' in the switcher to open the simulated mobile phone viewport." },
  { step: 12, title: "Mobile Check-In", description: "Inside Amit's mobile view, click 'Check In'. Observe the geo-fence status: '🟢 Inside Office Radius' (Nagpur)." },
  { step: 13, title: "Mobile Field Tracking", description: "Click 'Start Tracking' on the mobile home screen or map page. The phone starts active telemetry upload." },
  { step: 14, title: "Mobile Customer Visit", description: "Go to 'Visits' tab on mobile. Click 'ABC Industries', then tap 'Start Visit' to record GPS coordinates check-in." },
  { step: 15, title: "Complete Visit & Notes", description: "Type notes: 'Demo completed successfully' and tap 'Complete Visit'. Watch the checkout timestamp capture." },
  { step: 16, title: "Mobile Expense File", description: "Go to 'Profile' or Quick Actions, click 'Add Expense'. Submit a Travel expense for ₹1,200 with a receipt." },
  { step: 17, title: "Apply Mobile Leave", description: "Go to 'Leave' tab, select 'Casual Leave' from Aug 12-14 and click 'Apply'." },
  { step: 18, title: "Switch back to Admin", description: "Now click 'Super Admin' in the presenter bar to return to the office desk dashboard." },
  { step: 19, title: "Observe Feed & Alerts", description: "Look at the Live Activity feed on the right side: Amit's check-in, visit completion notes, and expense submittals are recorded!" },
  { step: 20, title: "Verify CRM & Finance Logs", description: "Go to CRM -> Customer 360 -> ABC Industries to see the visit note. Go to Finance -> Expenses to approve Amit's travel claim!" }
];

export default function PresenterBar() {
  const { 
    userRole, login, logout, gpsSimulationActive, 
    startGPSSimulation, pauseGPSSimulation, resetGPSSimulation 
  } = useDemo();

  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [showGuide, setShowGuide] = useState(true);

  const handleRoleSwitch = (role: string, email: string) => {
    login(email);
  };

  const nextStep = () => {
    if (currentStepIdx < DEMO_STEPS.length - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
    }
  };

  const prevStep = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx(currentStepIdx - 1);
    }
  };

  const activeStep = DEMO_STEPS[currentStepIdx];

  return (
    <div className="w-full bg-slate-900 border-b border-slate-800 text-slate-100 transition-colors py-2 px-4 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Role Switcher */}
        <div className="flex items-center space-x-2 flex-wrap justify-center gap-y-1">
          <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wide">Demo Role:</span>
          {[
            { label: 'Admin', role: 'Super Admin', email: 'admin@demo.com', bg: 'bg-indigo-600 border-indigo-500 hover:bg-indigo-700' },
            { label: 'HR', role: 'HR Manager', email: 'hr@demo.com', bg: 'bg-emerald-600 border-emerald-500 hover:bg-emerald-700' },
            { label: 'Finance', role: 'Finance Manager', email: 'finance@demo.com', bg: 'bg-amber-600 border-amber-500 hover:bg-amber-700' },
            { label: 'Sales Mgr', role: 'Sales Manager', email: 'sales@demo.com', bg: 'bg-rose-600 border-rose-500 hover:bg-rose-700' },
            { label: 'Employee Mobile', role: 'Employee', email: 'employee@demo.com', bg: 'bg-sky-600 border-sky-500 hover:bg-sky-700' },
          ].map((item) => {
            const isSelected = userRole === item.role;
            return (
              <button
                key={item.role}
                onClick={() => handleRoleSwitch(item.role, item.email)}
                className={`px-3 py-1 rounded text-xs font-semibold border transition-all ${
                  isSelected 
                    ? 'bg-white text-slate-900 border-white shadow shadow-white/20' 
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {userRole && (
            <button 
              onClick={logout}
              className="px-2.5 py-1 rounded text-xs font-semibold border border-dashed border-slate-700 hover:border-slate-500 text-slate-400 hover:text-white"
            >
              Sign Out
            </button>
          )}
        </div>

        {/* Center: GPS Simulator Control */}
        <div className="flex items-center space-x-2 border-l border-r border-slate-800 px-4">
          <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wide">GPS Simulation:</span>
          {gpsSimulationActive ? (
            <button 
              onClick={pauseGPSSimulation}
              className="flex items-center space-x-1 px-2.5 py-1 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 text-xs font-semibold"
            >
              <Pause className="w-3.5 h-3.5" />
              <span>Pause</span>
            </button>
          ) : (
            <button 
              onClick={startGPSSimulation}
              className="flex items-center space-x-1 px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/30 text-xs font-semibold"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Start</span>
            </button>
          )}
          <button 
            onClick={resetGPSSimulation}
            className="p-1 rounded bg-slate-800 border border-slate-700 text-slate-400 hover:text-white"
            title="Reset simulation positions"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Guided presentation mode */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="flex items-center space-x-1 text-slate-400 hover:text-white text-xs font-semibold"
          >
            <HelpCircle className="w-4 h-4 text-indigo-400" />
            <span>Guide {showGuide ? "Hide" : "Show"}</span>
          </button>

          {showGuide && (
            <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg p-1.5 max-w-sm sm:max-w-md shadow-md animate-fade-in">
              <button 
                onClick={prevStep}
                disabled={currentStepIdx === 0}
                className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="px-2 leading-none text-left flex-1 min-w-[200px]">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase">Guided Tour ({activeStep.step}/20)</span>
                  <span className="text-[9px] text-slate-500 font-semibold">Step-by-step path</span>
                </div>
                <h4 className="text-xs font-bold text-white truncate max-w-[240px]">{activeStep.title}</h4>
                <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{activeStep.description}</p>
              </div>
              <button 
                onClick={nextStep}
                disabled={currentStepIdx === DEMO_STEPS.length - 1}
                className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
