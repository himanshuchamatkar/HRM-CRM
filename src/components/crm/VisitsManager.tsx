'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Visit } from '../../types';
import { MapPin, Plus, Search, Filter, Calendar, Clock, CheckCircle2, User, Eye, X } from 'lucide-react';

interface VisitsManagerProps {
  initialFilter?: string;
}

export default function VisitsManager({ initialFilter = '' }: VisitsManagerProps) {
  const { visits, employees, customers, addActivity } = useDemo();

  // Local state for adding visit
  const [visitList, setVisitList] = useState<Visit[]>(visits);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState(initialFilter || '');
  const [searchTerm, setSearchTerm] = useState('');

  // Form fields
  const [formCustId, setFormCustId] = useState('');
  const [formEmpId, setFormEmpId] = useState('');
  const [formTime, setFormTime] = useState('11:00 AM');
  const [formDate, setFormDate] = useState(() => new Date().toISOString().split('T')[0]);

  const handleOpenAddModal = () => {
    setFormCustId(customers[0]?.id || '');
    setFormEmpId(employees.filter(e => e.department === 'Sales')[0]?.id || 'EMP001');
    setFormTime('11:00 AM');
    setFormDate(new Date().toISOString().split('T')[0]);
    setShowAddModal(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCustId || !formEmpId) return;

    const cust = customers.find(c => c.id === formCustId);
    const emp = employees.find(e => e.id === formEmpId);

    const newVisit: Visit = {
      id: `VIS${Math.floor(Math.random() * 100000)}`,
      customerId: formCustId,
      customerName: `${cust?.name} (${cust?.company})`,
      employeeId: formEmpId,
      employeeName: emp?.name || 'Unknown',
      date: formDate,
      time: formTime,
      location: cust?.address.split(', Nagpur')[0] || 'MIDC Nagpur',
      status: 'Pending'
    };

    setVisitList([newVisit, ...visitList]);
    addActivity(`New visit scheduled for ${newVisit.employeeName} at ${newVisit.customerName}`, 'CRM', formEmpId);
    setShowAddModal(false);
  };

  const filteredVisits = visitList.filter(v => {
    const matchesStatus = statusFilter ? v.status === statusFilter : true;
    const matchesSearch = v.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.employeeName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bold">Client Visit Planner</h2>
          <p className="text-slate-400 dark:text-slate-500">Coordinate and verify outdoor customer visits completed by field agents.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Visit</span>
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search customer, location or sales rep..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 focus:outline-none"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 focus:outline-none cursor-pointer appearance-none"
          >
            <option value="">All Visit Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
            <option value="Missed">Missed</option>
          </select>
        </div>
      </div>

      {/* Grid of visits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVisits.length === 0 ? (
          <div className="col-span-full p-8 text-center text-slate-400">
            No visits scheduled matching selection.
          </div>
        ) : (
          filteredVisits.map((v) => {
            let statusStyle = "bg-slate-50 border-slate-100 text-slate-500";
            if (v.status === 'Completed') statusStyle = "bg-emerald-50 border-emerald-100 text-emerald-600";
            if (v.status === 'Ongoing') statusStyle = "bg-amber-50 border-amber-100 text-amber-600";

            return (
              <div 
                key={v.id} 
                onClick={() => setSelectedVisit(v)}
                className="p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 shadow-sm cursor-pointer hover:shadow transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${statusStyle}`}>{v.status}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">{v.time}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 mt-2.5 text-xs truncate" title={v.customerName}>{v.customerName}</h3>
                  <div className="mt-3 space-y-1.5 text-slate-500">
                    <p className="flex items-center space-x-1.5"><User className="w-3.5 h-3.5" /> <span>Rep: {v.employeeName}</span></p>
                    <p className="flex items-center space-x-1.5"><MapPin className="w-3.5 h-3.5" /> <span className="truncate" title={v.location}>{v.location}</span></p>
                  </div>
                </div>

                <div className="border-t dark:border-slate-800 pt-3 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Visit Ref: {v.id}</span>
                  <span className="text-indigo-600 font-semibold hover:underline">View details &gt;</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Visit detail modal */}
      {selectedVisit && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setSelectedVisit(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-indigo-500" />
              <span>Field Visit Details</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Customer:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200 truncate max-w-[200px]">{selectedVisit.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Sales Representative:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedVisit.employeeName} ({selectedVisit.employeeId})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Planned Time/Date:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedVisit.date} at {selectedVisit.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Visit Status:</span>
                <span className="font-bold text-indigo-600 uppercase">{selectedVisit.status}</span>
              </div>
              {selectedVisit.checkInTime && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Checked In:</span>
                  <span>{selectedVisit.checkInTime}</span>
                </div>
              )}
              {selectedVisit.checkOutTime && (
                <div className="flex justify-between text-indigo-600 font-semibold">
                  <span>Checked Out:</span>
                  <span>{selectedVisit.checkOutTime}</span>
                </div>
              )}
              
              {selectedVisit.notes && (
                <div className="flex flex-col space-y-1 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg text-slate-600">
                  <span className="font-semibold text-slate-400">Agent Report Notes:</span>
                  <p className="italic">"{selectedVisit.notes}"</p>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedVisit(null)}
              className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
            >
              Close Visit Info
            </button>
          </div>
        </div>
      )}

      {/* Add Visit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <span>Schedule Client Visit</span>
            </h3>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-3.5 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Choose Customer Account</label>
                <select
                  value={formCustId}
                  onChange={e => setFormCustId(e.target.value)}
                  className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-950 cursor-pointer"
                  required
                >
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.company} ({c.name})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Assign Sales Agent</label>
                <select
                  value={formEmpId}
                  onChange={e => setFormEmpId(e.target.value)}
                  className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-950 cursor-pointer"
                  required
                >
                  {employees.filter(e => e.department === 'Sales').map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Visit Time</label>
                  <input 
                    type="text" 
                    value={formTime}
                    onChange={e => setFormTime(e.target.value)}
                    placeholder="E.g. 11:30 AM"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Visit Date</label>
                  <input 
                    type="date" 
                    value={formDate}
                    onChange={e => setFormDate(e.target.value)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950 text-slate-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                Schedule Visit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
