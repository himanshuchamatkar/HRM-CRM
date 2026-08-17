export type UserRole = 'Super Admin' | 'HR Manager' | 'Finance Manager' | 'Sales Manager' | 'Employee';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  department: 'Sales' | 'HR' | 'Finance' | 'IT' | 'Operations';
  designation: string;
  joiningDate: string;
  manager: string;
  status: 'Active' | 'On Leave' | 'Suspended' | 'Terminated';
  salary: number;
  role: UserRole;
  address: string;
  emergencyContact: string;
  bankName: string;
  accountNo: string;
  ifsc: string;
}

export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string; // YYYY-MM-DD
  checkIn: string; // HH:MM AM/PM
  checkOut: string | null;
  workingHours: string | null;
  location: string;
  status: 'Present' | 'Absent' | 'Late' | 'Half Day';
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: 'Casual Leave' | 'Sick Leave' | 'Earned Leave' | 'Maternity Leave' | 'Paternity Leave';
  fromDate: string;
  toDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  rejectionReason?: string;
  appliedDate: string;
}

export interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  daysActive: string[];
  assignedCount: number;
}

export interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string; // e.g. "August"
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  overtime: number;
  netSalary: number;
  status: 'Processed' | 'Pending';
}

export interface Expense {
  id: string;
  employeeId: string;
  employeeName: string;
  category: 'Travel' | 'Food' | 'Client Entertainment' | 'Equipment' | 'Office Supplies' | 'Others';
  amount: number;
  date: string;
  description: string;
  receipt: string | null; // Base64 or mock file name
  status: 'Pending' | 'Approved' | 'Rejected' | 'Reimbursed';
  comments?: string;
}

export interface Asset {
  id: string;
  name: string;
  type: string;
  serialNumber: string;
  assignedEmployeeId: string | null;
  assignedEmployeeName: string | null;
  condition: 'Excellent' | 'Good' | 'Needs Repair' | 'Damaged';
  status: 'Assigned' | 'Available' | 'Maintenance';
}

export interface EmployeeDocument {
  id: string;
  employeeId: string;
  category: 'Identity' | 'Employment' | 'Education' | 'Salary' | 'Certificates' | 'Other';
  name: string;
  uploadDate: string;
  size: string;
}

export interface Candidate {
  id: string;
  name: string;
  position: string;
  email: string;
  phone: string;
  stage: 'Applied' | 'Shortlisted' | 'Interview' | 'Selected' | 'Offer' | 'Joined';
  rating: number;
  resumeName: string;
  appliedDate: string;
}

export interface OnboardingTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface OnboardingChecklist {
  employeeId: string;
  employeeName: string;
  department: string;
  progress: number;
  tasks: OnboardingTask[];
}

export interface PerformanceGoal {
  id: string;
  title: string;
  target: string;
  achievement: number; // percentage (0-100)
}

export interface PerformanceKPI {
  employeeId: string;
  employeeName: string;
  score: number; // 1-5
  feedback: string;
  goals: PerformanceGoal[];
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  value: number;
  stage: 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
  source: 'Website' | 'Referral' | 'Cold Call' | 'LinkedIn' | 'Partner' | 'Event';
  assignedEmployeeId: string;
  assignedEmployeeName: string;
  dateCreated: string;
  notes: string[];
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  managerName: string;
  status: 'Active' | 'Inactive';
  visitsCount: number;
  totalSales: number;
  joinedDate: string;
  notes: string[];
}

export interface Visit {
  id: string;
  customerId: string;
  customerName: string;
  employeeId: string;
  employeeName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: string;
  status: 'Pending' | 'Completed' | 'Missed' | 'Ongoing';
  checkInTime?: string;
  checkOutTime?: string;
  notes?: string;
  photos?: string[];
}

export interface Meeting {
  id: string;
  title: string;
  customerId: string;
  customerName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: string;
  attendees: string[];
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes?: string;
  followUpDate?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedEmployeeId: string;
  assignedEmployeeName: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Completed';
  comments?: string[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'General' | 'Holiday' | 'Policy';
}

export interface ActivityFeedItem {
  id: string;
  text: string;
  time: string; // Relative time (e.g., "5 min ago")
  timestamp: Date;
  category: 'HR' | 'CRM' | 'GPS' | 'Finance';
  employeeId?: string;
}

export interface GPSTrackingInfo {
  employeeId: string;
  employeeName: string;
  currentLocation: [number, number]; // [lat, lng]
  lastUpdated: string; // "10s ago"
  currentActivity: 'Stationary' | 'Driving' | 'On Visit' | 'Offline';
  todayDistance: number; // in km
  todayDuration: string; // "02:14"
  todayVisitsCount: number;
  isActive: boolean;
  routeProgressIndex: number; // Index in predefined route
}
