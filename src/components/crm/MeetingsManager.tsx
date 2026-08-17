'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Meeting } from '../../types';
import { Video, Calendar, Plus, Clock, MapPin, Eye, Check, X } from 'lucide-react';

export default function MeetingsManager() {
  const { meetings, addMeeting, updateMeetingStatus, customers } = useDemo();

  // Local state for scheduling meeting
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);

  // Form fields
  const [formTitle, setFormTitle] = useState('');
  const [formCustId, setFormCustId] = useState('');
  const [formTime, setFormTime] = useState('11:00 AM');
  const [formDate, setFormDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [formLoc, setFormLoc] = useState('Conference Room');

  const handleOpenAddModal = () => {
    setFormTitle('');
    setFormCustId(customers[0]?.id || '');
    setFormTime('11:00 AM');
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormLoc('Conference Room');
    setShowAddModal(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formCustId) return;

    const cust = customers.find(c => c.id === formCustId);

    addMeeting({
      title: formTitle,
      customerId: formCustId,
      customerName: cust?.company || 'Unknown',
      date: formDate,
      time: formTime,
      location: formLoc,
      attendees: ["Client Representative", "Sales Team"]
    });

    setShowAddModal(false);
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bold">Meetings Calendar Board</h2>
          <p className="text-slate-400 dark:text-slate-500">Plan client briefings, schedule proposals presentations, and document video conference calls.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Meeting</span>
        </button>
      </div>

      {/* Grid of meetings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {meetings.length === 0 ? (
          <div className="col-span-full p-8 text-center text-slate-400">
            No meetings scheduled.
          </div>
        ) : (
          meetings.map((m) => {
            let statusStyle = "bg-slate-50 border-slate-100 text-slate-500";
            if (m.status === 'Completed') statusStyle = "bg-emerald-50 border-emerald-100 text-emerald-600";
            if (m.status === 'Cancelled') statusStyle = "bg-rose-50 border-rose-100 text-rose-600";

            return (
              <div 
                key={m.id} 
                onClick={() => setSelectedMeeting(m)}
                className="p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 shadow-sm cursor-pointer hover:shadow transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${statusStyle}`}>{m.status}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">{m.time}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 mt-2.5 text-xs truncate">{m.title}</h3>
                  <div className="mt-3 space-y-1.5 text-slate-500">
                    <p className="flex items-center space-x-1.5 font-semibold text-slate-700 dark:text-slate-300">🏢 <span>Client: {m.customerName}</span></p>
                    <p className="flex items-center space-x-1.5"><Calendar className="w-3.5 h-3.5" /> <span>Date: {m.date}</span></p>
                    <p className="flex items-center space-x-1.5"><MapPin className="w-3.5 h-3.5" /> <span className="truncate">{m.location}</span></p>
                  </div>
                </div>

                <div className="border-t dark:border-slate-800 pt-3 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Ref: {m.id}</span>
                  <span className="text-indigo-600 font-semibold hover:underline">View details &gt;</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Meeting detail modal */}
      {selectedMeeting && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setSelectedMeeting(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <Video className="w-5 h-5 text-indigo-500" />
              <span>Meeting Logs Summary</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Title:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedMeeting.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Client Company:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedMeeting.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Scheduled:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedMeeting.date} at {selectedMeeting.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Conference Room:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedMeeting.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Status:</span>
                <span className="font-bold text-indigo-600 uppercase">{selectedMeeting.status}</span>
              </div>
              {selectedMeeting.notes && (
                <div className="flex flex-col space-y-1 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                  <span className="font-bold text-slate-400">Discussion Notes:</span>
                  <p className="italic">"{selectedMeeting.notes}"</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 flex space-x-2">
              {selectedMeeting.status === 'Scheduled' && (
                <>
                  <button
                    onClick={() => {
                      updateMeetingStatus(selectedMeeting.id, 'Cancelled');
                      setSelectedMeeting(null);
                    }}
                    className="flex-1 py-2 border border-rose-200 hover:bg-rose-50 text-rose-600 font-semibold rounded-lg text-center"
                  >
                    Cancel Meeting
                  </button>
                  <button
                    onClick={() => {
                      updateMeetingStatus(selectedMeeting.id, 'Completed');
                      setSelectedMeeting(null);
                    }}
                    className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
                  >
                    Complete Meeting
                  </button>
                </>
              )}
              {selectedMeeting.status !== 'Scheduled' && (
                <button
                  onClick={() => setSelectedMeeting(null)}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-950 text-white font-semibold rounded-lg text-center"
                >
                  Close Receipt
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Schedule Meeting Modal */}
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
              <span>Schedule Corporate Meeting</span>
            </h3>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-3.5 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Meeting Topic / Title *</label>
                <input 
                  type="text" 
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="E.g. Pricing Proposal Pitch"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Choose Customer Account</label>
                <select
                  value={formCustId}
                  onChange={e => setFormCustId(e.target.value)}
                  className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-950 cursor-pointer"
                  required
                >
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.company}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Time</label>
                  <input 
                    type="text" 
                    value={formTime}
                    onChange={e => setFormTime(e.target.value)}
                    placeholder="E.g. 11:30 AM"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Date</label>
                  <input 
                    type="date" 
                    value={formDate}
                    onChange={e => setFormDate(e.target.value)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950 text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Location / Meeting URL</label>
                <input 
                  type="text" 
                  value={formLoc}
                  onChange={e => setFormLoc(e.target.value)}
                  placeholder="E.g. Zoom Video Link, sadar branch office..."
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                Schedule Meeting
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
