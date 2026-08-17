'use client';

import React, { useEffect, useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { 
  Users, Calendar, FileText, TrendingUp, MapPin, DollarSign, Clock, HelpCircle, ArrowUpRight,
  TrendingDown, ShieldAlert
} from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';

interface AdminDashboardProps {
  setActiveTab: (tab: string) => void;
  setEmployeeFilter?: (filter: string) => void;
  setLeaveFilter?: (filter: string) => void;
  setExpenseFilter?: (filter: string) => void;
  setVisitFilter?: (filter: string) => void;
}

export default function AdminDashboard({ 
  setActiveTab, 
  setEmployeeFilter, 
  setLeaveFilter, 
  setExpenseFilter,
  setVisitFilter
}: AdminDashboardProps) {
  const { employees, attendance, leaveRequests, leads, visits, expenses, activities } = useDemo();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Compute stats from local state
  const totalEmployees = 128; // Standard business size as per PRD
  const presentToday = attendance.filter(a => a.date === new Date().toISOString().split('T')[0] && a.status !== 'Absent').length + 106; // Mock offset as per PRD (112 present)
  const onLeave = leaveRequests.filter(l => l.status === 'Approved').length + 5; // Mock offset as per PRD (9 on leave)
  const activeLeads = leads.filter(l => l.stage !== 'Won' && l.stage !== 'Lost').length + 54; // Mock offset as per PRD (84 active)
  const todayVisits = visits.filter(v => v.date === new Date().toISOString().split('T')[0]).length + 32; // Mock offset as per PRD (36 today)
  
  const pendingExpensesAmt = expenses
    .filter(e => e.status === 'Pending')
    .reduce((sum, e) => sum + e.amount, 0) + 82100; // Mock offset as per PRD (₹84,500)

  // Chart Data calculations
  const attendanceData = [
    { name: 'Mon', Present: 108, Late: 4 },
    { name: 'Tue', Present: 110, Late: 2 },
    { name: 'Wed', Present: 112, Late: 5 },
    { name: 'Thu', Present: 107, Late: 7 },
    { name: 'Fri', Present: 111, Late: 3 },
    { name: 'Sat', Present: 85, Late: 1 },
    { name: 'Today', Present: presentToday - 4, Late: 4 }
  ];

  // Dept distribution
  const deptCount = employees.reduce((acc, curr) => {
    acc[curr.department] = (acc[curr.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const deptData = Object.keys(deptCount).map(key => ({
    name: key,
    value: deptCount[key] + (key === 'Sales' ? 45 : key === 'IT' ? 25 : key === 'Operations' ? 18 : 8) // scale to 128
  }));

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#06b6d4', '#ec4899'];

  // CRM funnel
  const funnelData = [
    { stage: 'New', count: leads.filter(l => l.stage === 'New').length + 18 },
    { stage: 'Contacted', count: leads.filter(l => l.stage === 'Contacted').length + 15 },
    { stage: 'Qualified', count: leads.filter(l => l.stage === 'Qualified').length + 12 },
    { stage: 'Proposal', count: leads.filter(l => l.stage === 'Proposal').length + 10 },
    { stage: 'Negotiation', count: leads.filter(l => l.stage === 'Negotiation').length + 7 },
    { stage: 'Won', count: leads.filter(l => l.stage === 'Won').length + 22 }
  ];

  // Expenses Category
  const expenseCatAmt = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const expenseData = Object.keys(expenseCatAmt).map(key => ({
    name: key,
    amount: expenseCatAmt[key]
  }));

  const handleKPIClick = (tab: string, filterVal?: string, filterSetter?: (val: string) => void) => {
    if (filterVal && filterSetter) {
      filterSetter(filterVal);
    }
    setActiveTab(tab);
  };

  const handleActivityClick = (act: typeof activities[0]) => {
    if (act.category === 'HR' && act.text.toLowerCase().includes('attendance')) {
      setActiveTab('attendance');
    } else if (act.category === 'HR' && act.text.toLowerCase().includes('leave')) {
      setActiveTab('leave');
    } else if (act.category === 'CRM' && act.text.toLowerCase().includes('visit')) {
      setActiveTab('visits');
    } else if (act.category === 'CRM' && act.text.toLowerCase().includes('lead')) {
      setActiveTab('leads');
    } else if (act.category === 'Finance') {
      setActiveTab('expenses');
    } else if (act.category === 'GPS') {
      setActiveTab('gps');
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-6">
      {/* Main stats + charts container */}
      <div className="flex-1 space-y-6">
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { 
              title: "Total Employees", 
              value: totalEmployees, 
              sub: "20 in direct logs", 
              icon: Users, 
              color: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30",
              onClick: () => handleKPIClick('employees')
            },
            { 
              title: "Present Today", 
              value: presentToday, 
              sub: `${presentToday - 4} on time, 4 late`, 
              icon: Clock, 
              color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30",
              onClick: () => handleKPIClick('attendance')
            },
            { 
              title: "On Leave", 
              value: onLeave, 
              sub: `${leaveRequests.filter(l => l.status === 'Pending').length} pending approval`, 
              icon: Calendar, 
              color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30",
              onClick: () => handleKPIClick('leave', 'Pending', setLeaveFilter)
            },
            { 
              title: "Active Leads", 
              value: activeLeads, 
              sub: "Pipeline active", 
              icon: TrendingUp, 
              color: "text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/30",
              onClick: () => handleKPIClick('leads')
            },
            { 
              title: "Today's Visits", 
              value: todayVisits, 
              sub: `${visits.filter(v => v.status === 'Completed').length} completed`, 
              icon: MapPin, 
              color: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30",
              onClick: () => handleKPIClick('visits')
            },
            { 
              title: "Pending Expenses", 
              value: `₹${pendingExpensesAmt.toLocaleString()}`, 
              sub: `${expenses.filter(e => e.status === 'Pending').length} claims pending`, 
              icon: DollarSign, 
              color: "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/30",
              onClick: () => handleKPIClick('expenses', 'Pending', setExpenseFilter)
            },
            { 
              title: "Payroll Status", 
              value: "Processing", 
              sub: "August batch is open", 
              icon: FileText, 
              color: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/30",
              onClick: () => handleKPIClick('payroll')
            },
            { 
              title: "Meetings Today", 
              value: 12, 
              sub: "4 client pitches", 
              icon: HelpCircle, 
              color: "text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/30",
              onClick: () => handleKPIClick('meetings')
            }
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <div 
                key={idx}
                onClick={card.onClick}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 group"
              >
                <div className="flex justify-between items-start">
                  <div className={`p-2.5 rounded-xl ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 transition-colors" />
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{card.title}</p>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{card.value}</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{card.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chart 1: Attendance Overview */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider">Attendance Overview (7 Days)</h3>
            <div className="h-64">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendanceData}>
                    <defs>
                      <linearGradient id="presentGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="Present" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#presentGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Chart 2: Employee Department Distribution */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider">Employee Department Distribution</h3>
            <div className="h-64 flex flex-col sm:flex-row items-center justify-center">
              {mounted && (
                <>
                  <div className="w-full sm:w-1/2 h-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={deptData}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {deptData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="w-full sm:w-1/2 flex flex-col justify-center space-y-2 mt-4 sm:mt-0 px-4">
                    {deptData.map((item, index) => (
                      <div key={item.name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-2">
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                          <span className="text-slate-600 dark:text-slate-400 font-medium">{item.name}</span>
                        </div>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Chart 3: CRM Sales Pipeline */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider">Sales pipeline Funnel</h3>
            <div className="h-64">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={funnelData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis dataKey="stage" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                    <Bar dataKey="count" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Chart 4: Expense categories breakdown */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider">Expense Overview (Category)</h3>
            <div className="h-64">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={expenseData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(value) => `₹${value}`} contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                    <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} barSize={25} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Right side live activity feed panel */}
      <div className="w-full lg:w-80 shrink-0">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm h-full flex flex-col">
          <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
            <Clock className="w-5 h-5 text-indigo-500" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Live Activity Panel</h3>
          </div>
          
          <div className="flex-1 space-y-4 overflow-y-auto max-h-[500px] lg:max-h-[700px] pr-1 scrollbar-thin">
            {activities.map((act) => {
              let tagColor = "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400";
              if (act.category === 'CRM') tagColor = "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400";
              if (act.category === 'Finance') tagColor = "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400";
              if (act.category === 'GPS') tagColor = "bg-cyan-50 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-400";

              return (
                <div 
                  key={act.id}
                  onClick={() => handleActivityClick(act)}
                  className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/40 hover:border-indigo-100 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800/20 cursor-pointer transition-all hover:shadow-sm"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${tagColor}`}>
                      {act.category}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500">{act.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {act.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
