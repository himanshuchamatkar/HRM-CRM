'use client';

import React, { useState } from 'react';
import { OnboardingChecklist } from '../../types';
import { INITIAL_ONBOARDING } from '../../data/mockEmployees';
import { ClipboardCheck, Sparkles, CheckSquare, Square, CheckCircle2, User } from 'lucide-react';

export default function OnboardingManager() {
  const [onboardingList, setOnboardingList] = useState<OnboardingChecklist[]>(INITIAL_ONBOARDING);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const toggleTask = (checklistIdx: number, taskId: string) => {
    setOnboardingList(prev => prev.map((item, idx) => {
      if (idx === checklistIdx) {
        const updatedTasks = item.tasks.map(t => 
          t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        // Recalculate progress percentage
        const completedCount = updatedTasks.filter(t => t.completed).length;
        const progress = Math.round((completedCount / updatedTasks.length) * 100);
        return {
          ...item,
          tasks: updatedTasks,
          progress
        };
      }
      return item;
    }));
  };

  const currentChecklist = onboardingList[selectedIdx];

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Employee Onboarding Hub</h2>
        <p className="text-slate-400 dark:text-slate-500">Track and manage onboarding procedures, bank credentials, and hardware handouts for fresh recruits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Active Onboarding Employee List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Active Recruits</h3>
          <div className="space-y-2">
            {onboardingList.map((item, idx) => {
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
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-indigo-600">
                        {item.employeeName[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200">{item.employeeName}</h4>
                        <p className="text-[10px] text-slate-400">{item.department} • {item.employeeId}</p>
                      </div>
                    </div>
                    <span className="font-bold text-indigo-600">{item.progress}%</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-indigo-600" style={{ width: `${item.progress}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Onboarding Checklist Tasks */}
        <div className="lg:col-span-2">
          {currentChecklist ? (
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-[450px]">
              <div>
                <div className="flex items-center justify-between border-b pb-3 mb-4">
                  <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
                    <ClipboardCheck className="w-5 h-5" />
                    <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">Onboarding Checklist</h3>
                  </div>
                  <span className="font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-0.5 rounded text-[10px]">
                    {currentChecklist.progress === 100 ? "Ready to Deploy" : `${currentChecklist.progress}% Completed`}
                  </span>
                </div>

                {/* Tasks List */}
                <div className="space-y-2.5 overflow-y-auto max-h-[280px] pr-1">
                  {currentChecklist.tasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(selectedIdx, task.id)}
                      className={`flex items-center space-x-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800/10 cursor-pointer transition-all ${
                        task.completed ? 'opacity-70' : ''
                      }`}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 bg-emerald-100/50 dark:bg-emerald-950/30 rounded-full" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-slate-300 dark:border-slate-600 rounded-full" />
                      )}
                      <span className={`font-semibold text-slate-700 dark:text-slate-300 ${
                        task.completed ? 'line-through text-slate-400' : ''
                      }`}>
                        {task.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer details */}
              <div className="flex items-center space-x-2 p-3 bg-slate-50 dark:bg-slate-800/40 border rounded-xl">
                <Sparkles className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  Checking off onboarding items automatically logs audit activity feeds and informs the employee's reporting manager.
                </span>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400">
              Select an employee from the list to manage their onboarding checklist.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
