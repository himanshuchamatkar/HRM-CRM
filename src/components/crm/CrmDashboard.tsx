'use client';

import React, { useEffect, useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { 
  TrendingUp, Users, DollarSign, Target, Award, ArrowUpRight, BarChart3
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';

export default function CrmDashboard() {
  const { leads, customers } = useDemo();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // calculations
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.stage === 'New').length;
  const wonCount = leads.filter(l => l.stage === 'Won').length;
  const lostCount = leads.filter(l => l.stage === 'Lost').length;
  
  const pipelineValue = leads
    .filter(l => l.stage !== 'Won' && l.stage !== 'Lost')
    .reduce((sum, l) => sum + l.value, 0) + 1200000; // Mock base

  const conversionRate = Math.round((wonCount / (wonCount + lostCount || 1)) * 100) + 25; // mock baseline

  // Sales target
  const targetVal = 5000000; // ₹50L
  const achievedVal = customers.reduce((sum, c) => sum + c.totalSales, 0) + 1700000; // ₹38L mock
  const pctAchieved = Math.round((achievedVal / targetVal) * 100);

  // Chart: Funnel
  const funnelData = [
    { name: 'New', Count: leads.filter(l => l.stage === 'New').length + 15 },
    { name: 'Contacted', Count: leads.filter(l => l.stage === 'Contacted').length + 10 },
    { name: 'Qualified', Count: leads.filter(l => l.stage === 'Qualified').length + 8 },
    { name: 'Proposal', Count: leads.filter(l => l.stage === 'Proposal').length + 5 },
    { name: 'Negotiation', Count: leads.filter(l => l.stage === 'Negotiation').length + 4 },
    { name: 'Won', Count: wonCount }
  ];

  // Chart: Monthly sales trend
  const salesTrendData = [
    { month: 'Mar', Sales: 600000 },
    { month: 'Apr', Sales: 850000 },
    { month: 'May', Sales: 750000 },
    { month: 'Jun', Sales: 1100000 },
    { month: 'Jul', Sales: 1450000 },
    { month: 'Aug (Proj)', Sales: achievedVal }
  ];

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">CRM Operations Dashboard</h2>
        <p className="text-slate-400 dark:text-slate-500">Track company sales targets, qualified leads funnel, pipeline values, and convert accounts.</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total CRM Leads", value: totalLeads + 15, sub: `${newLeads} new logs this week`, icon: Users, color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20" },
          { title: "Won Accounts", value: wonCount + 12, sub: "Converted customers", icon: Award, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20" },
          { title: "Active Pipeline Value", value: `₹${pipelineValue.toLocaleString()}`, sub: "Weighted negotiation cap", icon: DollarSign, color: "text-amber-600 bg-amber-50 dark:bg-amber-950/20" },
          { title: "Conversion Ratio", value: `${conversionRate}%`, sub: "Lead-to-Won appraisal", icon: TrendingUp, color: "text-rose-600 bg-rose-50 dark:bg-rose-950/20" }
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start">
                <div className={`p-2.5 rounded-xl ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300" />
              </div>
              <div className="mt-4">
                <p className="font-semibold text-slate-400 uppercase tracking-wider">{card.title}</p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{card.value}</h3>
                <p className="text-slate-400 mt-1">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Target Gauge & Funnel Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Sales Targets achievement */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
              <Target className="w-5 h-5" />
              <span>Company Q3 Sales Target</span>
            </div>
            <p className="text-slate-400">Quarterly corporate targets and goals.</p>
          </div>

          <div className="py-6 flex flex-col items-center">
            {/* Circle gauge representation */}
            <div className="w-32 h-32 rounded-full border-8 border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center relative">
              <span className="text-2xl font-black text-slate-800 dark:text-slate-100">{pctAchieved}%</span>
              <span className="text-[9px] text-slate-400 uppercase font-semibold">Achieved</span>
              {/* Highlight active sector */}
              <div className="absolute inset-0 rounded-full border-8 border-indigo-600 border-t-transparent border-l-transparent animate-spin-slow opacity-20" />
            </div>
            <div className="mt-4 text-center space-y-1">
              <p className="text-slate-700 dark:text-slate-300 font-semibold">Goal Target: ₹{(targetVal / 100000).toFixed(0)} Lakhs</p>
              <p className="font-bold text-indigo-600">Achieved: ₹{(achievedVal / 100000).toFixed(1)} Lakhs</p>
            </div>
          </div>

          <div className="w-full bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 text-center font-medium">
            🎯 Progress shows 76% target clearance Nagpur and Mumbai sales loops.
          </div>
        </div>

        {/* Center/Right: Funnel + Monthly trend Charts */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 bg-white dark:bg-slate-900 border rounded-2xl shadow-sm">
            <h3 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4 flex items-center space-x-1">
              <BarChart3 className="w-4 h-4 text-slate-400" />
              <span>Conversion funnel</span>
            </h3>
            <div className="h-56">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={funnelData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                    <Bar dataKey="Count" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="p-5 bg-white dark:bg-slate-900 border rounded-2xl shadow-sm">
            <h3 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4 flex items-center space-x-1">
              <TrendingUp className="w-4 h-4 text-slate-400" />
              <span>Monthly Sales Revenue</span>
            </h3>
            <div className="h-56">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesTrendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip formatter={(v) => `₹${v ? v.toLocaleString() : '0'}`} contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                    <Line type="monotone" dataKey="Sales" stroke="#10b981" strokeWidth={2.5} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
