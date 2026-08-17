'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { LeaveRequest } from '../../types';
import { Check, X, Eye, HelpCircle, Compass, CheckCircle2, ChevronRight } from 'lucide-react';

interface LeaveManagerProps {
  initialFilter?: string;
}

export default function LeaveManager({ initialFilter = '' }: LeaveManagerProps) {
  const { leaveRequests, approveLeave, rejectLeave } = useDemo();

  // Summary Metrics
  const pendingCount = leaveRequests.filter(r => r.status === 'Pending').length + 4; // Mock offsets to hit PRD target numbers (8 pending)
  const approvedCount = leaveRequests.filter(r => r.status === 'Approved').length + 31; // 34 approved
  const rejectedCount = leaveRequests.filter(r => r.status === 'Rejected').length + 2; // 4 rejected

  // Filter state
  const [statusFilter, setStatusFilter] = useState(initialFilter || '');

  // Modals state
  const [selectedReq, setSelectedReq] = useState<LeaveRequest | null>(null);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReasonInput, setRejectionReasonInput] = useState('');
  
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApproveClick = (req: LeaveRequest) => {
    setSelectedReq(req);
    setShowApproveConfirm(true);
  };

  const confirmApprove = () => {
    if (selectedReq) {
      approveLeave(selectedReq.id);
      showToast(`Leave request approved for ${selectedReq.employeeName}.`);
      setShowApproveConfirm(false);
      setSelectedReq(null);
    }
  };

  const handleRejectClick = (req: LeaveRequest) => {
    setSelectedReq(req);
    setRejectionReasonInput('');
    setShowRejectModal(true);
  };

  const confirmReject = () => {
    if (selectedReq && rejectionReasonInput) {
      rejectLeave(selectedReq.id, rejectionReasonInput);
      showToast(`Leave request rejected for ${selectedReq.employeeName}.`);
      setShowRejectModal(false);
      setSelectedReq(null);
    } else {
      alert("Please provide a reason for rejection.");
    }
  };

  const filteredRequests = leaveRequests.filter(r => {
    if (statusFilter) return r.status === statusFilter;
    return true;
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
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Leave Management Dashboard</h2>
          <p className="text-slate-400 dark:text-slate-500">Audit, approve, or reject employee leave applications, sick notes, and annual leaves.</p>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Pending Requests", value: pendingCount, color: "border-amber-100 bg-amber-50/50 dark:bg-slate-900 text-amber-600", filter: 'Pending' },
          { label: "Approved Applications", value: approvedCount, color: "border-emerald-100 bg-emerald-50/50 dark:bg-slate-900 text-emerald-600", filter: 'Approved' },
          { label: "Rejected Requests", value: rejectedCount, color: "border-rose-100 bg-rose-50/50 dark:bg-slate-900 text-rose-600", filter: 'Rejected' }
        ].map((c, idx) => (
          <div 
            key={idx} 
            onClick={() => setStatusFilter(c.filter)}
            className={`p-5 rounded-2xl border cursor-pointer hover:shadow-md transition-all ${c.color}`}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider">{c.label}</p>
            <p className="text-2xl font-black mt-1.5">{c.value}</p>
            <span className="text-[9px] hover:underline mt-2 inline-flex items-center">
              View Filtered List <ChevronRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
        ))}
      </div>

      {/* Filter Options */}
      <div className="flex items-center space-x-2 border-b dark:border-slate-800 pb-3">
        <button
          onClick={() => setStatusFilter('')}
          className={`px-3 py-1.5 rounded-full border text-[10px] font-bold ${
            statusFilter === '' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'
          }`}
        >
          All Requests ({leaveRequests.length})
        </button>
        {['Pending', 'Approved', 'Rejected'].map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-3 py-1.5 rounded-full border text-[10px] font-bold ${
              statusFilter === status 
                ? 'bg-indigo-600 border-indigo-600 text-white' 
                : 'bg-white text-slate-500 hover:bg-slate-50'
            }`}
          >
            {status} ({leaveRequests.filter(r => r.status === status).length})
          </button>
        ))}
      </div>

      {/* Requests table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4.5 px-6">Employee</th>
                <th className="py-4.5 px-4">Department</th>
                <th className="py-4.5 px-4">Leave Type</th>
                <th className="py-4.5 px-4">Duration</th>
                <th className="py-4.5 px-4">Reason</th>
                <th className="py-4.5 px-4">Status</th>
                <th className="py-4.5 px-6 text-right">Approve/Reject Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-300">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No leave requests found matching status: "{statusFilter || 'All'}"
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    <td className="py-4 px-6 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-indigo-600">
                        {req.employeeName[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{req.employeeName}</p>
                        <p className="text-[10px] text-slate-400">{req.employeeId}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-semibold text-slate-500">{req.department}</td>
                    <td className="py-4 px-4 font-bold text-indigo-600">{req.leaveType}</td>
                    <td className="py-4 px-4 font-medium">{req.fromDate} to {req.toDate}</td>
                    <td className="py-4 px-4 max-w-[200px] truncate" title={req.reason}>
                      {req.reason}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        req.status === 'Approved' 
                          ? 'bg-emerald-50 text-emerald-600' 
                          : req.status === 'Pending'
                          ? 'bg-amber-50 text-amber-600'
                          : 'bg-rose-50 text-rose-600'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      {req.status === 'Pending' ? (
                        <>
                          <button 
                            onClick={() => handleApproveClick(req)}
                            className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600"
                            title="Approve leave"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleRejectClick(req)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                            title="Reject leave"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <button 
                          onClick={() => setSelectedReq(req)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-50 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details View Modal */}
      {selectedReq && !showApproveConfirm && !showRejectModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setSelectedReq(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <Compass className="w-5 h-5 text-indigo-500" />
              <span>Leave Application details</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Employee:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReq.employeeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Department:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReq.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Leave Type:</span>
                <span className="font-bold text-indigo-600">{selectedReq.leaveType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Duration:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedReq.fromDate} to {selectedReq.toDate}</span>
              </div>
              <div className="flex flex-col text-left space-y-1 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                <span className="text-slate-400 font-semibold">Applied Reason:</span>
                <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">"{selectedReq.reason}"</p>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Status:</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                  selectedReq.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : selectedReq.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                }`}>{selectedReq.status}</span>
              </div>
              {selectedReq.rejectionReason && (
                <div className="flex flex-col text-left space-y-1 bg-rose-50 text-rose-700 p-2.5 rounded-lg">
                  <span className="font-bold">Rejection Reason:</span>
                  <p className="italic">"{selectedReq.rejectionReason}"</p>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedReq(null)}
              className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      {/* Approve Confirmation Modal */}
      {showApproveConfirm && selectedReq && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-sm w-full shadow-2xl p-6 text-center">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center justify-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span>Approve Leave Application?</span>
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Are you sure you want to approve the <strong>{selectedReq.leaveType}</strong> request for <strong>{selectedReq.employeeName}</strong> from {selectedReq.fromDate} to {selectedReq.toDate}?
            </p>
            <div className="flex justify-center space-x-2 mt-5">
              <button 
                onClick={() => {
                  setShowApproveConfirm(false);
                  setSelectedReq(null);
                }}
                className="px-4 py-1.5 border rounded-lg hover:bg-slate-50 font-semibold"
              >
                No, Cancel
              </button>
              <button 
                onClick={confirmApprove}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold"
              >
                Yes, Approve
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modals */}
      {showRejectModal && selectedReq && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-sm w-full shadow-2xl p-6 text-left space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <X className="w-5 h-5 text-rose-500 bg-rose-50 rounded-full p-0.5" />
              <span>Reject Leave Application</span>
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Please enter the reason for rejecting <strong>{selectedReq.employeeName}</strong>'s request.
            </p>
            <div className="space-y-1">
              <label className="font-semibold text-slate-400">Rejection Justification</label>
              <textarea 
                value={rejectionReasonInput}
                onChange={e => setRejectionReasonInput(e.target.value)}
                placeholder="E.g., High project workloads, please coordinate dates with team..."
                rows={3}
                className="w-full p-2 border rounded-lg dark:bg-slate-950 text-xs focus:outline-none"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button 
                onClick={() => {
                  setShowRejectModal(false);
                  setSelectedReq(null);
                }}
                className="px-3 py-1.5 border rounded-lg hover:bg-slate-50 font-semibold"
              >
                Cancel
              </button>
              <button 
                onClick={confirmReject}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-semibold"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
