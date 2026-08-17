import { Payroll, Expense, Asset } from '../types';

export const INITIAL_PAYROLL: Payroll[] = [
  { id: "PAY001", employeeId: "EMP001", employeeName: "Amit Sharma", month: "August", year: 2026, basicSalary: 40000, allowances: 4000, deductions: 2000, overtime: 3000, netSalary: 45000, status: "Pending" },
  { id: "PAY002", employeeId: "EMP002", employeeName: "Vikram Malhotra", month: "August", year: 2026, basicSalary: 75000, allowances: 12000, deductions: 5000, overtime: 3000, netSalary: 85000, status: "Pending" },
  { id: "PAY003", employeeId: "EMP003", employeeName: "Priya Patel", month: "August", year: 2026, basicSalary: 65000, allowances: 12000, deductions: 4000, overtime: 2000, netSalary: 75000, status: "Pending" },
  { id: "PAY004", employeeId: "EMP004", employeeName: "Rohan Kulkarni", month: "August", year: 2026, basicSalary: 70000, allowances: 12000, deductions: 4000, overtime: 2000, netSalary: 80000, status: "Pending" },
  { id: "PAY005", employeeId: "EMP006", employeeName: "Rahul Verma", month: "August", year: 2026, basicSalary: 30000, allowances: 4000, deductions: 1500, overtime: 2500, netSalary: 35000, status: "Pending" },
  { id: "PAY006", employeeId: "EMP007", employeeName: "Neha Gupta", month: "August", year: 2026, basicSalary: 28000, allowances: 3000, deductions: 1000, overtime: 2000, netSalary: 32000, status: "Pending" },
  { id: "PAY007", employeeId: "EMP008", employeeName: "Amit Patel", month: "August", year: 2026, basicSalary: 25000, allowances: 3000, deductions: 1000, overtime: 1000, netSalary: 28000, status: "Pending" },
  { id: "PAY008", employeeId: "EMP009", employeeName: "Sneha Rao", month: "August", year: 2026, basicSalary: 35000, allowances: 4000, deductions: 1500, overtime: 2500, netSalary: 40000, status: "Pending" },
  { id: "PAY009", employeeId: "EMP010", employeeName: "Karan Johar", month: "August", year: 2026, basicSalary: 48000, allowances: 6000, deductions: 2000, overtime: 3000, netSalary: 55000, status: "Pending" },
  // Let's add some already processed payroll from July to make lists look good
  { id: "PAY010", employeeId: "EMP001", employeeName: "Amit Sharma", month: "July", year: 2026, basicSalary: 40000, allowances: 4000, deductions: 2000, overtime: 2000, netSalary: 44000, status: "Processed" },
  { id: "PAY011", employeeId: "EMP002", employeeName: "Vikram Malhotra", month: "July", year: 2026, basicSalary: 75000, allowances: 12000, deductions: 5000, overtime: 0, netSalary: 82000, status: "Processed" },
  { id: "PAY012", employeeId: "EMP003", employeeName: "Priya Patel", month: "July", year: 2026, basicSalary: 65000, allowances: 12000, deductions: 4000, overtime: 0, netSalary: 73000, status: "Processed" }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: "EXP001", employeeId: "EMP001", employeeName: "Amit Sharma", category: "Travel", amount: 1200, date: "2026-08-08", description: "Fuel reimbursement for Nagpur to Hingna customer visits.", receipt: "receipt_fuel_1.jpg", status: "Pending" },
  { id: "EXP002", employeeId: "EMP001", employeeName: "Amit Sharma", category: "Client Entertainment", amount: 2500, date: "2026-08-07", description: "Client dinner meeting with ABC Industries MD, Ramesh Iyer.", receipt: "receipt_dinner.jpg", status: "Approved", comments: "Valid business expense. Approved." },
  { id: "EXP003", employeeId: "EMP006", employeeName: "Rahul Verma", category: "Travel", amount: 800, date: "2026-08-06", description: "Auto fare and parking fees for visiting IT Park clients.", receipt: "receipt_travel_2.jpg", status: "Pending" },
  { id: "EXP004", employeeId: "EMP010", employeeName: "Karan Johar", category: "Office Supplies", amount: 4500, date: "2026-08-05", description: "Cat-6 LAN cables and network switch for Wardha Office setup.", receipt: "receipt_supplies.jpg", status: "Approved", comments: "IT infrastructure purchase approved by Operations Head." },
  { id: "EXP005", employeeId: "EMP019", employeeName: "Ranveer Singh", category: "Travel", amount: 3500, date: "2026-08-04", description: "Outstation travel allowance for Wardha district client visits.", receipt: null, status: "Rejected", comments: "Missing travel log sheet. Please submit the visit sheet." },
  { id: "EXP006", employeeId: "EMP007", employeeName: "Neha Gupta", category: "Food", amount: 650, date: "2026-08-05", description: "Working lunch during proposal preparation with client team.", receipt: "receipt_food.jpg", status: "Reimbursed", comments: "Reimbursed on 7th August via NEFT." },
  { id: "EXP007", employeeId: "EMP001", employeeName: "Amit Sharma", category: "Travel", amount: 1500, date: "2026-08-03", description: "Local travel Nagpur district client meets.", receipt: "receipt_fuel_2.jpg", status: "Reimbursed" }
];

export const INITIAL_ASSETS: Asset[] = [
  { id: "AST001", name: "Lenovo ThinkPad L14", type: "Laptop", serialNumber: "LNV-88902-XP", assignedEmployeeId: "EMP001", assignedEmployeeName: "Amit Sharma", condition: "Excellent", status: "Assigned" },
  { id: "AST002", name: "MacBook Air M2", type: "Laptop", serialNumber: "AAPL-M2-0456", assignedEmployeeId: "EMP003", assignedEmployeeName: "Priya Patel", condition: "Excellent", status: "Assigned" },
  { id: "AST003", name: "Lenovo ThinkPad L14", type: "Laptop", serialNumber: "LNV-88903-XP", assignedEmployeeId: "EMP006", assignedEmployeeName: "Rahul Verma", condition: "Good", status: "Assigned" },
  { id: "AST004", name: "Samsung Galaxy Tab A8", type: "Tablet", serialNumber: "SMS-G-9988", assignedEmployeeId: "EMP019", assignedEmployeeName: "Ranveer Singh", condition: "Good", status: "Assigned" },
  { id: "AST005", name: "HP ProBook 440 G8", type: "Laptop", serialNumber: "HP-PRO-1122", assignedEmployeeId: null, assignedEmployeeName: null, condition: "Good", status: "Available" },
  { id: "AST006", name: "Dell Vostro 3400", type: "Laptop", serialNumber: "DLL-VOS-5544", assignedEmployeeId: null, assignedEmployeeName: null, condition: "Needs Repair", status: "Maintenance" },
  { id: "AST007", name: "MacBook Pro 14\"", type: "Laptop", serialNumber: "AAPL-MBP-9812", assignedEmployeeId: "EMP005", assignedEmployeeName: "Ananya Deshmukh", condition: "Excellent", status: "Assigned" }
];
