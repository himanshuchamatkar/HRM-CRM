'use client';

import React, { useState } from 'react';
import { useDemo, PREDEFINED_ROUTES } from '../../context/DemoContext';
import { Map, Play, Pause, RotateCcw, Compass, MapPin, Navigation, Clock, Shield } from 'lucide-react';

export default function GPSTracker() {
  const { 
    gpsInfo, gpsSimulationActive, startGPSSimulation, pauseGPSSimulation, resetGPSSimulation,
    officeLocations, customers
  } = useDemo();

  const [activeRepId, setActiveRepId] = useState<string>('EMP001'); // Default highlight to Amit

  const activeRepInfo = gpsInfo[activeRepId];

  // Helper to map geographic coordinates to clean grid percentages for the SVG map
  // Nagpur coordinates baseline: Lat 21.1458, Lng 79.0882
  // Wardha coordinates baseline: Lat 20.7453, Lng 78.6022
  const mapCoordsToPercent = (coords: [number, number]): { x: number, y: number } => {
    const [lat, lng] = coords;
    // Standard bounding box Nagpur + Wardha regional map
    const minLat = 20.5;
    const maxLat = 21.3;
    const minLng = 78.4;
    const maxLng = 79.3;

    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = 100 - (((lat - minLat) / (maxLat - minLat)) * 100); // Invert Y for screen drawing
    return { x: Math.min(95, Math.max(5, x)), y: Math.min(95, Math.max(5, y)) };
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
            <Navigation className="w-6 h-6 text-indigo-500 animate-pulse" />
            <span>Live Field Telemetry & GPS Tracker</span>
          </h2>
          <p className="text-slate-400 dark:text-slate-500">
            Monitor field operations check-ins, employee telemetry, and travel distances.
          </p>
        </div>

        {/* Local Map control buttons */}
        <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 border rounded-xl p-1.5 shadow-xs">
          {gpsSimulationActive ? (
            <button
              onClick={pauseGPSSimulation}
              className="flex items-center space-x-1 px-3 py-1.5 bg-amber-500/20 text-amber-600 hover:bg-amber-500/30 rounded-lg font-bold"
            >
              <Pause className="w-3.5 h-3.5" />
              <span>Pause Tracking</span>
            </button>
          ) : (
            <button
              onClick={startGPSSimulation}
              className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-sm"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Start Tracking</span>
            </button>
          )}
          <button
            onClick={resetGPSSimulation}
            className="p-1.5 rounded-lg hover:bg-slate-50 border text-slate-400"
            title="Reset positions"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Telemetry SVG Map */}
        <div className="lg:col-span-2 p-4 bg-slate-950 rounded-3xl border border-slate-900 shadow-2xl relative flex items-center justify-center min-h-[450px]">
          {/* Cyber grid layout */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:30px_30px] opacity-25" />
          
          <svg className="w-full h-full absolute inset-0 select-none">
            {/* Draw geofences boundaries (Mumbai, Nagpur, Wardha) */}
            {officeLocations.map((loc, idx) => {
              const pt = mapCoordsToPercent(loc.coords);
              return (
                <g key={idx} className="opacity-45">
                  <circle 
                    cx={`${pt.x}%`} 
                    cy={`${pt.y}%`} 
                    r={loc.name.includes("Mumbai") ? "22" : "32"} 
                    className="fill-indigo-500/5 stroke-indigo-500/30 stroke-dash-2 animate-pulse-slow" 
                  />
                  <text 
                    x={`${pt.x}%`} 
                    y={`${pt.y + 7}%`} 
                    textAnchor="middle" 
                    className="fill-indigo-400 font-bold text-[8px] font-mono tracking-wider uppercase"
                  >
                    {loc.name.split(' ')[0]} HQ
                  </text>
                </g>
              );
            })}

            {/* Draw customer destination dots */}
            {customers.slice(0, 4).map((c, idx) => {
              // Mock geo mapping for customer offices
              const mockCoords: [number, number] = idx === 0 ? [21.1390, 79.0488] : idx === 1 ? [21.1465, 79.0888] : idx === 2 ? [20.7580, 78.6180] : [21.1275, 79.0125];
              const pt = mapCoordsToPercent(mockCoords);
              return (
                <g key={idx}>
                  <circle cx={`${pt.x}%`} cy={`${pt.y}%`} r="4.5" className="fill-rose-500/20 stroke-rose-500 stroke-1.5" />
                  <text x={`${pt.x}%`} y={`${pt.y - 1.8}%`} textAnchor="middle" className="fill-slate-400 text-[8px] font-mono">
                    {c.company.split(' ')[0]}
                  </text>
                </g>
              );
            })}

            {/* Draw active polylines of routes */}
            {Object.keys(PREDEFINED_ROUTES).map(empId => {
              const routePts = PREDEFINED_ROUTES[empId].map(coords => {
                const pt = mapCoordsToPercent(coords);
                return `${pt.x},${pt.y}`;
              }).join(' ');

              const isHighlighted = activeRepId === empId;

              return (
                <polyline
                  key={empId}
                  points={routePts}
                  className={`fill-none transition-all ${
                    isHighlighted 
                      ? 'stroke-indigo-500 stroke-[2] opacity-80' 
                      : 'stroke-slate-800 stroke-[1] opacity-35'
                  }`}
                />
              );
            })}

            {/* Render moving employees markers */}
            {Object.keys(gpsInfo).map(empId => {
              const tracking = gpsInfo[empId];
              const pt = mapCoordsToPercent(tracking.currentLocation);
              const isSelected = activeRepId === empId;

              return (
                <g 
                  key={empId} 
                  className="cursor-pointer"
                  onClick={() => setActiveRepId(empId)}
                >
                  {/* Pulse circle */}
                  {tracking.isActive && (
                    <circle 
                      cx={`${pt.x}%`} 
                      cy={`${pt.y}%`} 
                      r="16" 
                      className="fill-indigo-500/10 stroke-indigo-500/40 stroke-0.5 animate-ping" 
                    />
                  )}
                  {/* Core dot */}
                  <circle 
                    cx={`${pt.x}%`} 
                    cy={`${pt.y}%`} 
                    r="6.5" 
                    className={`stroke-white stroke-1.5 transition-all ${
                      isSelected 
                        ? 'fill-indigo-500 r-[8.5] shadow-lg' 
                        : tracking.isActive 
                        ? 'fill-indigo-400' 
                        : 'fill-slate-600'
                    }`} 
                  />
                  {/* Name banner */}
                  <text 
                    x={`${pt.x}%`} 
                    y={`${pt.y - 9}%`} 
                    textAnchor="middle" 
                    className={`font-bold text-[9px] font-mono tracking-wide ${
                      isSelected ? 'fill-white' : 'fill-slate-400'
                    }`}
                  >
                    {tracking.employeeName.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Watermark indicators on map */}
          <div className="absolute bottom-2 left-3 text-[9px] font-mono text-slate-500 flex items-center space-x-2">
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-indigo-500 mr-1" /> Active Agent</span>
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-slate-600 mr-1" /> Offline</span>
            <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-rose-500/20 border border-rose-500 mr-1" /> Customer</span>
          </div>

          <div className="absolute top-3 right-3 px-3 py-1 rounded bg-slate-900/90 border border-slate-800 text-white font-mono text-[9px] font-semibold">
            Telemetry Feed: ACTIVE • ZOOM 1.0X
          </div>
        </div>

        {/* Right: Selected Employee Details & Actions */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Field Executive Telemetry</h3>

          {/* Employee switch buttons */}
          <div className="flex space-x-1.5 border-b dark:border-slate-800 pb-2.5">
            {Object.keys(gpsInfo).map(empId => {
              const selected = activeRepId === empId;
              return (
                <button
                  key={empId}
                  onClick={() => setActiveRepId(empId)}
                  className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold ${
                    selected 
                      ? 'bg-indigo-600 border-indigo-600 text-white' 
                      : 'bg-white text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {gpsInfo[empId].employeeName.split(' ')[0]}
                </button>
              );
            })}
          </div>

          {/* Executive info profile card */}
          {activeRepInfo ? (
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex justify-between items-start border-b dark:border-slate-800 pb-3">
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs">{activeRepInfo.employeeName}</h4>
                  <p className="text-[10px] text-slate-400">{activeRepInfo.employeeId} • Field Executive</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                  activeRepInfo.isActive 
                    ? 'bg-emerald-50 text-emerald-600 animate-pulse' 
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                }`}>
                  {activeRepInfo.isActive ? "ONLINE TRACKING" : "OFFLINE"}
                </span>
              </div>

              {/* Stats loops */}
              <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-600 dark:text-slate-400">
                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase text-slate-400">Activity State</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                    <Compass className="w-4 h-4 text-indigo-500 animate-spin-slow" />
                    <span>{activeRepInfo.currentActivity}</span>
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase text-slate-400">Distance Logged</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                    <Navigation className="w-4 h-4 text-emerald-500" />
                    <span>{activeRepInfo.todayDistance} km</span>
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase text-slate-400">Duration Active</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span>{activeRepInfo.todayDuration}</span>
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold uppercase text-slate-400">Visits Completed</span>
                  <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    <span>{activeRepInfo.todayVisitsCount} / 3</span>
                  </p>
                </div>
              </div>

              {/* Coordinates box */}
              <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/60 rounded-xl text-left space-y-1 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                <p><strong>CURRENT LAT:</strong> {activeRepInfo.currentLocation[0].toFixed(6)}</p>
                <p><strong>CURRENT LNG:</strong> {activeRepInfo.currentLocation[1].toFixed(6)}</p>
                <p><strong>LAST SYNC:</strong> {activeRepInfo.lastUpdated}</p>
              </div>

              {/* tip */}
              <div className="flex items-center space-x-2 text-[10px] text-slate-400 p-2 border rounded-xl">
                <Shield className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>GPS coordinates verify geo-fencing requirements. When checking in, coordinates must reside within office/client zones.</span>
              </div>
            </div>
          ) : (
            <div className="p-4 text-center text-slate-400">
              Select an agent to see live metrics.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
