'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { MapPin, Shield, Edit2, Check, X, Sliders, Globe } from 'lucide-react';

export default function OfficeLocations() {
  const { officeLocations, updateOfficeLocation } = useDemo();
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Edit fields
  const [editName, setEditName] = useState('');
  const [editRadius, setEditRadius] = useState('');
  const [editStatus, setEditStatus] = useState(true);

  // Select which office is rendered on the mock coordinate preview map
  const [selectedOfficeIdx, setSelectedOfficeIdx] = useState(1); // Default to Nagpur

  const handleEditClick = (idx: number) => {
    const loc = officeLocations[idx];
    setEditingIndex(idx);
    setEditName(loc.name);
    setEditRadius(String(loc.radius));
    setEditStatus(loc.isActive);
  };

  const handleSave = (idx: number) => {
    if (!editName || isNaN(Number(editRadius))) {
      alert("Please provide a valid name and numerical radius.");
      return;
    }
    updateOfficeLocation(idx, {
      name: editName,
      radius: Number(editRadius),
      isActive: editStatus
    });
    setEditingIndex(null);
  };

  const activeOffice = officeLocations[selectedOfficeIdx];

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Office Geo-Fencing Registry</h2>
        <p className="text-slate-400 dark:text-slate-500">Configure corporate geofences to control employee mobile app Check-In verification parameters.</p>
      </div>

      {/* Main Grid: Settings on Left, Interactive Visual Map on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Office Locations List & Edit */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Configured Fences</h3>
          
          <div className="space-y-3">
            {officeLocations.map((loc, idx) => {
              const isEditing = editingIndex === idx;
              const isSelected = selectedOfficeIdx === idx;

              return (
                <div 
                  key={idx}
                  onClick={() => !isEditing && setSelectedOfficeIdx(idx)}
                  className={`p-4 border rounded-2xl bg-white dark:bg-slate-900 transition-all shadow-sm ${
                    isSelected && !isEditing 
                      ? 'border-indigo-500 ring-2 ring-indigo-500/10' 
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  } ${!isEditing ? 'cursor-pointer' : ''}`}
                >
                  {isEditing ? (
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="font-semibold text-slate-400">Office Branch Name</label>
                        <input 
                          type="text" 
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                          className="w-full p-2 border rounded-lg dark:bg-slate-950 font-bold"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-400">Fence Radius (meters)</label>
                          <input 
                            type="number" 
                            value={editRadius}
                            onChange={e => setEditRadius(e.target.value)}
                            className="w-full p-2 border rounded-lg dark:bg-slate-950"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-400">Status</label>
                          <select 
                            value={editStatus ? 'Active' : 'Inactive'}
                            onChange={e => setEditStatus(e.target.value === 'Active')}
                            className="w-full p-2 border rounded-lg dark:bg-slate-950"
                          >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end space-x-2 pt-1">
                        <button 
                          onClick={() => setEditingIndex(null)}
                          className="p-1.5 border rounded-lg hover:bg-slate-50 text-slate-400"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleSave(idx)}
                          className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2.5 rounded-xl ${loc.isActive ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500' : 'bg-slate-50 text-slate-400'}`}>
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 dark:text-slate-100">{loc.name}</h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            Coords: [{loc.coords[0].toFixed(4)}, {loc.coords[1].toFixed(4)}] • Radius: {loc.radius}m
                          </p>
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold mt-2 ${
                            loc.isActive 
                              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' 
                              : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                          }`}>
                            {loc.isActive ? "Active Fence" : "Deactivated"}
                          </span>
                        </div>
                      </div>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditClick(idx);
                        }}
                        className="p-1.5 rounded-lg border hover:bg-slate-50 text-slate-400 hover:text-slate-700"
                        title="Configure parameters"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Map preview with SVG */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-[450px]">
          <div>
            <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
              <Globe className="w-4.5 h-4.5" />
              <span>Geofencing Boundary Preview</span>
            </div>
            <p className="text-slate-400">Telemetry rendering for branch: <strong className="text-slate-700 dark:text-slate-200">{activeOffice?.name}</strong></p>
          </div>

          {/* SVG boundary rendering */}
          <div className="flex-1 my-4 bg-slate-50 dark:bg-slate-950 rounded-xl relative flex items-center justify-center border border-slate-100 dark:border-slate-800 overflow-hidden">
            {/* telemetry coordinates grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />
            
            {/* Center target fence circle */}
            <div 
              className={`rounded-full border border-indigo-400/40 bg-indigo-500/10 flex items-center justify-center relative transition-all ${
                activeOffice?.isActive ? 'scale-100' : 'opacity-20'
              }`}
              style={{
                width: `${Math.min(260, Math.max(120, (activeOffice?.radius || 150) * 0.95))}px`,
                height: `${Math.min(260, Math.max(120, (activeOffice?.radius || 150) * 0.95))}px`
              }}
            >
              {/* Radius line */}
              <div className="absolute h-0.5 border-t border-dashed border-indigo-500/80 top-1/2 left-1/2 origin-left w-1/2 flex items-center justify-end">
                <span className="bg-slate-900/90 text-white rounded text-[8px] px-1 py-0.2 -translate-y-2 translate-x-1.5 font-semibold">
                  {activeOffice?.radius}m
                </span>
              </div>
              {/* Centered marker */}
              <div className="w-3.5 h-3.5 bg-indigo-600 border-2 border-white rounded-full shadow z-10" />
            </div>

            {/* Simulated office building symbol */}
            <div className="absolute text-[10px] font-bold text-slate-400 bg-white/90 dark:bg-slate-900/90 border rounded px-2 py-0.5 shadow-sm translate-y-8 select-none">
              🏢 {activeOffice?.name} HQ
            </div>

            {/* Coordinates label */}
            <div className="absolute top-2 left-2 px-2 py-1 rounded bg-slate-900/80 text-white text-[9px] font-bold font-mono">
              GPS REF: {activeOffice?.coords[0].toFixed(6)}N, {activeOffice?.coords[1].toFixed(6)}E
            </div>
            
            {/* Status indicator in map */}
            <div className="absolute top-2 right-2 flex items-center space-x-1.5 bg-slate-900/80 text-white rounded px-2.5 py-1 text-[9px] font-bold">
              <span className={`w-1.5 h-1.5 rounded-full ${activeOffice?.isActive ? 'bg-emerald-400 animate-ping' : 'bg-slate-400'}`} />
              <span>{activeOffice?.isActive ? "ACTIVE FENCE" : "DISABLED"}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-[10px] text-slate-400 p-2 bg-slate-50 dark:bg-slate-800/40 border rounded-xl">
            <Shield className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>This geofence will validate check-ins on the Employee Mobile App. When Amit checks in, he must be inside this boundary.</span>
          </div>
        </div>

      </div>
    </div>
  );
}
