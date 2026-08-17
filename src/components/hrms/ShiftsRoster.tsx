'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Shift } from '../../types';
import { ClipboardList, Plus, UserPlus, Clock, Calendar, Check, Trash, X } from 'lucide-react';

export default function ShiftsRoster() {
  const { shifts, employees, addShift, updateShift, deleteShift, assignShift } = useDemo();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedShiftId, setSelectedShiftId] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formStart, setFormStart] = useState('09:00 AM');
  const [formEnd, setFormEnd] = useState('05:00 PM');
  const [formDays, setFormDays] = useState<string[]>(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);

  // Assign state
  const [selectedEmpId, setSelectedEmpId] = useState('');

  const toggleDay = (day: string) => {
    if (formDays.includes(day)) {
      setFormDays(formDays.filter(d => d !== day));
    } else {
      setFormDays([...formDays, day]);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) return;

    addShift({
      name: formName,
      startTime: formStart,
      endTime: formEnd,
      daysActive: formDays,
      assignedCount: 0
    });

    setFormName('');
    setFormDays(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
    setShowAddModal(false);
  };

  const handleAssignClick = (shiftId: string) => {
    setSelectedShiftId(shiftId);
    setSelectedEmpId('');
    setShowAssignModal(true);
  };

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId || !selectedShiftId) return;

    assignShift(selectedEmpId, selectedShiftId);
    setShowAssignModal(false);
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Shifts & Roster Planner</h2>
          <p className="text-slate-400 dark:text-slate-500">Create daily work shift timetables and assign employee rotas.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Create Shift</span>
        </button>
      </div>

      {/* Shifts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {shifts.map((shift) => (
          <div key={shift.id} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">{shift.name}</h3>
                <button 
                  onClick={() => deleteShift(shift.id)}
                  className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                  title="Remove Shift"
                >
                  <Trash className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="mt-3 space-y-2 text-slate-500 dark:text-slate-400">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{shift.startTime} - {shift.endTime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="truncate" title={shift.daysActive.join(', ')}>{shift.daysActive.length} active days</span>
                </div>
              </div>
            </div>

            <div className="border-t dark:border-slate-800 pt-3 flex justify-between items-center">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Assigned Staff</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{shift.assignedCount} Employees</p>
              </div>
              <button
                onClick={() => handleAssignClick(shift.id)}
                className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg flex items-center space-x-1 font-semibold"
              >
                <UserPlus className="w-4.5 h-4.5" />
                <span>Assign</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Shift Modal */}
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
              <ClipboardList className="w-5 h-5 text-indigo-500" />
              <span>Create New Shift Roster</span>
            </h3>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-3.5 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Shift Name</label>
                <input 
                  type="text" 
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  placeholder="E.g., Night Shift, Support Shift"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Start Time</label>
                  <input 
                    type="text" 
                    value={formStart}
                    onChange={e => setFormStart(e.target.value)}
                    placeholder="09:00 AM"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">End Time</label>
                  <input 
                    type="text" 
                    value={formEnd}
                    onChange={e => setFormEnd(e.target.value)}
                    placeholder="05:00 PM"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400 mb-1.5 block">Active Days</label>
                <div className="flex flex-wrap gap-1">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => {
                    const isSelected = formDays.includes(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={`px-2 py-1 rounded border text-[9px] font-bold ${
                          isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 text-slate-500'
                        }`}
                      >
                        {day.slice(0, 3)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                Create Shift
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Assign Employee Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setShowAssignModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <UserPlus className="w-5 h-5 text-indigo-500" />
              <span>Assign Staff to Shift</span>
            </h3>

            <form onSubmit={handleAssignSubmit} className="mt-4 space-y-4 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Select Employee</label>
                <select
                  value={selectedEmpId}
                  onChange={e => setSelectedEmpId(e.target.value)}
                  className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-950 text-slate-700 cursor-pointer"
                  required
                >
                  <option value="">Choose Employee...</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.department} - {emp.designation})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
              >
                Assign Employee
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
