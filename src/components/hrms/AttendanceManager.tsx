'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Attendance } from '../../types';
import { Search, Filter, Calendar, MapPin, Eye, Clock, X, Check } from 'lucide-react';

export default function AttendanceManager() {
  const { attendance, employees } = useDemo();

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<Attendance | null>(null);

  // Stats calculation
  const totalLogs = attendance.length;
  const presentCount = attendance.filter(a => a.status === 'Present').length;
  const lateCount = attendance.filter(a => a.status === 'Late').length;
  const absentCount = attendance.filter(a => a.status === 'Absent').length;

  // Filtered rows
  const filteredLogs = attendance.filter(att => {
    const matchesSearch = att.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          att.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Find department of employee
    const emp = employees.find(e => e.id === att.employeeId);
    const matchesDept = deptFilter ? emp?.department === deptFilter : true;
    
    const matchesStatus = statusFilter ? att.status === statusFilter : true;
    
    return matchesSearch && matchesDept && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Attendance Log Ledger</h2>
        <p className="text-slate-400 dark:text-slate-500">Track and audit daily employee login times, geolocation tags, and office geo-fencing checks.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Logs Today", value: totalLogs, bg: "bg-indigo-50 border-indigo-100 text-indigo-700" },
          { label: "On Time (Present)", value: presentCount, bg: "bg-emerald-50 border-emerald-100 text-emerald-700" },
          { label: "Late Logins", value: lateCount, bg: "bg-amber-50 border-amber-100 text-amber-700" },
          { label: "Absent", value: absentCount, bg: "bg-rose-50 border-rose-100 text-rose-700" }
        ].map((item, idx) => (
          <div key={idx} className={`p-4 rounded-xl border ${item.bg}`}>
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">{item.label}</p>
            <p className="text-2xl font-bold mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search employee or ID..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={deptFilter}
            onChange={e => setDeptFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 focus:outline-none cursor-pointer appearance-none"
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
          <Clock className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 focus:outline-none cursor-pointer appearance-none"
          >
            <option value="">All Statuses</option>
            <option value="Present">Present</option>
            <option value="Late">Late</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4.5 px-6">Employee</th>
                <th className="py-4.5 px-4">Date</th>
                <th className="py-4.5 px-4">Check-In</th>
                <th className="py-4.5 px-4">Check-Out</th>
                <th className="py-4.5 px-4">Work Location</th>
                <th className="py-4.5 px-4">Working Hours</th>
                <th className="py-4.5 px-4">Status</th>
                <th className="py-4.5 px-6 text-right">View Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-300">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No attendance logs found for current filters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((att) => (
                  <tr key={att.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    <td className="py-4 px-6 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-indigo-600">
                        {att.employeeName[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{att.employeeName}</p>
                        <p className="text-[10px] text-slate-400">{att.employeeId}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium">{att.date}</td>
                    <td className="py-4 px-4 font-semibold text-emerald-600">{att.checkIn || '-'}</td>
                    <td className="py-4 px-4 text-amber-600">{att.checkOut || 'Active Session'}</td>
                    <td className="py-4 px-4 flex items-center space-x-1.5 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{att.location}</span>
                    </td>
                    <td className="py-4 px-4 font-medium">{att.workingHours || '-'}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        att.status === 'Present' 
                          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' 
                          : att.status === 'Late'
                          ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400'
                          : 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'
                      }`}>
                        {att.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button 
                        onClick={() => setSelectedRecord(att)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Eye className="w-4.5 h-4.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendance Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setSelectedRecord(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <span>Attendance Audit Detail</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Employee:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedRecord.employeeName} ({selectedRecord.employeeId})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Log Date:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedRecord.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Check In:</span>
                <span className="font-bold text-emerald-600">{selectedRecord.checkIn || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Check Out:</span>
                <span className="font-bold text-amber-600">{selectedRecord.checkOut || 'Active Session'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Working Hours:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedRecord.workingHours || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Login Location:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{selectedRecord.location}</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Geo-fence Validation:</span>
                <span className="font-bold text-emerald-600 flex items-center space-x-1">
                  <Check className="w-4 h-4 bg-emerald-100 rounded-full p-0.5" />
                  <span>Verified Inside Range</span>
                </span>
              </div>
            </div>

            {/* Mock Mini Map Visual */}
            <div className="mt-4 h-32 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden border border-slate-200 dark:border-slate-700">
              {/* grid lines pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:14px_24px] opacity-20" />
              <div className="w-16 h-16 bg-indigo-500/20 rounded-full border border-indigo-400/50 flex items-center justify-center animate-pulse">
                <div className="w-2 h-2 bg-indigo-600 rounded-full" />
              </div>
              <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-900/80 text-white rounded text-[9px] font-bold">
                {selectedRecord.location === 'Wardha Office' ? '20.7453, 78.6022' : '21.1458, 79.0882'}
              </span>
            </div>
            
            <button
              onClick={() => setSelectedRecord(null)}
              className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
            >
              Close Ledger Entry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
