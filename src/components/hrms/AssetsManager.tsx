'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Asset } from '../../types';
import { Archive, Laptop, Edit3, CheckCircle, AlertTriangle, UserPlus, RefreshCw, X } from 'lucide-react';

export default function AssetsManager() {
  const { assets, employees, updateEmployee } = useDemo();
  
  // Local state for demo asset list modification
  const [assetList, setAssetList] = useState<Asset[]>(assets);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [selectedEmpId, setSelectedEmpId] = useState('');

  const handleAssignClick = (asset: Asset) => {
    setSelectedAsset(asset);
    setSelectedEmpId('');
    setShowAssignModal(true);
  };

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAsset || !selectedEmpId) return;

    const empName = employees.find(e => e.id === selectedEmpId)?.name || 'Unknown';
    
    // Update local asset list
    setAssetList(prev => prev.map(a => {
      if (a.id === selectedAsset.id) {
        return {
          ...a,
          assignedEmployeeId: selectedEmpId,
          assignedEmployeeName: empName,
          status: 'Assigned' as const
        };
      }
      return a;
    }));

    setShowAssignModal(false);
    setSelectedAsset(null);
  };

  const handleReturn = (assetId: string) => {
    setAssetList(prev => prev.map(a => {
      if (a.id === assetId) {
        return {
          ...a,
          assignedEmployeeId: null,
          assignedEmployeeName: null,
          status: 'Available' as const
        };
      }
      return a;
    }));
  };

  // Summaries
  const totalAssets = assetList.length;
  const assignedCount = assetList.filter(a => a.status === 'Assigned').length;
  const availableCount = assetList.filter(a => a.status === 'Available').length;
  const maintenanceCount = assetList.filter(a => a.status === 'Maintenance').length;

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Asset Management Inventory</h2>
        <p className="text-slate-400 dark:text-slate-500">Track and allocate corporate devices, laptops, tablets, and network hardware among employees.</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Asset Devices", value: totalAssets, bg: "bg-slate-50 border-slate-100 text-slate-700" },
          { label: "Assigned Devices", value: assignedCount, bg: "bg-indigo-50 border-indigo-100 text-indigo-700" },
          { label: "Available in Pool", value: availableCount, bg: "bg-emerald-50 border-emerald-100 text-emerald-700" },
          { label: "Under Maintenance", value: maintenanceCount, bg: "bg-rose-50 border-rose-100 text-rose-700" }
        ].map((item, idx) => (
          <div key={idx} className={`p-4 rounded-xl border ${item.bg}`}>
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">{item.label}</p>
            <p className="text-2xl font-black mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-4.5 px-6">Asset ID</th>
                <th className="py-4.5 px-4">Device Name</th>
                <th className="py-4.5 px-4">Category</th>
                <th className="py-4.5 px-4">Serial Number</th>
                <th className="py-4.5 px-4">Assigned To</th>
                <th className="py-4.5 px-4">Physical Condition</th>
                <th className="py-4.5 px-4">Status</th>
                <th className="py-4.5 px-6 text-right">Roster Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-600 dark:text-slate-300">
              {assetList.map((asset) => (
                <tr key={asset.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                  <td className="py-4 px-6 font-mono font-bold text-indigo-600">{asset.id}</td>
                  <td className="py-4 px-4 font-semibold text-slate-800 dark:text-slate-200">{asset.name}</td>
                  <td className="py-4 px-4 text-slate-500 font-medium">{asset.type}</td>
                  <td className="py-4 px-4 font-mono">{asset.serialNumber}</td>
                  <td className="py-4 px-4 font-semibold">
                    {asset.assignedEmployeeName ? (
                      <span className="text-slate-700 dark:text-slate-300">{asset.assignedEmployeeName}</span>
                    ) : (
                      <span className="text-slate-400 italic">Unassigned Pool</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <span className="flex items-center space-x-1">
                      {asset.condition === 'Excellent' || asset.condition === 'Good' ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                      )}
                      <span>{asset.condition}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      asset.status === 'Assigned' 
                        ? 'bg-indigo-50 text-indigo-600' 
                        : asset.status === 'Available'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-rose-50 text-rose-600'
                    }`}>{asset.status}</span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    {asset.status === 'Available' ? (
                      <button 
                        onClick={() => handleAssignClick(asset)}
                        className="px-2.5 py-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-[10px] font-bold inline-flex items-center space-x-1"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Assign Device</span>
                      </button>
                    ) : asset.status === 'Assigned' ? (
                      <button 
                        onClick={() => handleReturn(asset.id)}
                        className="px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 text-[10px] font-bold inline-flex items-center space-x-1"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Return Pool</span>
                      </button>
                    ) : (
                      <span className="text-slate-400 italic">Maintenance Only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Asset Modal */}
      {showAssignModal && selectedAsset && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative">
            <button 
              onClick={() => setShowAssignModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <Archive className="w-5 h-5 text-indigo-500" />
              <span>Allocate Hardware Device</span>
            </h3>

            <div className="mt-3.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border text-slate-600 dark:text-slate-400">
              <p><strong>Device:</strong> {selectedAsset.name}</p>
              <p><strong>Serial No:</strong> {selectedAsset.serialNumber}</p>
            </div>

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
                Allocate Device
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
