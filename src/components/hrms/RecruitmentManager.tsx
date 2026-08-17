'use client';

import React, { useState } from 'react';
import { Candidate } from '../../types';
import { 
  User, Mail, Phone, Calendar, Briefcase, Plus, Star, ArrowRight,
  UserPlus, FileText, CheckCircle2, ChevronRight, X
} from 'lucide-react';

const INITIAL_CANDIDATES: Candidate[] = [
  { id: "CAN001", name: "Rahul Deshpande", position: "Sales Representative", email: "rahul.d@gmail.com", phone: "+91 99000 88877", stage: "Applied", rating: 4, resumeName: "Rahul_CV_Sales.pdf", appliedDate: "2026-08-05" },
  { id: "CAN002", name: "Sunita Iyer", position: "HR Executive", email: "sunita.iyer@gmail.com", phone: "+91 98888 77766", stage: "Shortlisted", rating: 5, resumeName: "Sunita_Iyer_Resume.pdf", appliedDate: "2026-08-04" },
  { id: "CAN003", name: "Kunal Deshmukh", position: "Sales Representative", email: "kunal.desh@gmail.com", phone: "+91 97777 66655", stage: "Interview", rating: 4, resumeName: "Kunal_Resume.pdf", appliedDate: "2026-08-02" },
  { id: "CAN004", name: "Snehal Kulkarni", position: "Accounts Manager", email: "snehal.k@gmail.com", phone: "+91 96666 55544", stage: "Selected", rating: 5, resumeName: "Snehal_Accounts_CV.pdf", appliedDate: "2026-07-28" },
  { id: "CAN005", name: "Amit Singhal", position: "Senior React Developer", email: "amit.dev@gmail.com", phone: "+91 95555 44433", stage: "Offer", rating: 5, resumeName: "Amit_Developer_Profile.pdf", appliedDate: "2026-07-25" },
  { id: "CAN006", name: "Pooja Patil", position: "QA Associate", email: "pooja.patil@gmail.com", phone: "+91 94444 33322", stage: "Joined", rating: 4, resumeName: "Pooja_QA_CV.pdf", appliedDate: "2026-07-20" },
  // More candidates to populate Kanban board
  { id: "CAN007", name: "Rohan Sawant", position: "HR Executive", email: "rohan.s@gmail.com", phone: "+91 91122 33445", stage: "Applied", rating: 3, resumeName: "Rohan_CV.pdf", appliedDate: "2026-08-08" },
  { id: "CAN008", name: "Kirti Vyas", position: "Sales Manager", email: "kirti@gmail.com", phone: "+91 92233 44556", stage: "Interview", rating: 4, resumeName: "Kirti_Vyas_CV.pdf", appliedDate: "2026-08-03" },
  { id: "CAN009", name: "Vikram Rathi", position: "Senior React Developer", email: "vikram.r@gmail.com", phone: "+91 93344 55667", stage: "Shortlisted", rating: 4, resumeName: "Vikram_CV.pdf", appliedDate: "2026-08-06" }
];

const STAGES: Candidate['stage'][] = ['Applied', 'Shortlisted', 'Interview', 'Selected', 'Offer', 'Joined'];

