'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  UserRole, Employee, Attendance, LeaveRequest, Shift, Payroll, Expense, Asset, 
  Lead, Customer, Visit, Meeting, Task, Announcement, ActivityFeedItem, GPSTrackingInfo 
} from '../types';
import { INITIAL_EMPLOYEES, INITIAL_SHIFTS, INITIAL_ATTENDANCE, INITIAL_LEAVE_REQUESTS, INITIAL_ONBOARDING, INITIAL_PERFORMANCE, INITIAL_ANNOUNCEMENTS } from '../data/mockEmployees';
import { INITIAL_LEADS, INITIAL_CUSTOMERS, INITIAL_VISITS, INITIAL_MEETINGS, INITIAL_TASKS } from '../data/mockCRM';
import { INITIAL_PAYROLL, INITIAL_EXPENSES, INITIAL_ASSETS } from '../data/mockFinance';

// Predefined routes for GPS Simulation [lat, lng]
export const PREDEFINED_ROUTES: { [employeeId: string]: [number, number][] } = {
  EMP001: [ // Amit Sharma route Nagpur
    [21.1235, 79.0012], // Hingna Office
    [21.1275, 79.0125],
    [21.1310, 79.0260],
    [21.1360, 79.0345],
    [21.1390, 79.0488], // Near IT Park
    [21.1432, 79.0610],
    [21.1480, 79.0712],
    [21.1465, 79.0888], // Dharampeth
  ],
  EMP006: [ // Rahul Verma route Nagpur
    [21.1524, 79.0805], // Civil Lines Office
    [21.1560, 79.0815],
    [21.1610, 79.0835],
    [21.1650, 79.0860],
    [21.1710, 79.0895], // Sadar Area
    [21.1650, 79.0860],
    [21.1560, 79.0815],
  ],
  EMP019: [ // Ranveer Singh route Wardha
    [20.7453, 78.6022], // Wardha Office
    [20.7485, 78.6052],
    [20.7512, 78.6095],
    [20.7540, 78.6130],
    [20.7580, 78.6180], // Civil Lines Wardha
    [20.7512, 78.6095],
  ]
};

interface OfficeLocation {
  name: string;
  radius: number; // in meters
  isActive: boolean;
  coords: [number, number];
}

interface DemoContextType {
  // Authentication
  userRole: UserRole | null;
  currentUser: Employee | null;
  login: (email: string) => boolean;
  logout: () => void;

  // HRMS State
  employees: Employee[];
  attendance: Attendance[];
  leaveRequests: LeaveRequest[];
  shifts: Shift[];
  payroll: Payroll[];
  expenses: Expense[];
  assets: Asset[];
  announcements: Announcement[];
  onboarding: any[];
  performance: any[];

  // CRM State
  leads: Lead[];
  customers: Customer[];
  visits: Visit[];
  meetings: Meeting[];
  tasks: Task[];

  // GPS Simulation
  gpsInfo: { [employeeId: string]: GPSTrackingInfo };
  gpsSimulationActive: boolean;
  startGPSSimulation: () => void;
  pauseGPSSimulation: () => void;
  resetGPSSimulation: () => void;

  // Activities & Office locations
  activities: ActivityFeedItem[];
  officeLocations: OfficeLocation[];
  updateOfficeLocation: (index: number, updated: Partial<OfficeLocation>) => void;
  notifications: string[];
  clearNotifications: () => void;

