'use client';

import React, { useState, useEffect } from 'react';
import { useDemo } from '../../context/DemoContext';
import { 
  User, CheckCircle2, Navigation, MapPin, Calendar, Clock, DollarSign,
  AlertTriangle, Upload, FileText, Check, ChevronRight, X, ArrowRight, ShieldCheck, CheckSquare
} from 'lucide-react';

interface MobileAppProps {
  activeMobileTab: string;
  setActiveMobileTab: (tab: string) => void;
}

export default function MobileApp({ activeMobileTab, setActiveMobileTab }: MobileAppProps) {
  const { 
    currentUser, attendance, checkInEmployee, checkOutEmployee,
    visits, startVisit, completeVisit, tasks, updateTaskStatus,
    expenses, addExpense, leaveRequests, addLeaveRequest,
    announcements, gpsInfo, startGPSSimulation, pauseGPSSimulation, resetGPSSimulation
  } = useDemo();

  // Selected visit sub-view: null | Visit
  const [selectedVisit, setSelectedVisit] = useState<any | null>(null);
  const [visitNotes, setVisitNotes] = useState('');
  const [visitPhoto, setVisitPhoto] = useState<string | null>(null);

  // Forms overlay state
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showLeaveForm, setShowLeaveForm] = useState(false);

  // Expense form fields
  const [expCategory, setExpCategory] = useState<'Travel' | 'Food' | 'Client Entertainment' | 'Others'>('Travel');
  const [expAmount, setExpAmount] = useState('1200');
  const [expDesc, setExpDesc] = useState('');
  const [expReceipt, setExpReceipt] = useState<string | null>(null);

  // Leave form fields
  const [leaveType, setLeaveType] = useState<'Casual Leave' | 'Sick Leave' | 'Earned Leave'>('Casual Leave');
  const [leaveFrom, setLeaveFrom] = useState('');
  const [leaveTo, setLeaveTo] = useState('');
  const [leaveReason, setLeaveReason] = useState('');

  // Local mobile timer for active check-in
  const [workingTime, setWorkingTime] = useState("04h 32m");

  // Local Toast notification
  const [mobileToast, setMobileToast] = useState<string | null>(null);

  const showMobileToast = (msg: string) => {
    setMobileToast(msg);
    setTimeout(() => setMobileToast(null), 2500);
  };

  // Find Amit's check-in log for today
  const todayStr = new Date().toISOString().split('T')[0];
  const amitsCheckIn = attendance.find(a => a.employeeId === 'EMP001' && a.date === todayStr);

  const amitsGps = gpsInfo['EMP001'];

  // Handle mobile check-in action
  const handleCheckIn = () => {
    // Check in at Nagpur office
    checkInEmployee('EMP001', 'Nagpur Office');
    showMobileToast("Check In Successful!");
  };

  const handleCheckOut = () => {
    checkOutEmployee('EMP001');
    showMobileToast("Checked Out Successful!");
  };

  // Expense Submit
  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expAmount || !expDesc) return;

    addExpense({
      employeeId: 'EMP001',
      category: expCategory,
      amount: Number(expAmount),
      date: new Date().toISOString().split('T')[0],
      description: expDesc,
      receipt: expReceipt || "receipt_attachment_emp.pdf"
    });

    setExpDesc('');
    setShowExpenseForm(false);
    showMobileToast("Expense Claim Filed!");
  };

  // Leave Submit
  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveFrom || !leaveTo || !leaveReason) return;

    addLeaveRequest({
      employeeId: 'EMP001',
      leaveType,
      fromDate: leaveFrom,
      toDate: leaveTo,
      reason: leaveReason
    });

    setLeaveReason('');
    setShowLeaveForm(false);
    showMobileToast("Leave Request Filed!");
  };

  // Capture mock visit details
  const handleStartVisit = (vId: string) => {
    startVisit(vId);
    const item = visits.find(v => v.id === vId);
    setSelectedVisit(item);
    showMobileToast("GPS Coordinates Captured. Visit started.");
  };

  const handleCompleteVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVisit) return;

    completeVisit(selectedVisit.id, visitNotes || "Client visit completed. Requirements updated.");
    setSelectedVisit(null);
    setVisitNotes('');
    setVisitPhoto(null);
    showMobileToast("Visit report submitted!");
  };

  return (
    <div className="flex-1 flex flex-col p-4 space-y-4 text-xs select-none text-left">
      
      {/* Toast popup on phone screen */}
      {mobileToast && (
        <div className="absolute top-16 left-4 right-4 z-50 flex items-center space-x-2 p-3 bg-slate-900 text-white rounded-xl shadow-lg border border-slate-700 animate-slide-down">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="font-semibold text-[11px]">{mobileToast}</span>
        </div>
      )}

      {/* RENDER PAGES BASED ON TAB */}

      {/* Tab: HOME */}
      {activeMobileTab === 'home' && (
        <div className="space-y-4">
          {/* Welcome Banner */}
          <div className="flex justify-between items-center bg-indigo-600 text-white p-4 rounded-3xl shadow-sm">
            <div>
              <p className="opacity-80">Welcome Back,</p>
              <h2 className="text-base font-bold mt-0.5">Amit Sharma 👋</h2>
              <p className="text-[10px] opacity-70 mt-1">Senior Sales Executive</p>
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-white/50 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" alt="Amit" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Announcements alert board */}
          {announcements.length > 0 && (
            <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl flex items-start space-x-2.5">
              <NoticeAlertIcon className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-rose-800 text-[11px]">{announcements[0].title}</h4>
                <p className="text-[10px] text-rose-600 mt-0.5 line-clamp-1">{announcements[0].content}</p>
              </div>
            </div>
          )}

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div 
              onClick={() => setActiveMobileTab('attendance')}
              className="p-3.5 bg-white border border-slate-100 rounded-2xl shadow-xs cursor-pointer hover:border-slate-200"
            >
              <span className="text-[9px] font-bold text-slate-400 uppercase">Today's Session</span>
              <p className="text-base font-black text-slate-800 mt-1">{amitsCheckIn ? "Checked In" : "Checked Out"}</p>
              <p className="text-[9px] text-slate-500 mt-0.5">{amitsCheckIn ? amitsCheckIn.checkIn : "09:00 AM"}</p>
            </div>
            
            <div 
              onClick={() => setActiveMobileTab('visits')}
              className="p-3.5 bg-white border border-slate-100 rounded-2xl shadow-xs cursor-pointer hover:border-slate-200"
            >
              <span className="text-[9px] font-bold text-slate-400 uppercase">Field Visits</span>
              <p className="text-base font-black text-indigo-600 mt-1">
                {visits.filter(v => v.employeeId === 'EMP001' && v.status === 'Completed').length} / {visits.filter(v => v.employeeId === 'EMP001').length}
              </p>
              <p className="text-[9px] text-slate-500 mt-0.5">Visits scheduled</p>
            </div>
          </div>

          {/* Geo-fence Circle Status */}
          <div className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-[11px]">Branch Geofence Status</h4>
                <p className="text-[9.5px] text-slate-400 mt-0.5">Nagpur Office coordinates</p>
              </div>
            </div>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full font-bold text-[9px] uppercase tracking-wide">
              🟢 Inside Radius
            </span>
          </div>

          {/* GPS Simulation Dashboard */}
          <div className="p-4 bg-slate-900 text-white rounded-3xl space-y-3">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="font-bold uppercase tracking-wider text-[10px] text-slate-400">GPS Tracker active</span>
              <span className={`px-2 py-0.2 rounded-full text-[8.5px] font-bold ${
                amitsGps?.isActive ? 'bg-indigo-600 text-white animate-pulse' : 'bg-slate-800 text-slate-400'
              }`}>{amitsGps?.isActive ? "ACTIVE SIMULATION" : "PAUSED"}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-slate-300">
              <div>
                <p className="text-[9px] text-slate-500 font-bold uppercase">Distance</p>
                <p className="text-sm font-bold text-white mt-0.5">{amitsGps?.todayDistance} km</p>
              </div>
              <div>
                <p className="text-[9px] text-slate-500 font-bold uppercase">Duration</p>
                <p className="text-sm font-bold text-white mt-0.5">{amitsGps?.todayDuration}</p>
              </div>
              <div>
                <p className="text-[9px] text-slate-500 font-bold uppercase">GPS Activity</p>
                <p className="text-sm font-bold text-indigo-400 mt-0.5 truncate">{amitsGps?.currentActivity}</p>
              </div>
            </div>

            <div className="flex gap-2 border-t border-slate-800 pt-2 text-[10px]">
              {amitsGps?.isActive ? (
                <button
                  onClick={pauseGPSSimulation}
                  className="flex-1 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold"
                >
                  Pause Tracking
                </button>
              ) : (
                <button
                  onClick={startGPSSimulation}
                  className="flex-1 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
                >
                  Start Tracking
                </button>
              )}
              <button
                onClick={resetGPSSimulation}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Quick Action Drawer Link Buttons */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-400 uppercase tracking-wide">Quick Operations</h3>
            <div className="grid grid-cols-2 gap-2 text-left">
              {[
                { label: "Check In / Out", desc: "Clock Attendance", icon: Clock, onClick: () => setActiveMobileTab('attendance') },
                { label: "Today's Visits", desc: "Perform customer check-in", icon: MapPin, onClick: () => setActiveMobileTab('visits') },
                { label: "Add Expense", desc: "File travel claim", icon: DollarSign, onClick: () => setShowExpenseForm(true) },
                { label: "Apply Leave", desc: "File CL/Sick leaves", icon: Calendar, onClick: () => setShowLeaveForm(true) }
              ].map((btn, idx) => {
                const Icon = btn.icon;
                return (
                  <button
                    key={idx}
                    onClick={btn.onClick}
                    className="p-3 bg-white border border-slate-100 rounded-2xl shadow-xs hover:border-slate-200 text-left flex items-start space-x-2"
                  >
                    <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 leading-tight">{btn.label}</p>
                      <p className="text-[9px] text-slate-400 mt-0.5">{btn.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* Tab: ATTENDANCE */}
      {activeMobileTab === 'attendance' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            <span>Attendance Ledger</span>
          </h3>

          <div className="bg-white border p-5 rounded-3xl shadow-xs text-center space-y-4">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Clock Status</p>
              <h2 className={`text-2xl font-black mt-1 ${amitsCheckIn ? 'text-emerald-600' : 'text-slate-500'}`}>
                {amitsCheckIn ? "Checked In" : "Checked Out"}
              </h2>
              {amitsCheckIn && <p className="text-[10px] text-slate-400 mt-0.5">Checked in today at {amitsCheckIn.checkIn}</p>}
            </div>

            {amitsCheckIn && (
              <div className="p-3 bg-indigo-50/50 rounded-2xl inline-block text-[11px] text-slate-600 font-semibold space-y-1">
                <p>🕒 Working Session Active</p>
                <p className="text-xs font-bold text-indigo-700">Duration: {workingTime}</p>
              </div>
            )}

            {/* Geo-fence Indicator details */}
            <div className="p-3 border bg-slate-50 rounded-2xl text-[10px] space-y-1.5 text-left text-slate-500">
              <div className="flex justify-between items-center">
                <span>Verification Coordinate Range:</span>
                <span className="font-bold text-emerald-600">🟢 Inside Radius</span>
              </div>
              <p className="leading-relaxed opacity-85">
                Current coordinates verified: <strong>Nagpur IT Park branch geofence boundary (Radius 150m)</strong>.
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              {amitsCheckIn ? (
                <button
                  onClick={handleCheckOut}
                  className="w-full py-3 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl shadow"
                >
                  Check Out (End shift)
                </button>
              ) : (
                <button
                  onClick={handleCheckIn}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100"
                >
                  Check In (Start shift)
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab: VISITS */}
      {activeMobileTab === 'visits' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-indigo-600" />
            <span>Today's Customer Visits</span>
          </h3>

          {!selectedVisit ? (
            <div className="space-y-2.5">
              {visits.filter(v => v.employeeId === 'EMP001').map(v => (
                <div 
                  key={v.id} 
                  className="p-4 border bg-white rounded-2xl flex justify-between items-center text-left hover:border-slate-200 transition-colors"
                >
                  <div className="space-y-1.5 flex-1 min-w-0 mr-4">
                    <p className="font-bold text-slate-800 truncate">{v.customerName}</p>
                    <p className="text-[10px] text-slate-400 flex items-center"><Clock className="w-3.5 h-3.5 mr-1" /> {v.time} • planned</p>
                    <p className="text-[10px] text-slate-400 flex items-center truncate"><MapPin className="w-3.5 h-3.5 mr-1" /> {v.location}</p>
                  </div>
                  {v.status === 'Completed' ? (
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold text-[9px]">Completed</span>
                  ) : v.status === 'Ongoing' ? (
                    <button 
                      onClick={() => setSelectedVisit(v)}
                      className="px-3 py-1.5 rounded bg-amber-500 text-white font-bold text-[10px]"
                    >
                      Fill Report
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartVisit(v.id)}
                      className="px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] shrink-0"
                    >
                      Start Visit
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* Visit report entry form */
            <div className="p-4 bg-white border rounded-3xl shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <div>
                  <h4 className="font-bold text-slate-800">{selectedVisit.customerName}</h4>
                  <p className="text-[10px] text-slate-400">Captured Check-In time: {selectedVisit.checkInTime}</p>
                </div>
                <button 
                  onClick={() => setSelectedVisit(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <form onSubmit={handleCompleteVisitSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Visit Summary Notes *</label>
                  <textarea 
                    value={visitNotes}
                    onChange={e => setVisitNotes(e.target.value)}
                    placeholder="Enter discussion details or next follow up plans..."
                    rows={4}
                    className="w-full p-2 border rounded-xl bg-slate-50 text-[11px] focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Attach Client Site Photo (Mock)</label>
                  <input 
                    type="file" 
                    onChange={() => setVisitPhoto("visit_nagpur_ABC.png")}
                    className="w-full text-[10px] file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[9px] file:font-bold file:bg-indigo-50 file:text-indigo-600"
                  />
                  {visitPhoto && <p className="text-[9px] text-emerald-600 font-bold mt-1">✓ Photo attached: {visitPhoto}</p>}
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedVisit(null)}
                    className="flex-1 py-2 border rounded-xl hover:bg-slate-50 font-bold text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-center"
                  >
                    Complete Visit
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Tab: TASKS */}
      {activeMobileTab === 'tasks' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <CheckSquare className="w-5 h-5 text-indigo-600" />
            <span>Assigned Tasks</span>
          </h3>

          <div className="space-y-2.5">
            {tasks.filter(t => t.assignedEmployeeId === 'EMP001').map(t => (
              <div 
                key={t.id}
                className="p-4 border bg-white rounded-2xl flex items-start space-x-3 text-left hover:border-slate-200 transition-colors"
              >
                {t.status === 'Completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                ) : (
                  <button 
                    onClick={() => {
                      updateTaskStatus(t.id, 'Completed');
                      showMobileToast("Task marked completed!");
                    }}
                    className="w-5 h-5 border-2 border-slate-300 hover:border-indigo-500 rounded-full mt-0.5 shrink-0"
                    title="Mark Complete"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h4 className={`font-bold ${t.status === 'Completed' ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                    {t.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed mt-1">{t.description}</p>
                  <div className="flex items-center space-x-2 mt-2 text-[9px] text-slate-400 font-semibold">
                    <span>Due: {t.dueDate}</span>
                    <span>•</span>
                    <span className="text-rose-600">{t.priority} Priority</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: PROFILE & VAULT */}
      {activeMobileTab === 'profile' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <User className="w-5 h-5 text-indigo-600" />
            <span>Profile & Documents</span>
          </h3>

          {/* Mini profile details */}
          <div className="p-4 bg-white border rounded-3xl flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" alt="Amit" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Amit Sharma</h4>
              <p className="text-[9.5px] text-slate-400">EMP001 • Nagpur Office • Sales Dept</p>
            </div>
          </div>

          {/* Leave Balances list */}
          <div className="p-4 bg-white border rounded-3xl space-y-2">
            <h4 className="font-bold text-slate-800 text-[11px] mb-1.5 uppercase tracking-wide">Available Leaves</h4>
            <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="p-2 bg-indigo-50/50 rounded-xl">
                <span className="text-slate-400 block">Casual</span>
                <span className="text-sm font-bold text-indigo-600">8 days</span>
              </div>
              <div className="p-2 bg-emerald-50/50 rounded-xl">
                <span className="text-slate-400 block">Sick</span>
                <span className="text-sm font-bold text-emerald-600">6 days</span>
              </div>
              <div className="p-2 bg-amber-50/50 rounded-xl">
                <span className="text-slate-400 block">Earned</span>
                <span className="text-sm font-bold text-amber-600">12 days</span>
              </div>
            </div>
          </div>

          {/* Payslips List links */}
          <div className="p-4 bg-white border rounded-3xl space-y-2">
            <h4 className="font-bold text-slate-800 text-[11px] mb-1.5 uppercase tracking-wide">Salary Slips Vault</h4>
            <div className="space-y-1.5">
              {[
                { month: "July 2026", net: "₹44,000", ref: "SLP-JUL26-001" },
                { month: "June 2026", net: "₹45,000", ref: "SLP-JUN26-001" }
              ].map((s, idx) => (
                <div 
                  key={idx}
                  onClick={() => alert(`Mock downloading: ${s.ref}`)}
                  className="flex items-center justify-between p-2.5 border rounded-xl hover:bg-slate-50 cursor-pointer text-[10px]"
                >
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4.5 h-4.5 text-slate-400" />
                    <span className="font-semibold text-slate-700">{s.month} Payslip</span>
                  </div>
                  <span className="font-bold text-slate-600">{s.net}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* OVERLAY SHEET: ADD EXPENSE FORM */}
      {showExpenseForm && (
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-5 space-y-4 animate-slide-up">
            <div className="flex justify-between items-center border-b pb-2">
              <h4 className="font-bold text-slate-800 text-xs">File Travel Expense Claim</h4>
              <button onClick={() => setShowExpenseForm(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleExpenseSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Category</label>
                <select 
                  value={expCategory}
                  onChange={e => setExpCategory(e.target.value as any)}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="Travel">Travel (Fuel/Cab)</option>
                  <option value="Food">Meals</option>
                  <option value="Client Entertainment">Client Dinner</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Amount (INR ₹)</label>
                <input 
                  type="number" 
                  value={expAmount}
                  onChange={e => setExpAmount(e.target.value)}
                  className="w-full p-2 border rounded-lg font-bold text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Description / Justification</label>
                <input 
                  type="text" 
                  value={expDesc}
                  onChange={e => setExpDesc(e.target.value)}
                  placeholder="E.g. Fuel Nagpur Hingna travel client pitch"
                  className="w-full p-2 border rounded-lg text-slate-800"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Photo of Receipt</label>
                <input 
                  type="file"
                  onChange={() => setExpReceipt("receipt_attached_travel.jpg")}
                  className="w-full file:mr-2 file:py-1 file:px-2 file:border-0 file:bg-indigo-50 file:text-indigo-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl mt-3 shadow"
              >
                Submit Expense Claim
              </button>
            </form>
          </div>
        </div>
      )}

      {/* OVERLAY SHEET: APPLY LEAVE FORM */}
      {showLeaveForm && (
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-5 space-y-4 animate-slide-up">
            <div className="flex justify-between items-center border-b pb-2">
              <h4 className="font-bold text-slate-800 text-xs">Apply for Leave</h4>
              <button onClick={() => setShowLeaveForm(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLeaveSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Leave Type</label>
                <select 
                  value={leaveType}
                  onChange={e => setLeaveType(e.target.value as any)}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Earned Leave">Earned Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">From Date</label>
                  <input 
                    type="date" 
                    value={leaveFrom}
                    onChange={e => setLeaveFrom(e.target.value)}
                    className="w-full p-2 border rounded-lg text-slate-600"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">To Date</label>
                  <input 
                    type="date" 
                    value={leaveTo}
                    onChange={e => setLeaveTo(e.target.value)}
                    className="w-full p-2 border rounded-lg text-slate-600"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Reason / Details</label>
                <input 
                  type="text" 
                  value={leaveReason}
                  onChange={e => setLeaveReason(e.target.value)}
                  placeholder="E.g. Sister wedding Nagpur"
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl mt-3 shadow"
              >
                Apply Leave
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// Internal small helper components for clean notices alert
function NoticeAlertIcon({ className }: { className?: string }) {
  return (
    <div className={`p-1.5 bg-rose-100 rounded-lg ${className}`}>
      <AlertTriangle className="w-4 h-4 text-rose-500" />
    </div>
  );
}
