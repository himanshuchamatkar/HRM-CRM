'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Customer, Visit, Meeting, Task } from '../../types';
import { 
  Users, Search, Filter, Phone, Mail, MapPin, Briefcase, Plus,
  DollarSign, Map, Video, CheckSquare, MessageSquare, History, FileText,
  ChevronLeft, Eye, Clock, PlusSquare, CheckCircle2, ChevronRight, Edit3, X, Check
} from 'lucide-react';

export default function Customer360() {
  const { customers, visits, meetings, tasks, addCustomer, updateCustomer, employees } = useDemo();

  // Navigation mode: 'list' | 'detail'
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [selectedCustId, setSelectedCustId] = useState<string | null>(null);

  // Tab inside detail view
  const [detailTab, setDetailTab] = useState<'overview' | 'visits' | 'meetings' | 'tasks' | 'notes' | 'history'>('overview');

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [noteInput, setNoteInput] = useState('');

  // Form fields
  const [formName, setFormName] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formRepId, setFormRepId] = useState('EMP001');

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenAddModal = () => {
    setFormName('');
    setFormCompany('');
    setFormEmail('');
    setFormPhone('');
    setFormAddress('');
    setFormRepId('EMP001');
    setShowAddModal(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formCompany) return;

    addCustomer({
      name: formName,
      company: formCompany,
      email: formEmail || "contact@client.com",
      phone: formPhone || "+91 99999 99999",
      address: formAddress || "MIDC area, Nagpur",
      managerName: employees.find(e => e.id === formRepId)?.name || 'Unassigned',
      notes: [`Customer account initialized by Admin.`]
    });

    showToast(`Account for ${formCompany} created successfully.`);
    setShowAddModal(false);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput || !selectedCustId) return;

    const custName = customers.find(c => c.id === selectedCustId)?.name || '';
    
    // Update local state by appending to customer notes
    updateCustomer(selectedCustId, {
      notes: [...(customers.find(c => c.id === selectedCustId)?.notes || []), `${new Date().toLocaleDateString()}: ${noteInput}`]
    });

    setNoteInput('');
    showToast("Notes ledger updated.");
  };

  // Filter accounts
  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter ? c.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const selectedCustomer = customers.find(c => c.id === selectedCustId);

  // Detail sub-items calculations
  const custVisits = visits.filter(v => v.customerId === selectedCustId || v.customerName.toLowerCase().includes(selectedCustomer?.company.toLowerCase() || '---'));
  const custMeetings = meetings.filter(m => m.customerId === selectedCustId || m.customerName.toLowerCase().includes(selectedCustomer?.company.toLowerCase() || '---'));
  const custTasks = tasks.filter(t => t.title.toLowerCase().includes(selectedCustomer?.company.toLowerCase() || '---') || t.description.toLowerCase().includes(selectedCustomer?.company.toLowerCase() || '---'));

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {viewMode === 'list' ? (
        <>
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bold">Customer 360 Directory</h2>
              <p className="text-slate-400 dark:text-slate-500">Track client details, view comprehensive historical accounts overview, client visits logs, and tasks logs.</p>
            </div>
            <button
              onClick={handleOpenAddModal}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create Account</span>
            </button>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search account name or company..." 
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
                <option value="">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Customer Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-4.5 px-6">Company Account</th>
                    <th className="py-4.5 px-4">Contact Executive</th>
                    <th className="py-4.5 px-4">Registered Representative</th>
                    <th className="py-4.5 px-4">Visits Logged</th>
                    <th className="py-4.5 px-4">Total Sales Revenue</th>
                    <th className="py-4.5 px-4">Status</th>
                    <th className="py-4.5 px-6 text-right">Customer 360</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-300">
                  {filteredCustomers.map((cust) => (
                    <tr 
                      key={cust.id} 
                      className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 cursor-pointer transition-colors group"
                      onClick={() => {
                        setSelectedCustId(cust.id);
                        setViewMode('detail');
                      }}
                    >
                      <td className="py-4 px-6">
                        <p className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 transition-colors">{cust.company}</p>
                        <p className="text-[10px] text-slate-400">Ref: {cust.id} • Joined {cust.joinedDate}</p>
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-700 dark:text-slate-300">{cust.name}</td>
                      <td className="py-4 px-4 font-medium text-slate-500">{cust.managerName}</td>
                      <td className="py-4 px-4 text-center font-bold text-indigo-600">{cust.visitsCount} Visits</td>
                      <td className="py-4 px-4 font-black text-slate-800 dark:text-slate-100">₹{cust.totalSales.toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          cust.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                        }`}>{cust.status}</span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button 
                          onClick={() => {
                            setSelectedCustId(cust.id);
                            setViewMode('detail');
                          }}
                          className="px-2.5 py-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-bold inline-flex items-center space-x-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View 360</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Customer 360 details view */
        selectedCustomer && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setViewMode('list')}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-500 hover:text-slate-950 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Customer profile 360 view</span>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{selectedCustomer.company}</h2>
              </div>
            </div>

            {/* Top overview card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase text-slate-400">Total Purchase Value</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">₹{selectedCustomer.totalSales.toLocaleString()}</h3>
                <p className="text-[10px] text-emerald-600 font-semibold mt-1">✓ Active corporate account</p>
              </div>

              <div className="space-y-1.5 text-slate-500 border-l dark:border-slate-800 pl-6">
                <p className="text-[10px] font-bold uppercase text-slate-400 mb-0.5">Contact Executive</p>
                <p className="font-bold text-slate-800 dark:text-slate-300 flex items-center space-x-2">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>{selectedCustomer.name}</span>
                </p>
                <p className="flex items-center space-x-2 text-[10px]">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedCustomer.email}</span>
                </p>
              </div>

              <div className="space-y-1.5 text-slate-500 border-l dark:border-slate-800 pl-6">
                <p className="text-[10px] font-bold uppercase text-slate-400 mb-0.5">Assigned Owner Representative</p>
                <p className="font-bold text-slate-800 dark:text-slate-300 flex items-center space-x-2">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span>{selectedCustomer.managerName} (Sales Dept)</span>
                </p>
                <p className="flex items-center space-x-2 text-[10px]">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{selectedCustomer.address}</span>
                </p>
              </div>
            </div>

            {/* Tab switchers */}
            <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-t-2xl px-4 overflow-x-auto select-none">
              <div className="flex space-x-6 h-12">
                {[
                  { id: 'overview', label: 'Account Overview' },
                  { id: 'visits', label: 'Field visits' },
                  { id: 'meetings', label: 'Meetings roster' },
                  { id: 'tasks', label: 'Tasks allocated' },
                  { id: 'notes', label: 'Client Notes & History' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setDetailTab(tab.id as any)}
                    className={`h-full flex items-center text-xs font-semibold px-1 relative transition-colors ${
                      detailTab === tab.id 
                        ? 'text-indigo-600 border-b-2 border-indigo-600' 
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab contents panel */}
            <div className="p-6 rounded-b-2xl bg-white dark:bg-slate-900 border border-t-0 border-slate-200 dark:border-slate-800 shadow-sm min-h-[300px]">
              
              {/* Tab 1: Overview */}
              {detailTab === 'overview' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-2 border-b">Account details</h4>
                  <div className="grid grid-cols-2 gap-4 text-slate-600 dark:text-slate-300">
                    <p><strong>Primary Company:</strong> {selectedCustomer.company}</p>
                    <p><strong>Lead Status:</strong> Closed (Won)</p>
                    <p><strong>Client Onboarding Date:</strong> {selectedCustomer.joinedDate}</p>
                    <p><strong>Current Active Rep:</strong> {selectedCustomer.managerName}</p>
                    <p className="col-span-2"><strong>Office/Shipping Address:</strong> {selectedCustomer.address}</p>
                  </div>
                </div>
              )}

              {/* Tab 2: Visits */}
              {detailTab === 'visits' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-2 border-b">Visits Ledger</h4>
                  {custVisits.length === 0 ? (
                    <p className="text-slate-400">No field visits logged for this account.</p>
                  ) : (
                    <div className="space-y-2">
                      {custVisits.map(v => (
                        <div key={v.id} className="p-4 border rounded-xl flex items-center justify-between text-xs hover:border-slate-300 transition-colors">
                          <div className="space-y-1">
                            <p className="font-bold text-slate-800 dark:text-slate-200">Visitor: {v.employeeName}</p>
                            <div className="flex items-center space-x-2 text-slate-500">
                              <span>{v.date} at {v.time}</span>
                              <span>•</span>
                              <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" /> {v.location}</span>
                            </div>
                            {v.notes && <p className="text-[10px] text-indigo-600 font-semibold bg-indigo-50/50 p-1.5 rounded inline-block">Visit Note: "{v.notes}"</p>}
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            v.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                          }`}>{v.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Meetings */}
              {detailTab === 'meetings' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-2 border-b">Scheduled Meetings</h4>
                  {custMeetings.length === 0 ? (
                    <p className="text-slate-400">No meetings logged.</p>
                  ) : (
                    <div className="space-y-2">
                      {custMeetings.map(m => (
                        <div key={m.id} className="p-4 border rounded-xl flex justify-between items-center text-xs">
                          <div>
                            <p className="font-bold text-slate-800 dark:text-slate-200">{m.title}</p>
                            <p className="text-slate-500 text-[10px] mt-0.5">{m.date} at {m.time} • Location: {m.location}</p>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            m.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
                          }`}>{m.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Tasks */}
              {detailTab === 'tasks' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-2 border-b">Actionable Tasks</h4>
                  {custTasks.length === 0 ? (
                    <p className="text-slate-400">No active tasks created for this customer.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {custTasks.map(t => (
                        <div key={t.id} className="p-4 border rounded-xl space-y-2.5">
                          <div className="flex justify-between items-start">
                            <h5 className="font-bold text-slate-800 dark:text-slate-200">{t.title}</h5>
                            <span className="px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-600 font-bold text-[9px]">{t.priority}</span>
                          </div>
                          <p className="text-slate-500 leading-relaxed">{t.description}</p>
                          <div className="flex justify-between border-t pt-2 text-[10px] text-slate-400">
                            <span>Owner: {t.assignedEmployeeName.split(' ')[0]}</span>
                            <span className="font-bold text-indigo-600">{t.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 5: Notes & History */}
              {detailTab === 'notes' && (
                <div className="space-y-6">
                  {/* Append Note form */}
                  <form onSubmit={handleAddNote} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Add conversation record, visit notes, or updates..."
                      value={noteInput}
                      onChange={e => setNoteInput(e.target.value)}
                      className="flex-1 p-2.5 border rounded-xl dark:bg-slate-950"
                      required
                    />
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold flex items-center space-x-1.5"
                    >
                      <PlusSquare className="w-4 h-4" />
                      <span>Post Note</span>
                    </button>
                  </form>

                  {/* Notes ledger */}
                  <div className="space-y-3.5">
                    <h4 className="font-bold text-slate-700 dark:text-slate-300">Client Log Ledger</h4>
                    <div className="space-y-2">
                      {selectedCustomer.notes.map((n, idx) => (
                        <div key={idx} className="p-3 border rounded-xl bg-slate-50/50 dark:bg-slate-900/40 leading-relaxed italic text-slate-600 dark:text-slate-300">
                          "{n}"
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )
      )}

      {/* Add Customer Modal */}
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
              <Users className="w-5 h-5 text-indigo-500" />
              <span>Create Customer Account</span>
            </h3>

            <form onSubmit={handleFormSubmit} className="mt-4 space-y-3.5 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Company / Account Name *</label>
                <input 
                  type="text" 
                  value={formCompany}
                  onChange={e => setFormCompany(e.target.value)}
                  placeholder="E.g. Mahindra Automotive Wardha"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Contact Executive Name *</label>
                <input 
                  type="text" 
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  placeholder="E.g. Mr. Anand Mahindra"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Email</label>
                  <input 
                    type="email" 
                    value={formEmail}
                    onChange={e => setFormEmail(e.target.value)}
                    placeholder="contact@mahindra.com"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Phone</label>
                  <input 
                    type="text" 
                    value={formPhone}
                    onChange={e => setFormPhone(e.target.value)}
                    placeholder="+91 98900 11223"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Registered Representative (Owner)</label>
                <select
                  value={formRepId}
                  onChange={e => setFormRepId(e.target.value)}
                  className="w-full p-2 border rounded-lg dark:bg-slate-950 cursor-pointer text-slate-600"
                >
                  {employees.filter(e => e.department === 'Sales').map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Office / Branch Address</label>
                <input 
                  type="text" 
                  value={formAddress}
                  onChange={e => setFormAddress(e.target.value)}
                  placeholder="Nagpur MIDC Area, Hingna Road"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                Create Account
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
