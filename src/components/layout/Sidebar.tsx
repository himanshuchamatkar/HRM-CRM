'use client';

import React from 'react';
import { useDemo } from '../../context/DemoContext';
import { 
  LayoutDashboard, Users, Calendar, Compass, FileSpreadsheet, CreditCard, 
  Archive, FileText, UserPlus, ClipboardList, TrendingUp, DollarSign,
  TrendingDown, Map, Video, CheckSquare, BarChart3, Megaphone, Settings,
  MapPin, HelpCircle
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { userRole } = useDemo();

  // Navigation schema based on role
  const getNavItems = () => {
    const allItems = [
      // HRMS
      { id: 'hrms-dashboard', label: 'HR Dashboard', icon: LayoutDashboard, roles: ['Super Admin', 'HR Manager', 'Finance Manager'] },
      { id: 'employees', label: 'Employees', icon: Users, roles: ['Super Admin', 'HR Manager', 'Finance Manager'] },
      { id: 'attendance', label: 'Attendance', icon: Calendar, roles: ['Super Admin', 'HR Manager'] },
      { id: 'leave', label: 'Leave Requests', icon: Compass, roles: ['Super Admin', 'HR Manager'] },
      { id: 'shifts', label: 'Shifts & Rosters', icon: ClipboardList, roles: ['Super Admin', 'HR Manager'] },
      { id: 'payroll', label: 'Payroll processing', icon: CreditCard, roles: ['Super Admin', 'Finance Manager'] },
      { id: 'expenses', label: 'Expenses claims', icon: DollarSign, roles: ['Super Admin', 'Finance Manager'] },
      { id: 'assets', label: 'Asset inventory', icon: Archive, roles: ['Super Admin', 'HR Manager'] },
      { id: 'documents', label: 'Document vault', icon: FileText, roles: ['Super Admin', 'HR Manager'] },
      { id: 'recruitment', label: 'Recruitment pipeline', icon: UserPlus, roles: ['Super Admin', 'HR Manager'] },
      { id: 'onboarding', label: 'Employee onboarding', icon: ClipboardList, roles: ['Super Admin', 'HR Manager'] },
      { id: 'performance', label: 'Performance stats', icon: TrendingUp, roles: ['Super Admin', 'HR Manager'] },
      
      // CRM
      { id: 'crm-dashboard', label: 'CRM Dashboard', icon: LayoutDashboard, roles: ['Super Admin', 'Sales Manager'] },
      { id: 'leads', label: 'Leads & Pipeline', icon: FileSpreadsheet, roles: ['Super Admin', 'Sales Manager'] },
      { id: 'customers', label: 'Customer 360', icon: Users, roles: ['Super Admin', 'Sales Manager'] },
      { id: 'visits', label: 'Field visits', icon: MapPin, roles: ['Super Admin', 'Sales Manager'] },
      { id: 'gps', label: 'Live GPS track', icon: Map, roles: ['Super Admin', 'Sales Manager'] },
      { id: 'meetings', label: 'Meetings board', icon: Video, roles: ['Super Admin', 'Sales Manager'] },
      { id: 'tasks', label: 'Tasks Kanban', icon: CheckSquare, roles: ['Super Admin', 'Sales Manager'] },
      
      // Shared
      { id: 'announcements', label: 'Announcements', icon: Megaphone, roles: ['Super Admin', 'HR Manager', 'Sales Manager'] },
      { id: 'reports', label: 'Reports Hub', icon: BarChart3, roles: ['Super Admin', 'HR Manager', 'Finance Manager', 'Sales Manager'] },
      { id: 'settings', label: 'System Settings', icon: Settings, roles: ['Super Admin'] }
    ];

    return allItems.filter(item => userRole ? item.roles.includes(userRole) : false);
  };

  const navItems = getNavItems();

  // Divide into groups
  const hrmsItems = navItems.filter(item => 
    ['hrms-dashboard', 'employees', 'attendance', 'leave', 'shifts', 'payroll', 'expenses', 'assets', 'documents', 'recruitment', 'onboarding', 'performance'].includes(item.id)
  );

  const crmItems = navItems.filter(item => 
    ['crm-dashboard', 'leads', 'customers', 'visits', 'gps', 'meetings', 'tasks'].includes(item.id)
  );

  const sharedItems = navItems.filter(item => 
    ['announcements', 'reports', 'settings'].includes(item.id)
  );

  const renderNavGroup = (title: string, items: typeof navItems) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="px-3 mb-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{title}</h3>
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isSelected 
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 shadow-sm border-l-4 border-indigo-600' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  return (
    <aside className="w-64 border-r bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-[calc(100vh-4rem)] flex flex-col justify-between select-none overflow-y-auto p-4 shrink-0 transition-colors">
      <div className="flex-1">
        {renderNavGroup("HR & Payroll", hrmsItems)}
        {renderNavGroup("CRM & Operations", crmItems)}
        {renderNavGroup("System & Admin", sharedItems)}
      </div>

      {/* Demo helper quick instructions */}
      <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
        <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 mb-1.5">
          <HelpCircle className="w-4 h-4" />
          <span className="text-xs font-semibold">Demo Presentation Tip</span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          Use the **Demo Switcher** at the top header to toggle roles or jump directly to the Employee mobile app!
        </p>
      </div>
    </aside>
  );
}
