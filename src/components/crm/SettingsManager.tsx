'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Settings, Shield, Sliders, CheckSquare, Bell, Landmark, User, X, Check, Save } from 'lucide-react';

export default function SettingsManager() {
  const { officeLocations, updateOfficeLocation } = useDemo();
  const [activeTab, setActiveTab] = useState<'company' | 'hr' | 'crm' | 'security'>('company');

  // Form states company
  const [companyName, setCompanyName] = useState('OmniSync Logistics Pvt Ltd');
  const [companyHQ, setCompanyHQ] = useState('IT Park, Nagpur');
  const [logoPreview, setLogoPreview] = useState('🏢');

  // Toast
  const [showToast, setShowToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-900 text-white shadow-2xl animate-bounce">
          <Check className="w-4 h-4 text-emerald-400 bg-emerald-100 p-0.5 rounded-full" />
          <span className="text-xs font-semibold">Settings saved successfully.</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bold">System Settings</h2>
        <p className="text-slate-400 dark:text-slate-500">Configure company metadata, HR rosters parameters, sales pipeline configurations, and access controls.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left: Tab options */}
        <div className="lg:col-span-1 space-y-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 shadow-sm select-none">
          {[
            { id: 'company', label: 'Company Profile', icon: Landmark },
            { id: 'hr', label: 'HR & Leaves Config', icon: Sliders },
            { id: 'crm', label: 'CRM & Pipelines', icon: CheckSquare },
            { id: 'security', label: 'Access Control & Logs', icon: Shield }
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg font-medium text-xs transition-colors ${
                  isSelected 
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Contents */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 min-h-[400px]">
          
          <form onSubmit={handleSave} className="space-y-6 text-left">
            
            {activeTab === 'company' && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-800 dark:text-slate-200 border-b pb-2 text-sm uppercase tracking-wide">Company details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-400">Registered Name</label>
                    <input 
                      type="text" 
                      value={companyName} 
                      onChange={e => setCompanyName(e.target.value)}
                      className="w-full p-2 border rounded-lg dark:bg-slate-950" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-400">Corporate HQ Address</label>
                    <input 
                      type="text" 
                      value={companyHQ} 
                      onChange={e => setCompanyHQ(e.target.value)}
                      className="w-full p-2 border rounded-lg dark:bg-slate-950" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-slate-700 dark:text-slate-300">Office Coordinates (Active Gps Loops)</h4>
                  <div className="space-y-2">
                    {officeLocations.map((loc, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 border rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-500">
                        <span><strong>{loc.name}</strong></span>
                        <span>Coords: [{loc.coords[0]}, {loc.coords[1]}]</span>
                        <span>Radius: {loc.radius}m</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'hr' && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-800 dark:text-slate-200 border-b pb-2 text-sm uppercase tracking-wide">HR parameters</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-400">Leaves Auto-Reset Cycle</label>
                    <select className="w-full p-2 border rounded-lg dark:bg-slate-950 text-slate-500">
                      <option>Annually (Calendar Year)</option>
                      <option>Fiscal Year Reset (Apr-Mar)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-400">Default Working Hours / Day</label>
                    <input type="text" defaultValue="08 Hours 30 Mins" className="w-full p-2 border rounded-lg dark:bg-slate-950" />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-bold text-slate-700 dark:text-slate-300">Leave Entitlements balances</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 border rounded-lg">
                      <p className="font-semibold text-slate-400">Casual Leave (CL)</p>
                      <p className="text-sm font-bold mt-1">12 days / year</p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <p className="font-semibold text-slate-400">Sick Leave (SL)</p>
                      <p className="text-sm font-bold mt-1">10 days / year</p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <p className="font-semibold text-slate-400">Earned Leave (EL)</p>
                      <p className="text-sm font-bold mt-1">15 days / year</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'crm' && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-800 dark:text-slate-200 border-b pb-2 text-sm uppercase tracking-wide">Sales pipeline stages</h3>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400 mb-1.5 block">Configured Sales pipeline stages</label>
                  <div className="flex flex-wrap gap-1.5">
                    {["New", "Contacted", "Qualified", "Proposal", "Negotiation", "Won", "Lost"].map(stage => (
                      <span key={stage} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-850 font-bold">{stage}</span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-400">Lead Sources Options</label>
                    <input type="text" defaultValue="Website, Referral, LinkedIn, Cold Call, Event" className="w-full p-2 border rounded-lg dark:bg-slate-950" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-400">Default Currency Symbol</label>
                    <input type="text" defaultValue="INR (₹)" className="w-full p-2 border rounded-lg dark:bg-slate-950" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-800 dark:text-slate-200 border-b pb-2 text-sm uppercase tracking-wide">Security & Audit logs</h3>
                <div className="p-4 bg-slate-50 dark:bg-slate-900 border rounded-xl space-y-1 text-slate-500 font-mono text-[10px]">
                  <p><strong>[SYSTEM LOG]</strong> Aug 08 12:06:12: Session initialized for user admin@demo.com</p>
                  <p><strong>[DATABASE]</strong> SQLite simulated on LocalStorage. File size: 2.4MB / 10MB</p>
                  <p><strong>[GEO-FENCE]</strong> GPS boundary checks passed for checks logs</p>
                  <p><strong>[ENCRYPTION]</strong> SSL simulated connection active (HTTPS Demo mode)</p>
                </div>
              </div>
            )}

            {/* Form Save Action */}
            <div className="border-t dark:border-slate-800 pt-4 flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold flex items-center space-x-1.5 shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>Save System Settings</span>
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