  // HRMS / CRM Actions
  addEmployee: (emp: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, emp: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  checkInEmployee: (employeeId: string, location: string) => void;
  checkOutEmployee: (employeeId: string) => void;
  approveLeave: (id: string) => void;
  rejectLeave: (id: string, reason: string) => void;
  addShift: (shift: Omit<Shift, 'id'>) => void;
  updateShift: (id: string, shift: Partial<Shift>) => void;
  deleteShift: (id: string) => void;
  assignShift: (employeeId: string, shiftId: string) => void;
  generatePayroll: () => void;
  approveExpense: (id: string) => void;
  rejectExpense: (id: string, reason: string) => void;
  reimburseExpense: (id: string) => void;
  addExpense: (expense: Omit<Expense, 'id' | 'employeeName' | 'status'>) => void;
  addLeaveRequest: (leave: Omit<LeaveRequest, 'id' | 'employeeName' | 'status' | 'appliedDate' | 'department'>) => void;

  // CRM Actions
  addLead: (lead: Omit<Lead, 'id' | 'dateCreated'>) => void;
  updateLead: (id: string, lead: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  updateLeadStage: (id: string, stage: Lead['stage']) => void;
  addCustomer: (cust: Omit<Customer, 'id' | 'joinedDate' | 'visitsCount' | 'totalSales' | 'status'>) => void;
  updateCustomer: (id: string, cust: Partial<Customer>) => void;
  startVisit: (id: string) => void;
  completeVisit: (id: string, notes: string) => void;
  addTask: (task: Omit<Task, 'id' | 'status'>) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;
  addMeeting: (meeting: Omit<Meeting, 'id' | 'status'>) => void;
  updateMeetingStatus: (id: string, status: Meeting['status']) => void;
  addAnnouncement: (anc: Omit<Announcement, 'id' | 'date'>) => void;
  addActivity: (text: string, category: ActivityFeedItem['category'], employeeId?: string) => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const DemoProvider = ({ children }: { children: ReactNode }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Auth State
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [currentUser, setCurrentUser] = useState<Employee | null>(null);

  // Core Datasets
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [attendance, setAttendance] = useState<Attendance[]>(INITIAL_ATTENDANCE);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const [shifts, setShifts] = useState<Shift[]>(INITIAL_SHIFTS);
  const [payroll, setPayroll] = useState<Payroll[]>(INITIAL_PAYROLL);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [onboarding, setOnboarding] = useState<any[]>(INITIAL_ONBOARDING);
  const [performance, setPerformance] = useState<any[]>(INITIAL_PERFORMANCE);

  // CRM State
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [visits, setVisits] = useState<Visit[]>(INITIAL_VISITS);
  const [meetings, setMeetings] = useState<Meeting[]>(INITIAL_MEETINGS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  // Activities & GPS
  const [activities, setActivities] = useState<ActivityFeedItem[]>([
    { id: "ACT001", text: "John marked attendance", time: "5 min ago", timestamp: new Date(Date.now() - 5 * 60000), category: "HR" },
    { id: "ACT002", text: "Rahul completed client visit at Deshpande IT Solutions", time: "12 min ago", timestamp: new Date(Date.now() - 12 * 60000), category: "CRM" },
    { id: "ACT003", text: "Leave request submitted by Priya Patel", time: "20 min ago", timestamp: new Date(Date.now() - 20 * 60000), category: "HR" },
    { id: "ACT004", text: "New lead 'Sunil Bajaj' assigned to Amit Sharma", time: "25 min ago", timestamp: new Date(Date.now() - 25 * 60000), category: "CRM" },
    { id: "ACT005", text: "Expense claim for 'Office Supplies' approved by Rohan Kulkarni", time: "35 min ago", timestamp: new Date(Date.now() - 35 * 60000), category: "Finance" }
  ]);

  const [officeLocations, setOfficeLocations] = useState<OfficeLocation[]>([
    { name: "Mumbai Office", radius: 200, isActive: true, coords: [19.0760, 72.8777] },
    { name: "Nagpur Office", radius: 150, isActive: true, coords: [21.1458, 79.0882] },
    { name: "Wardha Office", radius: 150, isActive: true, coords: [20.7453, 78.6022] }
  ]);

  const [notifications, setNotifications] = useState<string[]>([
    "New lead assigned to Amit Sharma",
    "Leave request submitted by Pooja Hegde",
    "Meeting in 30 minutes with ABC Industries"
  ]);

  const [gpsInfo, setGpsInfo] = useState<{ [employeeId: string]: GPSTrackingInfo }>({
    EMP001: { employeeId: "EMP001", employeeName: "Amit Sharma", currentLocation: [21.1235, 79.0012], lastUpdated: "Just now", currentActivity: "Stationary", todayDistance: 14.8, todayDuration: "02:14", todayVisitsCount: 1, isActive: false, routeProgressIndex: 0 },
    EMP006: { employeeId: "EMP006", employeeName: "Rahul Verma", currentLocation: [21.1524, 79.0805], lastUpdated: "2 mins ago", currentActivity: "Stationary", todayDistance: 8.2, todayDuration: "01:45", todayVisitsCount: 1, isActive: false, routeProgressIndex: 0 },
    EMP019: { employeeId: "EMP019", employeeName: "Ranveer Singh", currentLocation: [20.7453, 78.6022], lastUpdated: "5 mins ago", currentActivity: "Stationary", todayDistance: 12.4, todayDuration: "02:18", todayVisitsCount: 1, isActive: false, routeProgressIndex: 0 }
  });

  const [gpsSimulationActive, setGpsSimulationActive] = useState<boolean>(false);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const storedRole = localStorage.getItem('demo_userRole');
      const storedUser = localStorage.getItem('demo_currentUser');
      if (storedRole) setUserRole(storedRole as UserRole);
      if (storedUser) setCurrentUser(JSON.parse(storedUser));

      const storedEmployees = localStorage.getItem('demo_employees');
      if (storedEmployees) setEmployees(JSON.parse(storedEmployees));

      const storedAttendance = localStorage.getItem('demo_attendance');
      if (storedAttendance) setAttendance(JSON.parse(storedAttendance));

      const storedLeave = localStorage.getItem('demo_leaveRequests');
      if (storedLeave) setLeaveRequests(JSON.parse(storedLeave));

      const storedShifts = localStorage.getItem('demo_shifts');
      if (storedShifts) setShifts(JSON.parse(storedShifts));

      const storedPayroll = localStorage.getItem('demo_payroll');
      if (storedPayroll) setPayroll(JSON.parse(storedPayroll));

      const storedExpenses = localStorage.getItem('demo_expenses');
      if (storedExpenses) setExpenses(JSON.parse(storedExpenses));

      const storedAssets = localStorage.getItem('demo_assets');
      if (storedAssets) setAssets(JSON.parse(storedAssets));

      const storedLeads = localStorage.getItem('demo_leads');
      if (storedLeads) setLeads(JSON.parse(storedLeads));

      const storedCustomers = localStorage.getItem('demo_customers');
      if (storedCustomers) setCustomers(JSON.parse(storedCustomers));

      const storedVisits = localStorage.getItem('demo_visits');
      if (storedVisits) setVisits(JSON.parse(storedVisits));

      const storedMeetings = localStorage.getItem('demo_meetings');
      if (storedMeetings) setMeetings(JSON.parse(storedMeetings));

      const storedTasks = localStorage.getItem('demo_tasks');
      if (storedTasks) setTasks(JSON.parse(storedTasks));

      const storedLocations = localStorage.getItem('demo_officeLocations');
      if (storedLocations) setOfficeLocations(JSON.parse(storedLocations));

      const storedActivities = localStorage.getItem('demo_activities');
      if (storedActivities) setActivities(JSON.parse(storedActivities));

      const storedGPS = localStorage.getItem('demo_gpsInfo');
      if (storedGPS) setGpsInfo(JSON.parse(storedGPS));

      const storedAnnouncements = localStorage.getItem('demo_announcements');
      if (storedAnnouncements) setAnnouncements(JSON.parse(storedAnnouncements));

      const storedNotifications = localStorage.getItem('demo_notifications');
      if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
    } catch (e) {
      console.error("Error reading localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  const saveState = (key: string, data: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  };

  // Activity Logger
  const addActivity = (text: string, category: ActivityFeedItem['category'], employeeId?: string) => {
    const newItem: ActivityFeedItem = {
      id: `ACT${Math.floor(Math.random() * 100000)}`,
      text,
      time: "Just now",
      timestamp: new Date(),
      category,
      employeeId
    };
    setActivities(prev => {
      const updated = [newItem, ...prev].slice(0, 50); // limit to 50
      saveState('demo_activities', updated);
      return updated;
    });
    // Add to notifications
    setNotifications(prev => {
      const updated = [text, ...prev].slice(0, 15);
      saveState('demo_notifications', updated);
      return updated;
    });
  };

  const clearNotifications = () => {
    setNotifications([]);
    saveState('demo_notifications', []);
  };

  // Auth Functions
  const login = (email: string): boolean => {
    const found = employees.find(e => e.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setUserRole(found.role);
      setCurrentUser(found);
      if (typeof window !== 'undefined') {
        localStorage.setItem('demo_userRole', found.role);
        localStorage.setItem('demo_currentUser', JSON.stringify(found));
      }
      addActivity(`${found.name} logged in as ${found.role}`, 'HR', found.id);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUserRole(null);
    setCurrentUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('demo_userRole');
      localStorage.removeItem('demo_currentUser');
    }
  };

  // HRMS Employee Actions
  const addEmployee = (emp: Omit<Employee, 'id'>) => {
    const id = `EMP${String(employees.length + 1).padStart(3, '0')}`;
    const newEmp: Employee = { ...emp, id };
    const updated = [...employees, newEmp];
    setEmployees(updated);
    saveState('demo_employees', updated);
    addActivity(`New employee registered: ${newEmp.name} (${newEmp.designation})`, 'HR', id);
  };

  const updateEmployee = (id: string, emp: Partial<Employee>) => {
    const updated = employees.map(e => e.id === id ? { ...e, ...emp } : e);
    setEmployees(updated);
    saveState('demo_employees', updated);
    addActivity(`Employee profile updated: ${employees.find(e => e.id === id)?.name}`, 'HR', id);
  };

  const deleteEmployee = (id: string) => {
    const name = employees.find(e => e.id === id)?.name || id;
    const updated = employees.filter(e => e.id !== id);
    setEmployees(updated);
    saveState('demo_employees', updated);
    addActivity(`Employee removed from database: ${name}`, 'HR', id);
  };

  // Attendance Actions
  const checkInEmployee = (employeeId: string, location: string) => {
    const foundEmp = employees.find(e => e.id === employeeId);
    if (!foundEmp) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Check if already checked in today
    const existing = attendance.find(a => a.employeeId === employeeId && a.date === todayStr);
    if (existing) return;

    const newAtt: Attendance = {
      id: `ATT${Math.floor(Math.random() * 100000)}`,
      employeeId,
      employeeName: foundEmp.name,
      date: todayStr,
      checkIn: timeStr,
      checkOut: null,
      workingHours: null,
      location,
      status: 'Present'
    };

    const updated = [newAtt, ...attendance];
    setAttendance(updated);
    saveState('demo_attendance', updated);

    // Turn on GPS tracking for employee
    if (gpsInfo[employeeId]) {
      const updatedGps = {
        ...gpsInfo,
        [employeeId]: {
          ...gpsInfo[employeeId],
          isActive: true,
          currentActivity: 'Stationary' as const,
          lastUpdated: 'Just now'
        }
      };
      setGpsInfo(updatedGps);
      saveState('demo_gpsInfo', updatedGps);
    }

    addActivity(`${foundEmp.name} marked attendance (Checked In at ${location})`, 'HR', employeeId);
  };

  const checkOutEmployee = (employeeId: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updated = attendance.map(a => {
      if (a.employeeId === employeeId && a.date === todayStr && !a.checkOut) {
        // Calculate working hours (simulated)
        const checkInHour = parseInt(a.checkIn.split(':')[0]);
        const checkOutHour = parseInt(timeStr.split(':')[0]);
        const diff = Math.max(1, checkOutHour - checkInHour + 4); // simulate 4-8 hours
        return {
          ...a,
          checkOut: timeStr,
          workingHours: `0${diff}h 32m`
        };
      }
      return a;
    });

    setAttendance(updated);
    saveState('demo_attendance', updated);

    // Turn off GPS simulation for this employee
    if (gpsInfo[employeeId]) {
      const updatedGps = {
        ...gpsInfo,
        [employeeId]: {
          ...gpsInfo[employeeId],
          isActive: false,
          currentActivity: 'Offline' as const,
          lastUpdated: 'Just now'
        }
      };
      setGpsInfo(updatedGps);
      saveState('demo_gpsInfo', updatedGps);
    }

    const empName = employees.find(e => e.id === employeeId)?.name || employeeId;
    addActivity(`${empName} marked attendance (Checked Out)`, 'HR', employeeId);
  };

  // Leave Actions
  const addLeaveRequest = (leave: Omit<LeaveRequest, 'id' | 'employeeName' | 'status' | 'appliedDate' | 'department'>) => {
    const foundEmp = employees.find(e => e.id === leave.employeeId);
    const newRequest: LeaveRequest = {
      id: `LR${Math.floor(Math.random() * 100000)}`,
      employeeId: leave.employeeId,
      employeeName: foundEmp?.name || "Unknown",
      department: foundEmp?.department || "Operations",
      leaveType: leave.leaveType,
      fromDate: leave.fromDate,
      toDate: leave.toDate,
      reason: leave.reason,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };
    const updated = [newRequest, ...leaveRequests];
    setLeaveRequests(updated);
    saveState('demo_leaveRequests', updated);
    addActivity(`Leave request submitted by ${newRequest.employeeName} (${leave.leaveType})`, 'HR', leave.employeeId);
  };

  const approveLeave = (id: string) => {
    const req = leaveRequests.find(r => r.id === id);
    const updated = leaveRequests.map(r => r.id === id ? { ...r, status: 'Approved' as const } : r);
    setLeaveRequests(updated);
    saveState('demo_leaveRequests', updated);
    if (req) {
      addActivity(`Leave request approved for ${req.employeeName}`, 'HR', req.employeeId);
      // Also update employee status if date is today
      const todayStr = new Date().toISOString().split('T')[0];
      if (todayStr >= req.fromDate && todayStr <= req.toDate) {
        setEmployees(prev => prev.map(e => e.id === req.employeeId ? { ...e, status: 'On Leave' } : e));
      }
    }
  };

  const rejectLeave = (id: string, reason: string) => {
    const req = leaveRequests.find(r => r.id === id);
    const updated = leaveRequests.map(r => r.id === id ? { ...r, status: 'Rejected' as const, rejectionReason: reason } : r);
    setLeaveRequests(updated);
    saveState('demo_leaveRequests', updated);
    if (req) {
      addActivity(`Leave request rejected for ${req.employeeName}. Reason: ${reason}`, 'HR', req.employeeId);
    }
  };

  // Shifts Actions
  const addShift = (s: Omit<Shift, 'id'>) => {
    const id = `SFT00${shifts.length + 1}`;
    const newShift = { ...s, id };
    const updated = [...shifts, newShift];
    setShifts(updated);
    saveState('demo_shifts', updated);
  };

  const updateShift = (id: string, s: Partial<Shift>) => {
    const updated = shifts.map(sh => sh.id === id ? { ...sh, ...s } : sh);
    setShifts(updated);
    saveState('demo_shifts', updated);
  };

  const deleteShift = (id: string) => {
    const updated = shifts.filter(sh => sh.id !== id);
    setShifts(updated);
    saveState('demo_shifts', updated);
  };

  const assignShift = (employeeId: string, shiftId: string) => {
    // Local demo logic: assign employee to shift. Increment counts
    setShifts(prev => prev.map(s => {
      if (s.id === shiftId) return { ...s, assignedCount: s.assignedCount + 1 };
      return s;
    }));
    const empName = employees.find(e => e.id === employeeId)?.name || employeeId;
    const shiftName = shifts.find(s => s.id === shiftId)?.name || shiftId;
    addActivity(`Assigned shift ${shiftName} to employee ${empName}`, 'HR', employeeId);
  };

  // Finance & Payroll Actions
  const generatePayroll = () => {
    // Simulate generation delay and set all Pending to Processed
    const updated = payroll.map(p => ({ ...p, status: 'Processed' as const }));
    setPayroll(updated);
    saveState('demo_payroll', updated);
    addActivity(`Payroll batch generated for August 2026. All employee salary slips generated.`, 'Finance');
  };

  const approveExpense = (id: string) => {
    const exp = expenses.find(e => e.id === id);
    const updated = expenses.map(e => e.id === id ? { ...e, status: 'Approved' as const, comments: "Approved by Finance Dept." } : e);
    setExpenses(updated);
    saveState('demo_expenses', updated);
    if (exp) {
      addActivity(`Expense claim of ₹${exp.amount} for ${exp.employeeName} approved`, 'Finance', exp.employeeId);
    }
  };

  const rejectExpense = (id: string, reason: string) => {
    const exp = expenses.find(e => e.id === id);
    const updated = expenses.map(e => e.id === id ? { ...e, status: 'Rejected' as const, comments: reason } : e);
    setExpenses(updated);
    saveState('demo_expenses', updated);
    if (exp) {
      addActivity(`Expense claim of ₹${exp.amount} for ${exp.employeeName} rejected: ${reason}`, 'Finance', exp.employeeId);
    }
  };

  const reimburseExpense = (id: string) => {
    const exp = expenses.find(e => e.id === id);
    const updated = expenses.map(e => e.id === id ? { ...e, status: 'Reimbursed' as const } : e);
    setExpenses(updated);
    saveState('demo_expenses', updated);
    if (exp) {
      addActivity(`Expense claim of ₹${exp.amount} for ${exp.employeeName} marked as Reimbursed`, 'Finance', exp.employeeId);
    }
  };

  const addExpense = (exp: Omit<Expense, 'id' | 'employeeName' | 'status'>) => {
    const foundEmp = employees.find(e => e.id === exp.employeeId);
    const newExpense: Expense = {
      id: `EXP${Math.floor(Math.random() * 100000)}`,
      employeeId: exp.employeeId,
      employeeName: foundEmp?.name || "Unknown",
      category: exp.category,
      amount: exp.amount,
      date: exp.date,
      description: exp.description,
      receipt: exp.receipt,
      status: 'Pending'
    };
    const updated = [newExpense, ...expenses];
    setExpenses(updated);
    saveState('demo_expenses', updated);
    addActivity(`New expense claim of ₹${exp.amount} submitted by ${newExpense.employeeName}`, 'Finance', exp.employeeId);
  };

  // CRM Actions
  const addLead = (l: Omit<Lead, 'id' | 'dateCreated'>) => {
    const id = `LEA${String(leads.length + 1).padStart(3, '0')}`;
    const foundEmp = employees.find(e => e.id === l.assignedEmployeeId);
    const newLead: Lead = {
      ...l,
      id,
      assignedEmployeeName: foundEmp?.name || "Unassigned",
      dateCreated: new Date().toISOString().split('T')[0]
    };
    const updated = [newLead, ...leads];
    setLeads(updated);
    saveState('demo_leads', updated);
    addActivity(`New lead created: ${newLead.name} (${newLead.company})`, 'CRM', l.assignedEmployeeId);
  };

  const updateLead = (id: string, l: Partial<Lead>) => {
    const updated = leads.map(lead => lead.id === id ? { ...lead, ...l } : lead);
    setLeads(updated);
    saveState('demo_leads', updated);
  };

  const deleteLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    setLeads(updated);
    saveState('demo_leads', updated);
  };

  const updateLeadStage = (id: string, stage: Lead['stage']) => {
    const lead = leads.find(l => l.id === id);
    const updated = leads.map(l => l.id === id ? { ...l, stage } : l);
    setLeads(updated);
    saveState('demo_leads', updated);
    if (lead) {
      addActivity(`Lead '${lead.name}' moved to stage '${stage}'`, 'CRM', lead.assignedEmployeeId);
    }
  };

  const addCustomer = (cust: Omit<Customer, 'id' | 'joinedDate' | 'visitsCount' | 'totalSales' | 'status'>) => {
    const id = `CUS${String(customers.length + 1).padStart(3, '0')}`;
    const newCust: Customer = {
      ...cust,
      id,
      status: 'Active',
      visitsCount: 0,
      totalSales: 0,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    const updated = [...customers, newCust];
    setCustomers(updated);
    saveState('demo_customers', updated);
    addActivity(`New customer account created: ${newCust.company}`, 'CRM');
  };

  const updateCustomer = (id: string, cust: Partial<Customer>) => {
    const updated = customers.map(c => c.id === id ? { ...c, ...cust } : c);
    setCustomers(updated);
    saveState('demo_customers', updated);
  };

  // Visits & Field force Actions
  const startVisit = (id: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const updated = visits.map(v => v.id === id ? { ...v, status: 'Ongoing' as const, checkInTime: timeStr } : v);
    setVisits(updated);
    saveState('demo_visits', updated);

    const visit = visits.find(v => v.id === id);
    if (visit) {
      // Set GPS activity to On Visit
      if (gpsInfo[visit.employeeId]) {
        const updatedGps = {
          ...gpsInfo,
          [visit.employeeId]: {
            ...gpsInfo[visit.employeeId],
            currentActivity: 'On Visit' as const,
            lastUpdated: 'Just now'
          }
        };
        setGpsInfo(updatedGps);
        saveState('demo_gpsInfo', updatedGps);
      }
      addActivity(`${visit.employeeName} checked in for visit at ${visit.customerName}`, 'GPS', visit.employeeId);
    }
  };

  const completeVisit = (id: string, notes: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const visit = visits.find(v => v.id === id);

    const updated = visits.map(v => v.id === id ? { 
      ...v, 
      status: 'Completed' as const, 
      checkOutTime: timeStr,
      notes 
    } : v);
    setVisits(updated);
    saveState('demo_visits', updated);

    if (visit) {
      // Update GPS activity back to Driving or Stationary
      if (gpsInfo[visit.employeeId]) {
        const updatedGps = {
          ...gpsInfo,
          [visit.employeeId]: {
            ...gpsInfo[visit.employeeId],
            todayVisitsCount: gpsInfo[visit.employeeId].todayVisitsCount + 1,
            currentActivity: 'Stationary' as const,
            lastUpdated: 'Just now'
          }
        };
        setGpsInfo(updatedGps);
        saveState('demo_gpsInfo', updatedGps);
      }

      // Update customer visit counts
      setCustomers(prev => prev.map(c => {
        if (c.id === visit.customerId || c.company === visit.customerName.split(' (')[0]) {
          return {
            ...c,
            visitsCount: c.visitsCount + 1,
            notes: [...c.notes, `Completed visit by ${visit.employeeName} on ${new Date().toLocaleDateString()}: ${notes}`]
          };
        }
        return c;
      }));

      addActivity(`${visit.employeeName} completed client visit at ${visit.customerName}`, 'CRM', visit.employeeId);
    }
  };

  // Tasks Actions
  const addTask = (t: Omit<Task, 'id' | 'status'>) => {
    const id = `TSK${Math.floor(Math.random() * 100000)}`;
    const foundEmp = employees.find(e => e.id === t.assignedEmployeeId);
    const newTask: Task = {
      ...t,
      id,
      assignedEmployeeName: foundEmp?.name || "Unassigned",
      status: 'To Do'
    };
    const updated = [newTask, ...tasks];
    setTasks(updated);
    saveState('demo_tasks', updated);
    addActivity(`New task assigned to ${newTask.assignedEmployeeName}: ${newTask.title}`, 'HR', t.assignedEmployeeId);
  };

  const updateTaskStatus = (id: string, status: Task['status']) => {
    const task = tasks.find(t => t.id === id);
    const updated = tasks.map(t => t.id === id ? { ...t, status } : t);
    setTasks(updated);
    saveState('demo_tasks', updated);
    if (task) {
      addActivity(`Task '${task.title}' updated to '${status}' by ${task.assignedEmployeeName}`, 'HR', task.assignedEmployeeId);
    }
  };

  // Meetings Actions
  const addMeeting = (m: Omit<Meeting, 'id' | 'status'>) => {
    const id = `MEE${Math.floor(Math.random() * 100000)}`;
    const newMeeting: Meeting = {
      ...m,
      id,
      status: 'Scheduled'
    };
    const updated = [newMeeting, ...meetings];
    setMeetings(updated);
    saveState('demo_meetings', updated);
    addActivity(`New meeting scheduled with ${m.customerName} at ${m.time}`, 'CRM');
  };

  const updateMeetingStatus = (id: string, status: Meeting['status']) => {
    const meeting = meetings.find(m => m.id === id);
    const updated = meetings.map(m => m.id === id ? { ...m, status } : m);
    setMeetings(updated);
    saveState('demo_meetings', updated);
    if (meeting) {
      addActivity(`Meeting with ${meeting.customerName} status updated to '${status}'`, 'CRM');
    }
  };

  // Announcement Action
  const addAnnouncement = (anc: Omit<Announcement, 'id' | 'date'>) => {
    const id = `ANC${String(announcements.length + 1).padStart(3, '0')}`;
    const newAnc = {
      ...anc,
      id,
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newAnc, ...announcements];
    setAnnouncements(updated);
    saveState('demo_announcements', updated);
    addActivity(`New company announcement: ${newAnc.title}`, 'HR');
  };

  // Settings Locations
  const updateOfficeLocation = (index: number, updated: Partial<OfficeLocation>) => {
    const updatedLocs = officeLocations.map((loc, idx) => idx === index ? { ...loc, ...updated } : loc);
    setOfficeLocations(updatedLocs);
    saveState('demo_officeLocations', updatedLocs);
    addActivity(`Office location settings updated for ${officeLocations[index].name}`, 'HR');
  };

  // GPS Simulation Loop
  const startGPSSimulation = () => {
    setGpsSimulationActive(true);
    addActivity("GPS live field force tracking simulation started.", "GPS");
  };

  const pauseGPSSimulation = () => {
    setGpsSimulationActive(false);
    addActivity("GPS field force tracking simulation paused.", "GPS");
  };

  const resetGPSSimulation = () => {
    setGpsSimulationActive(false);
    const resetGPS = {
      EMP001: { ...gpsInfo.EMP001, currentLocation: PREDEFINED_ROUTES.EMP001[0], routeProgressIndex: 0, todayDistance: 14.8, currentActivity: 'Stationary' as const },
      EMP006: { ...gpsInfo.EMP006, currentLocation: PREDEFINED_ROUTES.EMP006[0], routeProgressIndex: 0, todayDistance: 8.2, currentActivity: 'Stationary' as const },
      EMP019: { ...gpsInfo.EMP019, currentLocation: PREDEFINED_ROUTES.EMP019[0], routeProgressIndex: 0, todayDistance: 12.4, currentActivity: 'Stationary' as const }
    };
    setGpsInfo(resetGPS);
    saveState('demo_gpsInfo', resetGPS);
    addActivity("GPS simulation reset to starting points.", "GPS");
  };

  // GPS Ticker Effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (gpsSimulationActive) {
      interval = setInterval(() => {
        setGpsInfo(prev => {
          const updated = { ...prev };
          Object.keys(updated).forEach(empId => {
            const tracking = updated[empId];
            if (tracking.isActive) {
              const route = PREDEFINED_ROUTES[empId];
              if (route && route.length > 0) {
                const nextIndex = (tracking.routeProgressIndex + 1) % route.length;
                const nextLoc = route[nextIndex];
                
                // Add minor random additions to distance
                const distanceIncrement = nextIndex === 0 ? 0.2 : Number((Math.random() * 0.4 + 0.3).toFixed(2));
                const newDist = Number((tracking.todayDistance + distanceIncrement).toFixed(1));

                updated[empId] = {
                  ...tracking,
                  currentLocation: nextLoc,
                  routeProgressIndex: nextIndex,
                  todayDistance: newDist,
                  currentActivity: nextIndex % 3 === 0 ? 'On Visit' : 'Driving',
                  lastUpdated: 'Just now'
                };
              }
            }
          });
          saveState('demo_gpsInfo', updated);
          return updated;
        });
      }, 4000); // Trigger tick every 4s
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gpsSimulationActive]);

  return (
    <DemoContext.Provider value={{
      userRole, currentUser, login, logout,
      employees, attendance, leaveRequests, shifts, payroll, expenses, assets, announcements, onboarding, performance,
      leads, customers, visits, meetings, tasks,
      gpsInfo, gpsSimulationActive, startGPSSimulation, pauseGPSSimulation, resetGPSSimulation,
      activities, officeLocations, updateOfficeLocation, notifications, clearNotifications,
      addEmployee, updateEmployee, deleteEmployee, checkInEmployee, checkOutEmployee, approveLeave, rejectLeave,
      addShift, updateShift, deleteShift, assignShift, generatePayroll, approveExpense, rejectExpense, reimburseExpense,
      addExpense, addLeaveRequest,
      addLead, updateLead, deleteLead, updateLeadStage, addCustomer, updateCustomer, startVisit, completeVisit,
      addTask, updateTaskStatus, addMeeting, updateMeetingStatus, addAnnouncement, addActivity
    }}>
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used within a DemoProvider");
  return context;
};
