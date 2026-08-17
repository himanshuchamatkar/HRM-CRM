'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { BarChart3, FileText, Download, Filter, Sparkles, Users } from 'lucide-react';

export default function ReportsHub() {
  const { employees } = useDemo();

  // Filters
  const [category, setCategory] = useState<'HR' | 'CRM' | 'Finance'>('HR');
  const [deptFilter, setDeptFilter] = useState('');
  const [empFilter, setEmpFilter] = useState('');

  // Toast
  const [exporting, setExporting] = useState(false);

  const triggerExport = (type: 'PDF' | 'Excel') => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      // Trigger file download mock
      const link = document.createElement("a");
      link.href = "data:text/plain;charset=utf-8," + encodeURIComponent(`OmniSync Report Export - Category: ${category}\nGenerated on ${new Date().toLocaleDateString()}`);
      link.download = `OmniSync_${category}_Report.${type === 'PDF' ? 'pdf' : 'csv'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1500);
  };

  const getReportList = () => {
    if (category === 'HR') {
      return [
        { title: "Employee Appraisals Ledger", desc: "Detailed Q3 goals appraisal scores, appraisals achievements, and feedback metrics.", items: 20 },
        { title: "Shift Allocations Ledger", desc: "Current shift rotations, morning/general count audits, and staff assignments.", items: 4 },
        { title: "Geo-Fence Attendance Check", desc: "Verifications log of check-in times and locations mapped to office radius coordinates.", items: 12 },
        { title: "Hiring Pipeline Summary", desc: "Candidates profiles, rating stars, resume indices, and recruit statuses.", items: 9 }
      ];
    } else if (category === 'CRM') {
      return [
        { title: "Sales Target Achievement Summary", desc: "Quarterly progress target charts (achieved ₹38L vs target ₹50L).", items: 7 },
        { title: "Customer visits logs", desc: "Visits schedules check-ins/outs timestamps, coordinates, and feedback reports.", items: 6 },
        { title: "Leads Funnel conversion statistics", desc: "Leads volumes mapped to New -> Contacted -> Qualified -> Proposals stages.", items: 31 },
        { title: "Field Operations Telemetry tracking", desc: "Active travel mileage, driving durations, and completed visit logs.", items: 3 }
      ];
    } else {
      return [
        { title: "Monthly Payroll processing logs", desc: "PF details, HRA allowances, net payouts, and bank transactions receipts.", items: 12 },
        { title: "Expense Reimbursement ledger", desc: "Reimbursements claims audits, receipt documents, and categories metrics.", items: 7 },
        { title: "Inventory Assets listing", desc: "Allocated ThinkPads, conditions logs, and serial numbers.", items: 7 }
      ];
    }
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bold">Centralized Reports Hub</h2>
        <p className="text-slate-400 dark:text-slate-500">Generate, review, and export business summaries, CRM sales metrics, and payroll ledgers.</p>
      </div>

      {/* Category selector */}
      <div className="flex border-b dark:border-slate-800">
        {[
          { id: 'HR', label: 'HR & Appraisals Reports' },
          { id: 'CRM', label: 'CRM & Field Operations' },
          { id: 'Finance', label: 'Finance & Expense Logs' }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id as any)}
            className={`px-6 py-3 border-b-2 text-xs font-semibold relative transition-colors -mb-px ${
              category === cat.id 
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 font-bold' 
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filter panel */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div className="relative">
          <Filter className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={deptFilter}
            onChange={e => setDeptFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 focus:outline-none cursor-pointer"
          >
            <option value="">All Departments</option>
            <option value="Sales">Sales</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="IT">IT</option>
            <option value="Operations">Operations</option>
          </select>
        </div>

        <div className="relative">
          <Users className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={empFilter}
            onChange={e => setEmpFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 focus:outline-none cursor-pointer"
          >
            <option value="">All Employees</option>
            {employees.map(e => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => triggerExport('PDF')}
            disabled={exporting}
            className="flex-1 flex items-center justify-center space-x-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-950 text-white rounded-xl font-bold border disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{exporting ? "Exporting..." : "Export PDF"}</span>
          </button>
          <button
            onClick={() => triggerExport('Excel')}
            disabled={exporting}
            className="flex-1 flex items-center justify-center space-x-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm disabled:opacity-50"
          >
            <BarChart3 className="w-4 h-4" />
            <span>{exporting ? "Exporting..." : "Export Excel"}</span>
          </button>
        </div>
      </div>

      {/* Reports Listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {getReportList().map((rep, idx) => (
          <div 
            key={idx}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start space-x-4 hover:border-slate-300 transition-colors"
          >
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 rounded-xl text-indigo-500 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 text-left">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">{rep.title}</h3>
              <p className="text-slate-400 leading-relaxed text-[11px]">{rep.desc}</p>
              <div className="pt-2 flex items-center space-x-3 text-[10px] text-slate-400 font-semibold">
                <span>Items: {rep.items} entries</span>
                <span>•</span>
                <span className="text-emerald-600 flex items-center"><Sparkles className="w-3 h-3 mr-1" /> Auto-Generated</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
