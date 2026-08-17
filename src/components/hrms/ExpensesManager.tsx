'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Expense } from '../../types';
import { 
  CreditCard, Check, X, Eye, FileText, CheckCircle2, ChevronRight,
  Filter, Search, AlertCircle
} from 'lucide-react';

interface ExpensesManagerProps {
  initialFilter?: string;
}

export default function ExpensesManager({ initialFilter = '' }: ExpensesManagerProps) {
  const { expenses, approveExpense, rejectExpense, reimburseExpense } = useDemo();

  // Filter states
  const [statusFilter, setStatusFilter] = useState(initialFilter || '');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected item for audit details
  const [selectedExp, setSelectedExp] = useState<Expense | null>(null);
  
  // Rejection comment modal
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApprove = (expId: string) => {
    approveExpense(expId);
    showToast("Expense claim approved successfully.");
    // Update local modal view if open
    setSelectedExp(prev => prev && prev.id === expId ? { ...prev, status: 'Approved' } : prev);
  };

  const handleRejectClick = (exp: Expense) => {
    setSelectedExp(exp);
    setRejectReason('');
    setShowRejectModal(true);
  };

  const confirmReject = () => {
    if (selectedExp && rejectReason) {
      rejectExpense(selectedExp.id, rejectReason);
      showToast("Expense claim rejected.");
      setShowRejectModal(false);
      setSelectedExp(null);
    } else {
      alert("Please provide a rejection comment.");
    }
  };

  const handleReimburse = (expId: string) => {
    reimburseExpense(expId);
    showToast("Expense claim marked as Reimbursed.");
    setSelectedExp(prev => prev && prev.id === expId ? { ...prev, status: 'Reimbursed' } : prev);
  };

  // Summary Metrics calculations
  const totalClaimsVal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const pendingClaimsVal = expenses.filter(e => e.status === 'Pending').reduce((sum, e) => sum + e.amount, 0);
  const approvedClaimsVal = expenses.filter(e => e.status === 'Approved').reduce((sum, e) => sum + e.amount, 0);
  const reimbursedClaimsVal = expenses.filter(e => e.status === 'Reimbursed').reduce((sum, e) => sum + e.amount, 0);

  // Filter lists
  const filteredExpenses = expenses.filter(exp => {
    const matchesStatus = statusFilter ? exp.status === statusFilter : true;
    const matchesCat = categoryFilter ? exp.category === categoryFilter : true;
    const matchesSearch = exp.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          exp.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesCat && matchesSearch;
  });

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Expenses Claims Ledger</h2>
        <p className="text-slate-400 dark:text-slate-500">Audit, approve, and reimburse travel, meal, and client meeting expenses filed by field force agents.</p>
      </div>

      {/* Stats summary banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Claims Amount", value: `₹${totalClaimsVal.toLocaleString()}`, bg: "bg-slate-50 border-slate-100 text-slate-700" },
          { label: "Pending Approvals", value: `₹${pendingClaimsVal.toLocaleString()}`, bg: "bg-amber-50 border-amber-100 text-amber-700", sub: `${expenses.filter(e => e.status === 'Pending').length} claims open` },
          { label: "Approved Claims", value: `₹${approvedClaimsVal.toLocaleString()}`, bg: "bg-indigo-50 border-indigo-100 text-indigo-700", sub: "Awaiting reimbursement" },
          { label: "Reimbursed Total", value: `₹${reimbursedClaimsVal.toLocaleString()}`, bg: "bg-emerald-50 border-emerald-100 text-emerald-700", sub: "Settled via bank transfer" }
        ].map((item, idx) => (
          <div key={idx} className={`p-4 rounded-xl border ${item.bg}`}>
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">{item.label}</p>
            <p className="text-2xl font-black mt-1">{item.value}</p>
            {item.sub && <p className="text-[9px] mt-1 font-semibold opacity-75">{item.sub}</p>}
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
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 focus:outline-none cursor-pointer appearance-none"
          >
            <option value="">All Categories</option>
            <option value="Travel">Travel</option>
            <option value="Food">Food</option>
            <option value="Client Entertainment">Client Entertainment</option>
            <option value="Office Supplies">Office Supplies</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="relative">
          <CreditCard className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 focus:outline-none cursor-pointer appearance-none"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Reimbursed">Reimbursed</option>
          </select>
        </div>
      </div>

      {/* Claims list Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4.5 px-6">Claim ID</th>
                <th className="py-4.5 px-4">Employee</th>
                <th className="py-4.5 px-4">Category</th>
                <th className="py-4.5 px-4">Description</th>
                <th className="py-4.5 px-4">Date Filed</th>
                <th className="py-4.5 px-4">Amount</th>
                <th className="py-4.5 px-4">Status</th>
                <th className="py-4.5 px-6 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-300">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No expense claims found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    <td className="py-4 px-6 font-mono font-bold text-slate-700 dark:text-slate-300">{exp.id}</td>
                    <td className="py-4 px-4 font-semibold text-slate-800 dark:text-slate-200">{exp.employeeName}</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 font-bold text-[10px]">
                        {exp.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 max-w-[200px] truncate" title={exp.description}>
                      {exp.description}
                    </td>
                    <td className="py-4 px-4 text-slate-500">{exp.date}</td>
                    <td className="py-4 px-4 font-black text-slate-800 dark:text-slate-200">₹{exp.amount.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        exp.status === 'Approved' 
                          ? 'bg-indigo-50 text-indigo-600' 
                          : exp.status === 'Pending'
                          ? 'bg-amber-50 text-amber-600'
                          : exp.status === 'Reimbursed'
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-rose-50 text-rose-600'
                      }`}>{exp.status}</span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button 
                        onClick={() => setSelectedExp(exp)}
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

      {/* Claim Detail / Receipt Dialog */}
      {selectedExp && !showRejectModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setSelectedExp(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <FileText className="w-5 h-5 text-indigo-500" />
              <span>Expense Claim Audit</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Employee:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedExp.employeeName} ({selectedExp.employeeId})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Claim Amount:</span>
                <span className="font-bold text-indigo-600">₹{selectedExp.amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Date Filed:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedExp.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Category:</span>
                <span className="font-bold text-indigo-600">{selectedExp.category}</span>
              </div>
              <div className="flex flex-col space-y-1 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                <span className="text-slate-400 font-semibold">Description:</span>
                <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">"{selectedExp.description}"</p>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Audit Status:</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                  selectedExp.status === 'Approved' ? 'bg-indigo-50 text-indigo-600' : selectedExp.status === 'Pending' ? 'bg-amber-50 text-amber-600' : selectedExp.status === 'Reimbursed' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                }`}>{selectedExp.status}</span>
              </div>

              {selectedExp.comments && (
                <div className="flex flex-col space-y-1 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-lg text-slate-500">
                  <span className="font-bold">Manager Comments:</span>
                  <p className="italic">"{selectedExp.comments}"</p>
                </div>
              )}
            </div>

            {/* Receipt Preview */}
            <div className="mt-4 text-left">
              <span className="text-slate-400 font-semibold mb-1.5 block">Attached Receipt File:</span>
              {selectedExp.receipt ? (
                <div className="h-28 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center relative overflow-hidden select-none hover:bg-slate-200/50 transition-colors">
                  <FileText className="w-8 h-8 text-indigo-500 opacity-60" />
                  <span className="text-[10px] font-bold text-slate-500 mt-2 block ml-2">{selectedExp.receipt}</span>
                  <div className="absolute inset-0 bg-slate-900/5 hover:bg-slate-900/0 transition-colors" />
                </div>
              ) : (
                <div className="p-4 bg-slate-50 dark:bg-slate-900 border rounded-xl flex items-center space-x-2 text-slate-400">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>No physical receipt photo uploaded for this claim.</span>
                </div>
              )}
            </div>

            {/* Approve / Reject / Reimburse buttons */}
            <div className="mt-6 flex space-x-2">
              {selectedExp.status === 'Pending' && (
                <>
                  <button
                    onClick={() => handleRejectClick(selectedExp)}
                    className="flex-1 py-2 border border-rose-200 hover:bg-rose-50 text-rose-600 font-semibold rounded-lg text-center"
                  >
                    Reject Claim
                  </button>
                  <button
                    onClick={() => handleApprove(selectedExp.id)}
                    className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
                  >
                    Approve Claim
                  </button>
                </>
              )}
              {selectedExp.status === 'Approved' && (
                <button
                  onClick={() => handleReimburse(selectedExp.id)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-center"
                >
                  Mark as Reimbursed (Pay Out)
                </button>
              )}
              {(selectedExp.status === 'Reimbursed' || selectedExp.status === 'Rejected') && (
                <button
                  onClick={() => setSelectedExp(null)}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-950 text-white font-semibold rounded-lg text-center"
                >
                  Close Receipt
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedExp && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-sm w-full shadow-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <X className="w-5 h-5 bg-rose-50 text-rose-600 rounded-full p-0.5" />
              <span>Reject Expense Claim</span>
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Enter feedback comments explaining why this expense is rejected.
            </p>
            <div className="space-y-1">
              <label className="font-semibold text-slate-400">Rejection Comment</label>
              <textarea 
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
                placeholder="E.g., Out of company travel policy range, missing taxi trip log sheet..."
                rows={3}
                className="w-full p-2 border rounded-lg dark:bg-slate-950 text-xs focus:outline-none"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button 
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedExp(null);
                }}
                className="px-3 py-1.5 border rounded-lg hover:bg-slate-50 font-semibold"
              >
                Cancel
              </button>
              <button 
                onClick={confirmReject}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-semibold"
              >
                Reject Claim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
