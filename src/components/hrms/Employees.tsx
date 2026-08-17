'use client';

import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Employee, Attendance, LeaveRequest, Payroll, Expense, Task, Visit, EmployeeDocument, Asset } from '../../types';
import { 
  Plus, Search, Filter, Edit3, Trash2, User, Phone, Mail, MapPin, 
  Briefcase, Calendar, Shield, CreditCard, ChevronLeft, Eye, FileText, CheckCircle2,
  XCircle, Clock, Award, Activity, Laptop, Upload, Download, Trash, Check, X
} from 'lucide-react';

interface EmployeesProps {
  initialFilter?: string;
}

export default function Employees({ initialFilter = '' }: EmployeesProps) {
  const { 
    employees, attendance, leaveRequests, payroll, expenses, tasks, visits, assets,
    addEmployee, updateEmployee, deleteEmployee 
  } = useDemo();

  // Navigation state: 'list' | 'detail'
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [selectedEmpId, setSelectedEmpId] = useState<string | null>(null);

  // Tab state inside detail view
  const [detailTab, setDetailTab] = useState<'overview' | 'attendance' | 'leave' | 'payroll' | 'expenses' | 'tasks' | 'visits' | 'documents' | 'performance' | 'assets'>('overview');

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [empToDelete, setEmpToDelete] = useState<string | null>(null);
  
  // Edit mode
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEmpId, setEditingEmpId] = useState<string | null>(null);

  // Form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formDept, setFormDept] = useState<'Sales' | 'HR' | 'Finance' | 'IT' | 'Operations'>('Sales');
  const [formDesig, setFormDesig] = useState('');
  const [formSalary, setFormSalary] = useState('');
  const [formRole, setFormRole] = useState<'Super Admin' | 'HR Manager' | 'Finance Manager' | 'Sales Manager' | 'Employee'>('Employee');
  const [formAddress, setFormAddress] = useState('');
  const [formEmergency, setFormEmergency] = useState('');
  const [formBank, setFormBank] = useState('');
  const [formAccount, setFormAccount] = useState('');
  const [formIfsc, setFormIfsc] = useState('');

  // Local document state for demo
  const [documentsList, setDocumentsList] = useState<EmployeeDocument[]>([
    { id: "DOC001", employeeId: "EMP001", category: "Identity", name: "Aadhaar_Card_Amit.pdf", uploadDate: "2024-03-16", size: "1.2 MB" },
    { id: "DOC002", employeeId: "EMP001", category: "Employment", name: "Offer_Letter_OmniSync.pdf", uploadDate: "2024-03-15", size: "2.4 MB" },
    { id: "DOC003", employeeId: "EMP001", category: "Salary", name: "Payslip_July_2026.pdf", uploadDate: "2026-08-01", size: "340 KB" },
    { id: "DOC004", employeeId: "EMP002", category: "Identity", name: "Pan_Card_Vikram.pdf", uploadDate: "2022-01-11", size: "850 KB" }
  ]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenAddModal = () => {
    setIsEditMode(false);
    setEditingEmpId(null);
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormDept('Sales');
    setFormDesig('');
    setFormSalary('35000');
    setFormRole('Employee');
    setFormAddress('');
    setFormEmergency('');
    setFormBank('HDFC Bank');
    setFormAccount('');
    setFormIfsc('');
    setShowAddModal(true);
  };

  const handleOpenEditModal = (emp: Employee) => {
    setIsEditMode(true);
    setEditingEmpId(emp.id);
    setFormName(emp.name);
    setFormEmail(emp.email);
    setFormPhone(emp.phone);
    setFormDept(emp.department);
    setFormDesig(emp.designation);
    setFormSalary(String(emp.salary));
    setFormRole(emp.role);
    setFormAddress(emp.address);
    setFormEmergency(emp.emergencyContact);
    setFormBank(emp.bankName);
    setFormAccount(emp.accountNo);
    setFormIfsc(emp.ifsc);
    setShowAddModal(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formPhone || !formDesig) {
      alert("Please fill in all required fields.");
      return;
    }

    const empData = {
      name: formName,
      email: formEmail,
      phone: formPhone,
      photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120", // generic avatar
      department: formDept,
      designation: formDesig,
      joiningDate: new Date().toISOString().split('T')[0],
      manager: "Ananya Deshmukh (Super Admin)",
      status: "Active" as const,
      salary: Number(formSalary) || 30000,
      role: formRole,
      address: formAddress || "Nagpur corporate branch office local area",
      emergencyContact: formEmergency || "Family Contact - +91 99999 99999",
      bankName: formBank,
      accountNo: formAccount || "50100456128892",
      ifsc: formIfsc || "HDFC0000012"
    };

    if (isEditMode && editingEmpId) {
      updateEmployee(editingEmpId, empData);
      showToast(`Employee ${formName} updated successfully.`);
    } else {
      addEmployee(empData);
      showToast(`New employee ${formName} added successfully.`);
    }
    setShowAddModal(false);
  };

  const handleDeleteClick = (id: string) => {
    setEmpToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (empToDelete) {
      const name = employees.find(e => e.id === empToDelete)?.name || '';
      deleteEmployee(empToDelete);
      showToast(`Employee ${name} deleted successfully.`);
      setShowDeleteModal(false);
      setEmpToDelete(null);
    }
  };

  // Filter logic
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          emp.designation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = deptFilter ? emp.department === deptFilter : true;
    const matchesStatus = statusFilter ? emp.status === statusFilter : true;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const selectedEmployee = employees.find(e => e.id === selectedEmpId);

  // Detail tab contents calculations
  const empAttendance = attendance.filter(a => a.employeeId === selectedEmpId);
  const empLeave = leaveRequests.filter(l => l.employeeId === selectedEmpId);
  const empPayroll = payroll.filter(p => p.employeeId === selectedEmpId);
  const empExpenses = expenses.filter(e => e.employeeId === selectedEmpId);
  const empTasks = tasks.filter(t => t.assignedEmployeeId === selectedEmpId);
  const empVisits = visits.filter(v => v.employeeId === selectedEmpId);
  const empAssets = assets.filter(a => a.assignedEmployeeId === selectedEmpId);
  const empDocs = documentsList.filter(d => d.employeeId === selectedEmpId);

  // Document upload mock
  const [uploadCategory, setUploadCategory] = useState<'Identity' | 'Employment' | 'Education' | 'Salary' | 'Certificates' | 'Other'>('Identity');
  const [fileName, setFileName] = useState('');

  const handleFileUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName || !selectedEmpId) return;

    const newDoc: EmployeeDocument = {
      id: `DOC${Math.floor(Math.random() * 100000)}`,
      employeeId: selectedEmpId,
      category: uploadCategory,
      name: fileName.replace(/C:\\fakepath\\/i, ''),
      uploadDate: new Date().toISOString().split('T')[0],
      size: "820 KB"
    };

    setDocumentsList([newDoc, ...documentsList]);
    setFileName('');
    showToast("Document uploaded successfully.");
  };

  const handleDocDelete = (docId: string) => {
    setDocumentsList(documentsList.filter(d => d.id !== docId));
    showToast("Document deleted successfully.");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {viewMode === 'list' ? (
        <>
          {/* Header & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Employee Directory</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500">Manage all staff profiles, departments, and onboarding stages.</p>
            </div>
            <button 
              onClick={handleOpenAddModal}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md shadow-indigo-200 dark:shadow-none transition-all self-start sm:self-center"
            >
              <Plus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
          </div>

          {/* Search, Filter Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search name, ID, or job title..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-200 focus:outline-indigo-500 transition-colors"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
              <select
                value={deptFilter}
                onChange={e => setDeptFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-600 dark:text-slate-400 focus:outline-indigo-500 transition-colors cursor-pointer appearance-none"
              >
                <option value="">All Departments</option>
                <option value="Sales">Sales</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="IT">IT</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div className="relative">
              <Activity className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400" />
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs text-slate-600 dark:text-slate-400 focus:outline-indigo-500 transition-colors cursor-pointer appearance-none"
              >
                <option value="">All Statuses</option>
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>

          {/* Directory Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                    <th className="py-4.5 px-6">Employee</th>
                    <th className="py-4.5 px-4">Department</th>
                    <th className="py-4.5 px-4">Designation</th>
                    <th className="py-4.5 px-4">Status</th>
                    <th className="py-4.5 px-4">Manager</th>
                    <th className="py-4.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400 dark:text-slate-500">
                        No employees found matching the filters.
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((emp) => (
                      <tr 
                        key={emp.id} 
                        className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all cursor-pointer group"
                        onClick={() => {
                          setSelectedEmpId(emp.id);
                          setViewMode('detail');
                        }}
                      >
                        <td className="py-4 px-6 flex items-center space-x-3">
                          <img 
                            src={emp.photo} 
                            alt={emp.name} 
                            className="w-9 h-9 rounded-full object-cover border border-slate-100 dark:border-slate-800"
                          />
                          <div>
                            <p className="font-semibold text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                              {emp.name}
                            </p>
                            <p className="text-[10px] text-slate-400">{emp.id} • {emp.email}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-medium text-slate-600 dark:text-slate-400">
                          {emp.department}
                        </td>
                        <td className="py-4 px-4 text-slate-500 dark:text-slate-400 font-medium">
                          {emp.designation}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            emp.status === 'Active' 
                              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400' 
                              : emp.status === 'On Leave'
                              ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400'
                              : 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400'
                          }`}>
                            {emp.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-500 dark:text-slate-500">
                          {emp.manager.split(' (')[0]}
                        </td>
                        <td className="py-4 px-6 text-right space-x-2" onClick={e => e.stopPropagation()}>
                          <button 
                            onClick={() => {
                              setSelectedEmpId(emp.id);
                              setViewMode('detail');
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            title="View Profile 360"
                          >
                            <Eye className="w-4.5 h-4.5" />
                          </button>
                          <button 
                            onClick={() => handleOpenEditModal(emp)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            title="Edit Details"
                          >
                            <Edit3 className="w-4.5 h-4.5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteClick(emp.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Employee 360 Detail View */
        selectedEmployee && (
          <div className="space-y-6">
            {/* Header: Back btn + Name */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setViewMode('list')}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Employee Profile 360</span>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{selectedEmployee.name}</h2>
              </div>
            </div>

            {/* Profile Overview Card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6">
              <img 
                src={selectedEmployee.photo} 
                alt={selectedEmployee.name} 
                className="w-24 h-24 rounded-full object-cover border-4 border-slate-50 dark:border-slate-800 shadow"
              />
              <div className="flex-1 text-center md:text-left space-y-2">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{selectedEmployee.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
                    {selectedEmployee.id}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Briefcase className="w-4 h-4 text-slate-400" />
                    <span>{selectedEmployee.designation} • {selectedEmployee.department}</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>Joined {selectedEmployee.joiningDate}</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="truncate">Manager: {selectedEmployee.manager.split(' (')[0]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Tab Menu */}
            <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-t-2xl px-4 overflow-x-auto select-none">
              <div className="flex space-x-6 h-12">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'attendance', label: 'Attendance' },
                  { id: 'leave', label: 'Leave balance' },
                  { id: 'payroll', label: 'Payroll logs' },
                  { id: 'expenses', label: 'Expenses' },
                  { id: 'tasks', label: 'Tasks' },
                  { id: 'visits', label: 'Client visits' },
                  { id: 'documents', label: 'Documents' },
                  { id: 'performance', label: 'Performance' },
                  { id: 'assets', label: 'Assets' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setDetailTab(tab.id as any)}
                    className={`h-full flex items-center text-xs font-semibold px-1 relative transition-colors ${
                      detailTab === tab.id 
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400' 
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Contents Frame */}
            <div className="p-6 rounded-b-2xl bg-white dark:bg-slate-900 border border-t-0 border-slate-200 dark:border-slate-800 shadow-sm min-h-[300px]">
              
              {/* Tab 1: Overview */}
              {detailTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700 dark:text-slate-300">
                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b pb-2">Contact Details</h4>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4.5 h-4.5 text-slate-400" />
                      <span>{selectedEmployee.email}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4.5 h-4.5 text-slate-400" />
                      <span>{selectedEmployee.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4.5 h-4.5 text-slate-400" />
                      <span>{selectedEmployee.address}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 border-b pb-2">Financial & Emergency</h4>
                    <div className="flex items-center space-x-3">
                      <Shield className="w-4.5 h-4.5 text-slate-400" />
                      <span>Emergency Contact: {selectedEmployee.emergencyContact}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CreditCard className="w-4.5 h-4.5 text-slate-400" />
                      <span>Bank: {selectedEmployee.bankName} • A/C: {selectedEmployee.accountNo}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Briefcase className="w-4.5 h-4.5 text-slate-400" />
                      <span>IFSC Code: {selectedEmployee.ifsc}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Attendance */}
              {detailTab === 'attendance' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Check-In / Out History</h4>
                  {empAttendance.length === 0 ? (
                    <p className="text-xs text-slate-400">No attendance entries recorded for this employee.</p>
                  ) : (
                    <div className="border rounded-xl overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-900 border-b text-slate-400 font-semibold">
                            <th className="p-3">Date</th>
                            <th className="p-3">Check In</th>
                            <th className="p-3">Check Out</th>
                            <th className="p-3">Location</th>
                            <th className="p-3">Hours</th>
                            <th className="p-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y text-slate-600 dark:text-slate-300">
                          {empAttendance.map(att => (
                            <tr key={att.id} className="hover:bg-slate-50/50">
                              <td className="p-3 font-medium">{att.date}</td>
                              <td className="p-3">{att.checkIn || '-'}</td>
                              <td className="p-3">{att.checkOut || 'Active'}</td>
                              <td className="p-3">{att.location}</td>
                              <td className="p-3">{att.workingHours || '-'}</td>
                              <td className="p-3">
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                  att.status === 'Present' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' : 'bg-amber-50 text-amber-600'
                                }`}>
                                  {att.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Leave Balance */}
              {detailTab === 'leave' && (
                <div className="space-y-6">
                  {/* Balance Cards */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { type: "Casual Leave", total: 12, used: 4, avail: 8, bg: "bg-indigo-50 border-indigo-100" },
                      { type: "Sick Leave", total: 8, used: 2, avail: 6, bg: "bg-emerald-50 border-emerald-100" },
                      { type: "Earned Leave", total: 15, used: 3, avail: 12, bg: "bg-amber-50 border-amber-100" }
                    ].map((lv, idx) => (
                      <div key={idx} className={`p-4 rounded-xl border ${lv.bg} text-slate-800`}>
                        <h5 className="text-[10px] font-bold text-slate-400 uppercase">{lv.type}</h5>
                        <p className="text-2xl font-bold mt-1">{lv.avail} <span className="text-xs font-normal text-slate-500">days avail</span></p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Used: {lv.used} / Total: {lv.total}</p>
                      </div>
                    ))}
                  </div>

                  {/* History */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Leave Applications</h4>
                    {empLeave.length === 0 ? (
                      <p className="text-xs text-slate-400">No leave requests filed.</p>
                    ) : (
                      <div className="border rounded-xl overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-slate-50 dark:bg-slate-900 border-b text-slate-400 font-semibold">
                              <th className="p-3">Leave Type</th>
                              <th className="p-3">Duration</th>
                              <th className="p-3">Reason</th>
                              <th className="p-3">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y text-slate-600 dark:text-slate-300">
                            {empLeave.map(req => (
                              <tr key={req.id} className="hover:bg-slate-50/50">
                                <td className="p-3 font-semibold">{req.leaveType}</td>
                                <td className="p-3">{req.fromDate} to {req.toDate}</td>
                                <td className="p-3 text-slate-500 max-w-[200px] truncate">{req.reason}</td>
                                <td className="p-3">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    req.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : req.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                                  }`}>{req.status}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 4: Payroll */}
              {detailTab === 'payroll' && (
                <div className="space-y-6">
                  {/* Salary Structure */}
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 border rounded-xl grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">Basic Salary</p>
                      <p className="text-lg font-bold text-slate-700 dark:text-slate-200 mt-0.5">₹{selectedEmployee.salary - 5000}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">Allowances</p>
                      <p className="text-lg font-bold text-emerald-600 mt-0.5">+₹4,000</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-semibold">Deductions</p>
                      <p className="text-lg font-bold text-rose-600 mt-0.5">-₹2,000</p>
                    </div>
                    <div className="border-l dark:border-slate-800">
                      <p className="text-[10px] text-indigo-500 uppercase font-bold">Net Salary</p>
                      <p className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-0.5">₹{selectedEmployee.salary}</p>
                    </div>
                  </div>

                  {/* Salary History slips */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Salary Slips Vault</h4>
                    {empPayroll.length === 0 ? (
                      <p className="text-xs text-slate-400">No payroll cycles executed for this employee.</p>
                    ) : (
                      <div className="space-y-2">
                        {empPayroll.map(pay => (
                          <div key={pay.id} className="flex items-center justify-between p-3 border rounded-xl bg-white dark:bg-slate-800/40 hover:border-indigo-100 transition-all text-xs">
                            <div className="flex items-center space-x-3">
                              <FileText className="w-5 h-5 text-slate-400" />
                              <div>
                                <p className="font-semibold text-slate-700 dark:text-slate-300">{pay.month} {pay.year}</p>
                                <p className="text-[10px] text-slate-400">Net payout: ₹{pay.netSalary}</p>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 text-[10px] font-bold">
                              Paid
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 5: Expenses */}
              {detailTab === 'expenses' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Expense Claims</h4>
                  {empExpenses.length === 0 ? (
                    <p className="text-xs text-slate-400">No expense claims filed.</p>
                  ) : (
                    <div className="space-y-2">
                      {empExpenses.map(exp => (
                        <div key={exp.id} className="flex items-center justify-between p-4 border rounded-xl text-xs">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <p className="font-semibold text-slate-700 dark:text-slate-300">{exp.category}</p>
                              <span className="text-[10px] text-slate-400">{exp.date}</span>
                            </div>
                            <p className="text-slate-500 text-[11px] leading-relaxed">{exp.description}</p>
                          </div>
                          <div className="text-right space-y-1">
                            <p className="font-bold text-slate-800 dark:text-slate-100">₹{exp.amount}</p>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              exp.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : exp.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                            }`}>{exp.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 6: Tasks */}
              {detailTab === 'tasks' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Assigned Tasks</h4>
                  {empTasks.length === 0 ? (
                    <p className="text-xs text-slate-400">No tasks currently assigned.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {empTasks.map(task => (
                        <div key={task.id} className="p-4 border rounded-xl space-y-3 bg-slate-50/50 dark:bg-slate-900/30 text-xs">
                          <div className="flex justify-between items-start">
                            <h5 className="font-semibold text-slate-800 dark:text-slate-200">{task.title}</h5>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              task.priority === 'High' ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'
                            }`}>{task.priority}</span>
                          </div>
                          <p className="text-slate-500 text-[11px] leading-relaxed">{task.description}</p>
                          <div className="flex items-center justify-between border-t dark:border-slate-800 pt-2 text-[10px] text-slate-400">
                            <span>Due: {task.dueDate}</span>
                            <span className="font-bold text-indigo-600">{task.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 7: Visits */}
              {detailTab === 'visits' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Customer Field Visits</h4>
                  {empVisits.length === 0 ? (
                    <p className="text-xs text-slate-400">No client visits allocated for this agent.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {empVisits.map(visit => (
                        <div key={visit.id} className="p-4 border rounded-xl flex items-center justify-between text-xs hover:border-slate-300 transition-colors">
                          <div className="space-y-1">
                            <p className="font-bold text-slate-800 dark:text-slate-200">{visit.customerName}</p>
                            <div className="flex items-center space-x-3 text-slate-500 text-[11px]">
                              <span>{visit.date} at {visit.time}</span>
                              <span>•</span>
                              <span>{visit.location}</span>
                            </div>
                            {visit.notes && <p className="text-[10px] text-indigo-500 font-medium">Notes: "{visit.notes}"</p>}
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            visit.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                          }`}>{visit.status}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 8: Documents */}
              {detailTab === 'documents' && (
                <div className="space-y-6">
                  {/* Upload Form */}
                  <form onSubmit={handleFileUpload} className="flex flex-col sm:flex-row gap-3 items-end p-4 border border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50">
                    <div className="flex-1 w-full text-left space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Select category</label>
                      <select 
                        value={uploadCategory}
                        onChange={e => setUploadCategory(e.target.value as any)}
                        className="w-full p-2 border rounded-lg bg-white dark:bg-slate-950 text-xs text-slate-600 focus:outline-none"
                      >
                        <option value="Identity">Identity Document</option>
                        <option value="Employment">Employment Contract</option>
                        <option value="Education">Education Degrees</option>
                        <option value="Salary">Salary Slips</option>
                        <option value="Certificates">Certificates</option>
                      </select>
                    </div>

                    <div className="flex-[2] w-full text-left space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">File upload (Demo)</label>
                      <input 
                        type="text" 
                        placeholder="Type file name (e.g. passport.pdf)" 
                        value={fileName}
                        onChange={e => setFileName(e.target.value)}
                        className="w-full p-2 border rounded-lg bg-white dark:bg-slate-950 text-xs text-slate-800 focus:outline-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 self-end"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Upload</span>
                    </button>
                  </form>

                  {/* Documents List */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Employee Documents Repository</h4>
                    {empDocs.length === 0 ? (
                      <p className="text-xs text-slate-400">No documents uploaded.</p>
                    ) : (
                      <div className="space-y-2">
                        {empDocs.map(doc => (
                          <div key={doc.id} className="flex items-center justify-between p-3 border rounded-xl bg-white dark:bg-slate-800/20 text-xs hover:border-slate-300 transition-colors">
                            <div className="flex items-center space-x-3">
                              <FileText className="w-5 h-5 text-indigo-500" />
                              <div>
                                <p className="font-semibold text-slate-700 dark:text-slate-300">{doc.name}</p>
                                <p className="text-[10px] text-slate-400">{doc.category} • Uploaded {doc.uploadDate} • {doc.size}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button 
                                onClick={() => showToast(`Mock download triggered: ${doc.name}`)}
                                className="p-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-indigo-600"
                                title="Download"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDocDelete(doc.id)}
                                className="p-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-rose-600"
                                title="Delete"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 9: Performance */}
              {detailTab === 'performance' && (
                <div className="space-y-6">
                  {/* KPI summary */}
                  <div className="p-4 border rounded-xl flex items-center space-x-4 bg-slate-50 dark:bg-slate-900/50">
                    <Award className="w-10 h-10 text-amber-500" />
                    <div>
                      <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200">Performance KPI Appraisal Score</h5>
                      <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">4.5 <span className="text-xs font-semibold text-slate-400">/ 5.0 (Appraised)</span></p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Manager feedback: "Consistently hits targets and excels in outdoor visits."</p>
                    </div>
                  </div>

                  {/* Goal Lists */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Goal Achievements</h4>
                    {[
                      { title: "Q3 Sales Target", target: "₹15 Lakhs", ach: 88, color: "bg-indigo-600" },
                      { title: "Customer Visits Target", target: "80 Visits", ach: 92, color: "bg-emerald-600" },
                      { title: "Lead Conversion Rate", target: "25%", ach: 80, color: "bg-amber-600" }
                    ].map((g, idx) => (
                      <div key={idx} className="space-y-1.5 text-xs">
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-700 dark:text-slate-300">{g.title} ({g.target})</span>
                          <span className="text-indigo-600">{g.ach}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full ${g.color}`} style={{ width: `${g.ach}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 10: Assets */}
              {detailTab === 'assets' && (
                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider">Hardware Assets Allocated</h4>
                  {empAssets.length === 0 ? (
                    <p className="text-xs text-slate-400">No hardware assets registered under this user.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {empAssets.map(asset => (
                        <div key={asset.id} className="p-4 border rounded-xl flex items-center space-x-3 bg-slate-50/50 dark:bg-slate-900/30 text-xs">
                          <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500">
                            <Laptop className="w-5 h-5" />
                          </div>
                          <div>
                            <h5 className="font-semibold text-slate-800 dark:text-slate-200">{asset.name}</h5>
                            <p className="text-[10px] text-slate-400">SN: {asset.serialNumber} • Condition: {asset.condition}</p>
                            <span className="text-[10px] text-emerald-600 font-bold mt-1 block">{asset.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        )
      )}

      {/* Add/Edit Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl p-6 relative">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-4">
              {isEditMode ? `Edit Employee - ${editingEmpId}` : "Add New Employee"}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Full Name *</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={e => setFormName(e.target.value)}
                    placeholder="E.g., Neha Sharma"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Email Address *</label>
                  <input 
                    type="email" 
                    value={formEmail}
                    onChange={e => setFormEmail(e.target.value)}
                    placeholder="E.g., neha.s@demo.com"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Phone Number *</label>
                  <input 
                    type="text" 
                    value={formPhone}
                    onChange={e => setFormPhone(e.target.value)}
                    placeholder="E.g., +91 99988 88776"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Job Title / Designation *</label>
                  <input 
                    type="text" 
                    value={formDesig}
                    onChange={e => setFormDesig(e.target.value)}
                    placeholder="E.g., Marketing Analyst"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Department</label>
                  <select 
                    value={formDept}
                    onChange={e => setFormDept(e.target.value as any)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  >
                    <option value="Sales">Sales</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="IT">IT</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">System Role</label>
                  <select 
                    value={formRole}
                    onChange={e => setFormRole(e.target.value as any)}
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  >
                    <option value="Employee">Employee</option>
                    <option value="HR Manager">HR Manager</option>
                    <option value="Finance Manager">Finance Manager</option>
                    <option value="Sales Manager">Sales Manager</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-500">Basic Salary (₹)</label>
                  <input 
                    type="number" 
                    value={formSalary}
                    onChange={e => setFormSalary(e.target.value)}
                    placeholder="35000"
                    className="w-full p-2 border rounded-lg dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Residential Address</label>
                <input 
                  type="text" 
                  value={formAddress}
                  onChange={e => setFormAddress(e.target.value)}
                  placeholder="Street details, Nagpur"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Emergency Contact (Name & Number)</label>
                <input 
                  type="text" 
                  value={formEmergency}
                  onChange={e => setFormEmergency(e.target.value)}
                  placeholder="E.g. Ramesh Sharma (Father) - +91 90000 00000"
                  className="w-full p-2 border rounded-lg dark:bg-slate-950"
                />
              </div>

              <div className="border-t pt-3 space-y-3">
                <h4 className="font-bold text-slate-700 dark:text-slate-300">Bank Account Details (Roster & Payout)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500 font-medium">Bank Name</label>
                    <input 
                      type="text" 
                      value={formBank} 
                      onChange={e => setFormBank(e.target.value)}
                      className="w-full p-2 border rounded-lg dark:bg-slate-950" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500 font-medium">Account Number</label>
                    <input 
                      type="text" 
                      value={formAccount} 
                      onChange={e => setFormAccount(e.target.value)}
                      className="w-full p-2 border rounded-lg dark:bg-slate-950" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-500 font-medium">IFSC Code</label>
                    <input 
                      type="text" 
                      value={formIfsc} 
                      onChange={e => setFormIfsc(e.target.value)}
                      className="w-full p-2 border rounded-lg dark:bg-slate-950" 
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-slate-50 font-semibold"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold"
                >
                  {isEditMode ? "Save Changes" : "Create Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-sm w-full shadow-2xl p-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
              <Trash2 className="w-5 h-5 text-rose-500" />
              <span>Confirm Delete</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Are you sure you want to delete this employee? This action is permanent and will remove their HRMS profile from the system.
            </p>
            <div className="flex justify-end space-x-2 mt-4 text-xs">
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="px-3 py-1.5 border rounded-lg hover:bg-slate-50 font-semibold"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-semibold"
              >
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
