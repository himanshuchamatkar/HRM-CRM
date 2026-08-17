'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Payroll } from '../../types';
import { CreditCard, Landmark, Check, Eye, HelpCircle, Loader2, Sparkles, X, Printer, Download } from 'lucide-react';

export default function PayrollManager() {
  const { payroll, generatePayroll, employees } = useDemo();

  const [processing, setProcessing] = useState(false);
  const [selectedSlip, setSelectedSlip] = useState<Payroll | null>(null);

  // Compute summary stats
  const totalPayrollAmt = payroll.reduce((sum, p) => sum + p.netSalary, 0);
  const processedAmt = payroll.filter(p => p.status === 'Processed').reduce((sum, p) => sum + p.netSalary, 0);
  const pendingAmt = payroll.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.netSalary, 0);
  
  const processedCount = payroll.filter(p => p.status === 'Processed').length;
  const pendingCount = payroll.filter(p => p.status === 'Pending').length;

  const handleGenerate = () => {
    setProcessing(true);
    // Simulate generation loop
    setTimeout(() => {
      generatePayroll();
      setProcessing(false);
    }, 2500);
  };

  // Find bank info from employee list
  const getEmployeeBank = (empId: string) => {
    const emp = employees.find(e => e.id === empId);
    return emp ? { bank: emp.bankName, account: emp.accountNo, ifsc: emp.ifsc } : { bank: "HDFC Bank", account: "5010041234567", ifsc: "HDFC0000012" };
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Payroll processing</h2>
          <p className="text-slate-400 dark:text-slate-500">Run monthly salary processing cycles, add overtime bonuses, and generate employee salary slips.</p>
        </div>
        
        {pendingCount > 0 && (
          <button
            onClick={handleGenerate}
            disabled={processing}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md shadow-indigo-100 dark:shadow-none transition-all disabled:opacity-75"
          >
            {processing ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                <span>Running batch...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4.5 h-4.5" />
                <span>Generate Payroll ({pendingCount} pending)</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Roster overview stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Salaries Batch", value: `₹${totalPayrollAmt.toLocaleString()}`, bg: "bg-slate-50 border-slate-100 text-slate-700" },
          { label: "Processed Amount", value: `₹${processedAmt.toLocaleString()}`, bg: "bg-emerald-50 border-emerald-100 text-emerald-700", sub: `${processedCount} paid` },
          { label: "Pending Processing", value: `₹${pendingAmt.toLocaleString()}`, bg: "bg-amber-50 border-amber-100 text-amber-700", sub: `${pendingCount} open` },
          { label: "Allowances & Bonus", value: "₹45,500", bg: "bg-indigo-50 border-indigo-100 text-indigo-700" }
        ].map((item, idx) => (
          <div key={idx} className={`p-4 rounded-xl border ${item.bg}`}>
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">{item.label}</p>
            <p className="text-2xl font-black mt-1">{item.value}</p>
            {item.sub && <p className="text-[9px] mt-1 font-semibold opacity-75">{item.sub}</p>}
          </div>
        ))}
      </div>

      {/* Roster Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4.5 px-6">Employee</th>
                <th className="py-4.5 px-4">Basic Salary</th>
                <th className="py-4.5 px-4">Allowances</th>
                <th className="py-4.5 px-4">Deductions</th>
                <th className="py-4.5 px-4">Overtime (Hrs)</th>
                <th className="py-4.5 px-4">Net Payout</th>
                <th className="py-4.5 px-4">Status</th>
                <th className="py-4.5 px-6 text-right">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-300">
              {payroll.map((pay) => (
                <tr key={pay.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                  <td className="py-4 px-6 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center font-bold text-indigo-600">
                      {pay.employeeName[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{pay.employeeName}</p>
                      <p className="text-[10px] text-slate-400">{pay.employeeId}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-700 dark:text-slate-300">₹{pay.basicSalary.toLocaleString()}</td>
                  <td className="py-4 px-4 text-emerald-600 font-medium">+₹{pay.allowances.toLocaleString()}</td>
                  <td className="py-4 px-4 text-rose-600 font-medium">-₹{pay.deductions.toLocaleString()}</td>
                  <td className="py-4 px-4 text-indigo-600 font-medium">+{pay.overtime > 0 ? `₹${pay.overtime.toLocaleString()}` : '-'}</td>
                  <td className="py-4 px-4 font-black text-slate-800 dark:text-slate-100">₹{pay.netSalary.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      pay.status === 'Processed' 
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' 
                        : 'bg-amber-50 text-amber-600 dark:bg-amber-950/20'
                    }`}>
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => setSelectedSlip(pay)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center space-x-1 ml-auto"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="text-[10px] font-semibold">View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salary Slip Modal */}
      {selectedSlip && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setSelectedSlip(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header info */}
            <div className="flex justify-between items-start border-b dark:border-slate-800 pb-4 mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">OMNISYNC LOGISTICS PVT LTD</h3>
                <p className="text-[10px] text-slate-400">Plot 12, IT Park Road, Laxmi Nagar, Nagpur - 440022</p>
                <span className="mt-2 inline-block px-2.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-bold text-[9px] uppercase">
                  Salary Pay Slip • August 2026
                </span>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-500">Transaction Receipt</p>
                <p className="text-slate-400 text-[10px] mt-0.5">Ref: SLP-AUG26-{selectedSlip.employeeId}</p>
              </div>
            </div>

            {/* Employee Bank Info */}
            <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl mb-4 border text-[11px] text-slate-600 dark:text-slate-400">
              <div className="space-y-1">
                <p><strong>Employee Name:</strong> {selectedSlip.employeeName}</p>
                <p><strong>Employee ID:</strong> {selectedSlip.employeeId}</p>
                <p><strong>Payout Cycle:</strong> 01-Aug-2026 to 31-Aug-2026</p>
              </div>
              <div className="space-y-1">
                {(() => {
                  const b = getEmployeeBank(selectedSlip.employeeId);
                  return (
                    <>
                      <p><strong>Bank Name:</strong> {b.bank}</p>
                      <p><strong>Account Number:</strong> {b.account}</p>
                      <p><strong>IFSC Code:</strong> {b.ifsc}</p>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Earnings / Deductions breakdown */}
            <div className="grid grid-cols-2 gap-6 text-[11px]">
              <div>
                <h4 className="font-bold text-slate-700 dark:text-slate-300 border-b pb-1 mb-2 uppercase">Earnings</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Basic Salary</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">₹{selectedSlip.basicSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">HRA & Allowances</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">₹{selectedSlip.allowances.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Overtime Bonus</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">₹{selectedSlip.overtime.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2 font-bold text-slate-800 dark:text-slate-100">
                    <span>Gross Earnings</span>
                    <span>₹{(selectedSlip.basicSalary + selectedSlip.allowances + selectedSlip.overtime).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-700 dark:text-slate-300 border-b pb-1 mb-2 uppercase">Deductions</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Provident Fund (PF)</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">₹1,200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Professional Tax (PT)</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">₹200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Other Deductions</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">₹{Math.max(0, selectedSlip.deductions - 1400).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2 font-bold text-rose-600">
                    <span>Total Deductions</span>
                    <span>-₹{selectedSlip.deductions.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Total Net Payout banner */}
            <div className="mt-5 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-indigo-600 dark:text-indigo-400">Total Net Salary Payout</p>
                <p className="text-[9px] text-slate-400 mt-0.5">Paid via bank transaction transfer</p>
              </div>
              <p className="text-2xl font-black text-indigo-700 dark:text-indigo-300">₹{selectedSlip.netSalary.toLocaleString()}</p>
            </div>

            {/* Actions: Download / Print */}
            <div className="flex space-x-2 justify-end mt-6 text-xs">
              <button 
                onClick={() => alert("Simulated print slip")}
                className="px-4 py-2 border rounded-lg hover:bg-slate-50 font-semibold flex items-center space-x-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Print Slip</span>
              </button>
              <button 
                onClick={() => alert("Mock PDF generated and downloaded.")}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold flex items-center space-x-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
