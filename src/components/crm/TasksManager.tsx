'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Task } from '../../types';
import { Plus, CheckSquare, X, ShieldAlert, ArrowRight, UserPlus } from 'lucide-react';

const COLUMNS: Task['status'][] = ['To Do', 'In Progress', 'Completed'];

export default function TasksManager() {
  const { tasks, addTask, updateTaskStatus, employees } = useDemo();

  // Local modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Form fields
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formEmpId, setFormEmpId] = useState('EMP001');
  const [formPriority, setFormPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [formDue, setFormDue] = useState('');

  const handleOpenAddModal = () => {
    setFormTitle('');
    setFormDesc('');
    setFormEmpId('EMP001');
    setFormPriority('Medium');
    setFormDue(new Date().toISOString().split('T')[0]);
    setShowAddModal(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle) return;

    addTask({
      title: formTitle,
      description: formDesc,
      assignedEmployeeId: formEmpId,
      assignedEmployeeName: employees.find(e => e.id === formEmpId)?.name || 'Unassigned',
      dueDate: formDue,
      priority: formPriority
    });

    setShowAddModal(false);
  };

  // Drag and drop
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStatus: Task['status']) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    updateTaskStatus(taskId, targetStatus);
  };

  const moveTaskNext = (id: string, currentStatus: Task['status']) => {
    const idx = COLUMNS.indexOf(currentStatus);
    const nextIdx = Math.min(COLUMNS.length - 1, idx + 1);
    updateTaskStatus(id, COLUMNS[nextIdx]);
  };

  const moveTaskPrev = (id: string, currentStatus: Task['status']) => {
    const idx = COLUMNS.indexOf(currentStatus);
    const prevIdx = Math.max(0, idx - 1);
    updateTaskStatus(id, COLUMNS[prevIdx]);
  };

  return (
    <div className="p-6 space-y-6 text-xs text-left">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bold">Tasks Kanban Board</h2>
          <p className="text-slate-400 dark:text-slate-500">Dispatch operations, review team progression, and monitor check lists on the interactive task board.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 select-none min-h-[500px]">
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col);
          let colBorder = "border-slate-200 bg-slate-50 dark:bg-slate-900";
          if (col === 'Completed') colBorder = "border-emerald-100 bg-emerald-50/20 dark:bg-emerald-950/10";

          return (
            <div
              key={col}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col)}
              className={`p-4 rounded-2xl border ${colBorder} flex flex-col min-h-[450px]`}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b pb-2 mb-4">
                <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">{col}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-[10px]">
                  {colTasks.length}
                </span>
              </div>

              {/* Tasks List */}
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[420px] pr-0.5 scrollbar-thin">
                {colTasks.map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => setSelectedTask(task)}
                    className="p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-slate-500 rounded-xl shadow-xs hover:shadow transition-all cursor-grab active:cursor-grabbing space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs leading-snug">{task.title}</h4>
                      <span className={`px-1.5 py-0.2 rounded font-bold text-[8.5px] ${
                        task.priority === 'High' ? 'bg-rose-50 text-rose-600' : task.priority === 'Medium' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-600'
                      }`}>{task.priority}</span>
                    </div>

                    <p className="text-slate-500 leading-relaxed text-[11px] line-clamp-2">{task.description}</p>

                    <div className="flex items-center justify-between border-t dark:border-slate-700 pt-2.5 text-[9px] text-slate-400">
                      <span>Owner: {task.assignedEmployeeName.split(' ')[0]}</span>
                      
                      {/* Controls */}
                      <div className="flex space-x-1" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => moveTaskPrev(task.id, task.status)}
                          disabled={task.status === 'To Do'}
                          className="px-1 py-0.5 bg-slate-50 hover:bg-slate-100 border rounded font-black disabled:opacity-25"
                        >
                          &lt;
                        </button>
                        <button
                          onClick={() => moveTaskNext(task.id, task.status)}
                          disabled={task.status === 'Completed'}
                          className="px-1 py-0.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100 rounded font-black disabled:opacity-25"
                        >
                          &gt;
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Task detail modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full shadow-2xl p-6 relative text-left">
            <button 
              onClick={() => setSelectedTask(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <CheckSquare className="w-5 h-5 text-indigo-500" />
              <span>Operations Task Detail</span>
            </h3>

            <div className="mt-4 space-y-3.5 border-t border-b dark:border-slate-800 py-4">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Title:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{selectedTask.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Assigned Rep:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedTask.assignedEmployeeName} ({selectedTask.assignedEmployeeId})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Due Date:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{selectedTask.dueDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Priority:</span>
                <span className="font-bold text-rose-600">{selectedTask.priority}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Column Status:</span>
                <span className="font-bold text-indigo-600 uppercase">{selectedTask.status}</span>
              </div>
              <div className="flex flex-col space-y-1 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg">
                <span className="text-slate-400 font-semibold">Description details:</span>
                <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">"{selectedTask.description}"</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedTask(null)}
              className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center"
            >
              Close Task Details
            </button>
          </div>
        </div>
      )}

      {/* Add Task Modal */}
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
              <CheckSquare className="w-5 h-5 text-indigo-500" />
              <span>Dispatch Operations Task</span>
            </h3>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-3.5 text-left">
              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Task Title *</label>
                <input 
                  type="text" 
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="E.g. Mail commercial pricing offer"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Task Description</label>
                <textarea 
                  value={formDesc}
                  onChange={e => setFormDesc(e.target.value)}
                  placeholder="E.g. Detailed breakdown of travel counts..."
                  rows={2}
                  className="w-full p-2 border rounded-lg dark:bg-slate-950 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-400">Assign Rota Staff</label>
                <select
                  value={formEmpId}
                  onChange={e => setFormEmpId(e.target.value)}
                  className="w-full p-2.5 border rounded-lg bg-white dark:bg-slate-950 cursor-pointer text-slate-600"
                >
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Priority Level</label>
                  <select
                    value={formPriority}
                    onChange={e => setFormPriority(e.target.value as any)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-400">Due Date</label>
                  <input 
                    type="date" 
                    value={formDue}
                    onChange={e => setFormDue(e.target.value)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950 text-slate-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-center mt-2"
              >
                Dispatch Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
