'use client';

import React, { useState } from 'react';
import { PerformanceKPI } from '../../types';
import { INITIAL_PERFORMANCE } from '../../data/mockEmployees';
import { Award, CheckCircle2, TrendingUp, Sparkles, Star } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function PerformanceManager() {
  const [appraisalList, setAppraisalList] = useState<PerformanceKPI[]>(INITIAL_PERFORMANCE);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const currentKPI = appraisalList[selectedIdx];

  // Map Recharts data for the selected employee's goals
  const chartData = currentKPI?.goals.map(goal => ({
    name: goal.title.slice(0, 15),
    Achievement: goal.achievement,
    Target: 100
  })) || [];

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Performance Management</h2>
        <p className="text-slate-400 dark:text-slate-500">Review employee Q3 appraisals, track target goals, and read team feedback reviews.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Appraised Employees List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Appraisal Pool</h3>
          <div className="space-y-2">
            {appraisalList.map((item, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <div
                  key={item.employeeId}
                  onClick={() => setSelectedIdx(idx)}
                  className={`p-4 border rounded-2xl bg-white dark:bg-slate-900 cursor-pointer transition-all shadow-sm ${
                    isSelected 
                      ? 'border-indigo-500 ring-2 ring-indigo-500/10' 
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center font-bold text-indigo-600">
                        {item.employeeName[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200">{item.employeeName}</h4>
                        <p className="text-[10px] text-slate-400">Score: {item.score} / 5.0</p>
                      </div>
                    </div>
                    <div className="flex items-center text-amber-500 space-x-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span className="font-bold text-slate-700 dark:text-slate-300">{item.score}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Goals Graph & Appraisals */}
        <div className="lg:col-span-2 space-y-6">
          {currentKPI ? (
            <div className="grid grid-cols-1 gap-6">
              
              {/* Appraisals stats */}
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center space-x-3 border-b dark:border-slate-800 pb-3">
                  <Award className="w-8 h-8 text-amber-500" />
                  <div>
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">{currentKPI.employeeName}</h3>
                    <p className="text-[10px] text-slate-400">Appraisal Review Ledger</p>
                  </div>
                </div>
                <div className="space-y-2 text-slate-600 dark:text-slate-300">
                  <p><strong>Appraised Score:</strong> {currentKPI.score} / 5.0</p>
                  <p className="p-3 bg-slate-50 dark:bg-slate-950 border rounded-xl leading-relaxed italic">
                    "{currentKPI.feedback}"
                  </p>
                </div>
              </div>

              {/* Goals charts */}
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4">Goal Achievements (%)</h3>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                      <Bar dataKey="Achievement" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={25} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          ) : (
            <div className="p-8 text-center text-slate-400">
              Select an employee to view performance metrics.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
