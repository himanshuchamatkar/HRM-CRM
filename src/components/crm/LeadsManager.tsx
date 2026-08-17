'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Lead } from '../../types';
import { 
  Plus, Search, Filter, ClipboardList, CheckCircle2, ChevronRight,
  TrendingUp, Users, DollarSign, X, HelpCircle, Star, Calendar, MessageSquare
} from 'lucide-react';

const STAGES: Lead['stage'][] = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];

export default function LeadsManager() {
  const { leads, addLead, updateLead, deleteLead, updateLeadStage, employees } = useDemo();
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [salespersonFilter, setSalespersonFilter] = useState('');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Form fields
  const [formName, setFormName] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formValue, setFormValue] = useState('300000');
  const [formStage, setFormStage] = useState<Lead['stage']>('New');
  const [formSource, setFormSource] = useState<Lead['source']>('Website');
  const [formEmpId, setFormEmpId] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenAddModal = () => {
    setFormName('');
    setFormCompany('');
    setFormValue('250000');
    setFormStage('New');
    setFormSource('Website');
    setFormEmpId('EMP001');
    setFormEmail('');
    setFormPhone('');
    setShowAddModal(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formCompany) {
      alert("Please fill in required fields.");
      return;
    }

    addLead({
      name: formName,
      company: formCompany,
      email: formEmail || "client@company.com",
      phone: formPhone || "+91 99999 99999",
      value: Number(formValue) || 100000,
      stage: formStage,
      source: formSource,
      assignedEmployeeId: formEmpId,
      assignedEmployeeName: employees.find(e => e.id === formEmpId)?.name || 'Unassigned',
      notes: [`Opportunity filed via admin desk.`]
    });

    showToast(`Lead for ${formCompany} created successfully.`);
    setShowAddModal(false);
  };

  // Drag-and-drop Handlers
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStage: Lead['stage']) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData("text/plain");
    updateLeadStage(leadId, targetStage);
    showToast(`Lead stage updated to ${targetStage}.`);
  };

  const moveLeadNext = (id: string, currentStage: Lead['stage']) => {
    const currentIdx = STAGES.indexOf(currentStage);
    const nextIdx = Math.min(STAGES.length - 1, currentIdx + 1);
    updateLeadStage(id, STAGES[nextIdx]);
  };

  const moveLeadPrev = (id: string, currentStage: Lead['stage']) => {
    const currentIdx = STAGES.indexOf(currentStage);
    const prevIdx = Math.max(0, currentIdx - 1);
    updateLeadStage(id, STAGES[prevIdx]);
  };

  // Apply filters
  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSource = sourceFilter ? l.source === sourceFilter : true;
    const matchesRep = salespersonFilter ? l.assignedEmployeeId === salespersonFilter : true;
    return matchesSearch && matchesSource && matchesRep;
  });

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Leads Pipeline Management</h2>
          <p className="text-slate-400 dark:text-slate-500">Review lead progress stages, drag deals across the pipeline board, and assign prospects to field reps.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Opportunity</span>
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search lead or company..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none"
          />
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={sourceFilter}
            onChange={e => setSourceFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 focus:outline-none cursor-pointer appearance-none"
          >
            <option value="">All Lead Sources</option>
            <option value="Website">Website</option>
            <option value="Referral">Referral</option>
            <option value="Cold Call">Cold Call</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="Partner">Partner</option>
            <option value="Event">Event</option>
          </select>
        </div>

        <div className="relative">
          <Users className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={salespersonFilter}
            onChange={e => setSalespersonFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 focus:outline-none cursor-pointer appearance-none"
          >
            <option value="">All Sales Reps</option>
            {employees.filter(e => e.department === 'Sales').map(emp => (
              <option key={emp.id} value={emp.id}>{emp.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="flex space-x-3 overflow-x-auto min-h-[500px] select-none pb-4">
        {STAGES.map(stage => {
          const colLeads = filteredLeads.filter(l => l.stage === stage);
          let headerColor = "border-slate-200 bg-slate-50 dark:bg-slate-900";
          if (stage === 'Won') headerColor = "border-emerald-200 bg-emerald-50/20 dark:bg-emerald-950/10";
          if (stage === 'Lost') headerColor = "border-rose-200 bg-rose-50/20 dark:bg-rose-950/10";

          return (
            <div 
              key={stage}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage)}
              className={`p-3 rounded-2xl border ${headerColor} flex flex-col min-h-[450px] shrink-0 w-60`}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b pb-2 mb-3">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">{stage}</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 font-bold text-[10px]">
                  {colLeads.length}
                </span>
              </div>

              {/* Cards wrapper */}
              <div className="flex-1 space-y-2.5 overflow-y-auto max-h-[400px] pr-0.5 scrollbar-thin">
                {colLeads.map(lead => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, lead.id)}
                    onClick={() => setSelectedLead(lead)}
                    className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-slate-500 rounded-xl shadow-xs hover:shadow transition-all cursor-grab active:cursor-grabbing text-left space-y-2.5"
                  >
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100">{lead.company}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Contact: {lead.name}</p>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold text-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 px-2 py-1 rounded">
                      <span>₹{lead.value.toLocaleString()}</span>
                      <span className="text-slate-400 font-normal">{lead.source}</span>
                    </div>

                    <div className="flex items-center justify-between border-t dark:border-slate-700 pt-2 text-[9px] text-slate-400">
                      <span className="truncate max-w-[100px]">Rep: {lead.assignedEmployeeName.split(' ')[0]}</span>
                      
                      {/* stage control */}
                      <div className="flex space-x-1" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => moveLeadPrev(lead.id, lead.stage)}
                          disabled={lead.stage === 'New'}
                          className="px-1 py-0.5 bg-slate-50 hover:bg-slate-100 border rounded font-black disabled:opacity-25"
                        >
                          &lt;
                        </button>
                        <button
                          onClick={() => moveLeadNext(lead.id, lead.stage)}
                          disabled={lead.stage === 'Lost'}
                          className="px-1 py-0.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100 rounded font-black disabled:opacity-25"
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

      {/* Add Lead Modal */}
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
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              <span>Create Opportunity Lead</span>
            </h3>

            <form onSubmit={handleFormSubmit} className="mt-4 space-y-3.5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400 font-medium">Contact Person *</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={e => setFormName(e.target.value)}
                    placeholder="E.g. Kunal Sen"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400 font-medium">Company Name *</label>
                  <input 
                    type="text" 
                    value={formCompany}
                    onChange={e => setFormCompany(e.target.value)}
                    placeholder="E.g. Sen Textiles"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Deal Value (₹)</label>
                  <input 
                    type="number" 
                    value={formValue}
                    onChange={e => setFormValue(e.target.value)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Lead Source</label>
                  <select 
                    value={formSource}
                    onChange={e => setFormSource(e.target.value as any)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  >
                    <option value="Website">Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Cold Call">Cold Call</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Partner">Partner</option>
                    <option value="Event">Event</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Assigned Sales Executive</label>
                <select
                  value={formEmpId}
                  onChange={e => setFormEmpId(e.target.value)}
                  className="w-full p-2 border rounded-lg dark:bg-slate-950 cursor-pointer text-slate-600"
                >
                  {employees.filter(e => e.department === 'Sales').map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Email</label>
                  <input 
                    type="email" 
                    value={formEmail}
                    onChange={e => setFormEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Phone</label>
                  <input 
                    type="text" 
                    value={formPhone}
                    onChange={e => setFormPhone(e.target.value)}
                    placeholder="+91 99999 88888"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                Create Lead
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Lead Details Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 text-left relative">
            <button 
              onClick={() => setSelectedLead(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <ClipboardList className="w-5 h-5 text-indigo-500" />
              <span>Deal Opportunity Detail</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Company:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedLead.company}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Contact Person:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedLead.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Expected Value:</span>
                <span className="font-bold text-indigo-600">₹{selectedLead.value.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Assigned Agent:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedLead.assignedEmployeeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Pipeline Stage:</span>
                <span className="font-bold text-indigo-600 uppercase">{selectedLead.stage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Email / Phone:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedLead.email} • {selectedLead.phone}</span>
              </div>

              {/* Notes */}
              <div className="p-3 bg-slate-50 dark:bg-slate-900 border rounded-xl space-y-1.5 max-h-24 overflow-y-auto">
                <p className="font-bold text-slate-400 text-[10px] flex items-center space-x-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Opportunity logs / notes:</span>
                </p>
                {selectedLead.notes.map((n, idx) => (
                  <p key={idx} className="text-slate-600 dark:text-slate-300 italic">"{n}"</p>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedLead(null)}
              className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
            >
              Close Opportunity Info
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