export default function RecruitmentManager() {
  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  // Form fields
  const [nameInput, setNameInput] = useState('');
  const [posInput, setPosInput] = useState('Sales Representative');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  const advanceCandidate = (id: string) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        const currentIdx = STAGES.indexOf(c.stage);
        const nextIdx = Math.min(STAGES.length - 1, currentIdx + 1);
        return { ...c, stage: STAGES[nextIdx] };
      }
      return c;
    }));
  };

  const demoteCandidate = (id: string) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        const currentIdx = STAGES.indexOf(c.stage);
        const prevIdx = Math.max(0, currentIdx - 1);
        return { ...c, stage: STAGES[prevIdx] };
      }
      return c;
    }));
  };

  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput || !emailInput) return;

    const newCand: Candidate = {
      id: `CAN${String(candidates.length + 1).padStart(3, '0')}`,
      name: nameInput,
      position: posInput,
      email: emailInput,
      phone: phoneInput || "+91 90000 00000",
      stage: "Applied",
      rating: 4,
      resumeName: `${nameInput.replace(' ', '_')}_CV.pdf`,
      appliedDate: new Date().toISOString().split('T')[0]
    };

    setCandidates([...candidates, newCand]);
    setNameInput('');
    setEmailInput('');
    setPhoneInput('');
    setShowAddModal(false);
  };

  // Drag and Drop implementation
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStage: Candidate['stage']) => {
    e.preventDefault();
    const candidateId = e.dataTransfer.getData("text/plain");
    setCandidates(prev => prev.map(c => {
      if (c.id === candidateId) {
        return { ...c, stage: targetStage };
      }
      return c;
    }));
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Recruitment & Hiring Pipeline</h2>
          <p className="text-slate-400 dark:text-slate-500">Track candidates, review ratings, schedule interviews, and advance hiring stages on the interactive Kanban board.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Candidate</span>
        </button>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 select-none overflow-x-auto min-h-[500px]">
        {STAGES.map(stage => {
          const colCandidates = candidates.filter(c => c.stage === stage);
          let colColor = "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800";
          if (stage === 'Joined') colColor = "bg-emerald-50/20 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/50";
          if (stage === 'Interview') colColor = "bg-indigo-50/20 dark:bg-indigo-950/10 border-indigo-100 dark:border-indigo-900/50";

          return (
            <div 
              key={stage}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage)}
              className={`p-3 rounded-2xl border ${colColor} flex flex-col min-h-[450px] shrink-0 w-52 md:w-auto`}
            >
              {/* Col Header */}
              <div className="flex items-center justify-between border-b pb-2 mb-3">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">{stage}</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-[10px]">
                  {colCandidates.length}
                </span>
              </div>

              {/* Candidates Cards */}
              <div className="flex-1 space-y-2 overflow-y-auto pr-0.5 max-h-[400px]">
                {colCandidates.map(cand => (
                  <div
                    key={cand.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, cand.id)}
                    onClick={() => setSelectedCandidate(cand)}
                    className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-slate-500 rounded-xl shadow-xs hover:shadow transition-all cursor-grab active:cursor-grabbing text-left space-y-2"
                  >
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100">{cand.name}</h4>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">{cand.position}</p>
                    </div>
                    
                    {/* rating */}
                    <div className="flex items-center space-x-0.5 text-amber-500">
                      {[...Array(cand.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t dark:border-slate-700 text-[9px] text-slate-400">
                      <span>Ref: {cand.id}</span>
                      
                      {/* Quick click controls to advance stage */}
                      <div className="flex space-x-1" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => demoteCandidate(cand.id)}
                          disabled={cand.stage === 'Applied'}
                          className="px-1 py-0.5 bg-slate-50 hover:bg-slate-100 border rounded font-black disabled:opacity-20"
                        >
                          &lt;
                        </button>
                        <button
                          onClick={() => advanceCandidate(cand.id)}
                          disabled={cand.stage === 'Joined'}
                          className="px-1 py-0.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100 rounded font-black disabled:opacity-20"
                        >
                          &gt;
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Candidate Modal */}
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
              <UserPlus className="w-5 h-5 text-indigo-500" />
              <span>Add Candidate Profile</span>
            </h3>

            <form onSubmit={handleAddCandidate} className="mt-4 space-y-3.5 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Full Name *</label>
                <input 
                  type="text" 
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  placeholder="E.g. Vikrant Rao"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Applied Position</label>
                <select
                  value={posInput}
                  onChange={e => setPosInput(e.target.value)}
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                >
                  <option value="Sales Representative">Sales Representative</option>
                  <option value="HR Executive">HR Executive</option>
                  <option value="Accounts Manager">Accounts Manager</option>
                  <option value="Senior React Developer">Senior React Developer</option>
                  <option value="QA Associate">QA Associate</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Email *</label>
                  <input 
                    type="email" 
                    value={emailInput}
                    onChange={e => setEmailInput(e.target.value)}
                    placeholder="vikrant@gmail.com"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Phone</label>
                  <input 
                    type="text" 
                    value={phoneInput}
                    onChange={e => setPhoneInput(e.target.value)}
                    placeholder="+91 99999 88888"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                File Candidate
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Candidate Profile Details View */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative text-left">
            <button 
              onClick={() => setSelectedCandidate(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <Star className="w-5 h-5 text-indigo-500" />
              <span>Candidate Dossier 360</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Candidate:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedCandidate.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Job Position:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedCandidate.position}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Stage Stage:</span>
                <span className="font-bold text-indigo-600 uppercase">{selectedCandidate.stage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Email:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedCandidate.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Phone:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedCandidate.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Applied Date:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedCandidate.appliedDate}</span>
              </div>
              
              <div className="p-3 bg-slate-50 dark:bg-slate-900 border rounded-xl space-y-2">
                <p className="font-semibold text-slate-500">Attachment CV/Resume:</p>
                <div className="flex items-center justify-between border-t pt-1.5 mt-1.5 text-[10px]">
                  <span className="text-slate-600 dark:text-slate-400 font-bold truncate max-w-[180px]">{selectedCandidate.resumeName}</span>
                  <button 
                    onClick={() => alert(`Mock resume file download: ${selectedCandidate.resumeName}`)}
                    className="text-indigo-600 font-bold hover:underline"
                  >
                    Download CV
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedCandidate(null)}
              className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
            >
              Close Dossier
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
