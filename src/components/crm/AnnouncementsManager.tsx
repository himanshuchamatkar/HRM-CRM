'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Megaphone, Plus, Calendar, Megaphone as NoticeIcon, X, Check } from 'lucide-react';

export default function AnnouncementsManager() {
  const { announcements, addAnnouncement } = useDemo();
  const [showAddModal, setShowAddModal] = useState(false);

  // Form fields
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formCat, setFormCat] = useState<'General' | 'Holiday' | 'Policy'>('General');

  // Toast
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formContent) return;

    addAnnouncement({
      title: formTitle,
      content: formContent,
      category: formCat
    });

    setFormTitle('');
    setFormContent('');
    setShowAddModal(false);

    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-900 text-white shadow-2xl animate-bounce">
          <Check className="w-4 h-4 text-emerald-400 bg-emerald-100 p-0.5 rounded-full" />
          <span className="text-xs font-semibold">Notice posted on bulletin board.</span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bold">Company Announcements Bulletin</h2>
          <p className="text-slate-400 dark:text-slate-500">Post news logs, policy updates, calendar shifts notices, and holiday announcements to employee dashboards.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Post Notice</span>
        </button>
      </div>

      {/* Roster list of notices */}
      <div className="space-y-4">
        {announcements.length === 0 ? (
          <p className="text-slate-400 p-4 text-center">No announcements posted on the board.</p>
        ) : (
          announcements.map((anc) => {
            let catStyle = "bg-indigo-50 text-indigo-600";
            if (anc.category === 'Holiday') catStyle = "bg-rose-50 text-rose-600";
            if (anc.category === 'Policy') catStyle = "bg-amber-50 text-amber-600";

            return (
              <div 
                key={anc.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start space-x-4"
              >
                <div className="p-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-slate-500 shrink-0">
                  <Megaphone className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="space-y-2 text-left flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm leading-tight">{anc.title}</h3>
                      <p className="text-[10px] text-slate-400 mt-1 flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        <span>Posted on: {anc.date}</span>
                      </p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold ${catStyle}`}>{anc.category}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                    {anc.content}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Notice Modal */}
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
              <NoticeIcon className="w-5 h-5 text-indigo-500" />
              <span>Post Bulletin Notice</span>
            </h3>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Notice Title *</label>
                <input 
                  type="text" 
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="E.g. Independence Day Notice"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950 font-bold"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Notice Category</label>
                <select 
                  value={formCat}
                  onChange={e => setFormCat(e.target.value as any)}
                  className="w-full p-2 border rounded-lg dark:bg-slate-950 cursor-pointer"
                >
                  <option value="General">General News</option>
                  <option value="Holiday">Holidays Announcement</option>
                  <option value="Policy">Policy / Appraisals Roster</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Content Description *</label>
                <textarea 
                  value={formContent}
                  onChange={e => setFormContent(e.target.value)}
                  placeholder="Type notice message contents..."
                  rows={4}
                  className="w-full p-2 border rounded-lg dark:bg-slate-950 text-xs"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                Post to bulletin board
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
