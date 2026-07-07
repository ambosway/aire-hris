export type Department =
  | "Operations"
  | "Sales"
  | "Maintenance"
  | "Warehouse"
  | "Accounting"
  | "HR"
  | "Executive"
  | "IT";

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  title: string;
  department: Department;
  type: "Hourly" | "Salaried";
  payRate?: number; // hourly
  salary?: number; // annual
  startDate: string; // ISO date
  managerId?: string;
  status: "Active" | "Onboarding";
  ptoBalance: { vacation: number; sick: number };
  phone?: string;
  paymentMethod?: string;
}

export interface TimesheetDay {
  date: string; // ISO date
  label: string; // "Mon", "Tue", ...
  hours: number | null; // null = missing clock-out
  clockIn?: string;
  clockOut?: string;
  note?: string;
}

export type TimesheetFlagType =
  | "missed_clockout"
  | "overtime"
  | "schedule_deviation";

export interface TimesheetFlag {
  type: TimesheetFlagType;
  title: string; // "Missed clock-out on Jul 1 (Wed)"
  agentNote: string; // agent analysis / suggestion, first person
  suggestedHours?: number; // for missed clock-outs
}

export interface Timesheet {
  id: string;
  employeeId: string;
  week1: TimesheetDay[]; // Mon Jun 22 – Sat Jun 27
  week2: TimesheetDay[]; // Mon Jun 29 – Sat Jul 4 (period labeled Jun 22 – Jul 5)
  totalHours: number;
  otHours: number;
  flag?: TimesheetFlag;
  status: "flagged" | "auto_approved" | "approved";
  resolution?: string; // how the human resolved it
}

export type PTOStatus =
  | "auto_approved"
  | "needs_review"
  | "approved"
  | "approved_modified"
  | "declined";

export interface PTORequest {
  id: string;
  employeeId: string;
  type: "Vacation" | "Sick" | "Personal";
  startDate: string;
  endDate: string;
  dateLabel: string; // "Jul 21–25"
  days: number;
  balanceRemaining: number;
  status: PTOStatus;
  agentNote: string; // reasoning shown in lists / log
  conflict?: string; // why it was flagged
  recommendation?: string; // agent's suggested resolution
  modifiedLabel?: string; // e.g. "Jul 22–25" for the partial-approve action
}

export type ExpenseStatus = "auto_approved" | "needs_review" | "approved" | "declined";

export interface Expense {
  id: string;
  employeeId: string;
  amount: number;
  category: string;
  date: string;
  status: ExpenseStatus;
  agentNote: string;
  receiptAttached: boolean;
}

export type AgentActionType =
  | "timesheet"
  | "pto"
  | "expense"
  | "reminder"
  | "compliance"
  | "insight"
  | "report"
  | "payroll"
  | "benefits";

export interface AgentLogEntry {
  id: string;
  timestamp: string; // ISO datetime
  type: AgentActionType;
  title: string;
  details: string[]; // reasoning, policy reference, status lines
  status?: "done" | "awaiting_review";
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  href: string;
  time: string; // relative label
  read: boolean;
}

export interface Policy {
  id: string;
  name: string;
  rules: string[];
  lastUpdated: string;
}

export interface ReportDef {
  id: string;
  name: string;
  category: "Payroll" | "People" | "Time" | "Pay" | "Benefits" | "Finance" | "Compliance";
  description: string;
}

/* ---- Payroll ---- */

export interface PayrollAnomaly {
  id: string;
  employeeId?: string;
  severity: "warning" | "info";
  title: string;
  detail: string;
  agentNote: string;
  primaryAction: string;
  secondaryAction?: string;
  status: "open" | "resolved";
  resolution?: string;
}

export interface PayrollRunHistoryEntry {
  payDate: string;
  period: string;
  gross: number;
  status: "Paid";
}

/* ---- Benefits ---- */

export interface BenefitPlan {
  id: string;
  name: string;
  category: "Medical" | "Dental" | "Vision" | "Retirement";
  enrolled: number;
  eligible: number;
  employeeMonthly: string; // display string, e.g. "$185/mo"
  employerMonthly: number; // dollars/mo per enrollee (for cost chart)
  note?: string;
}

export interface BenefitsEnrollmentRow {
  employeeId: string;
  medical: "PPO 500" | "HDHP + HSA" | "Waived" | "Not yet eligible";
  dental: boolean;
  vision: boolean;
  deferral: number | null; // 401(k) % or null
}

/* ---- Agent responses (chat + conversational BI) ---- */

export interface ChartSpec {
  type: "bar" | "line";
  data: { label: string; value: number }[];
  format?: "currency" | "number" | "hours";
  title?: string;
}

export type AgentBlock =
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; columns: string[]; rows: (string | number)[][] }
  | { kind: "chart"; chart: ChartSpec }
  | { kind: "links"; links: { label: string; href: string }[] };

export interface ChatMessage {
  id: string;
  role: "user" | "agent";
  blocks: AgentBlock[];
}

export interface Toast {
  id: string;
  message: string;
}

export interface HandledItem {
  id: string;
  text: string;
  time: string;
  by: "agent" | "you";
}

export interface UpcomingEvent {
  id: string;
  icon: "payroll" | "benefits" | "tax" | "celebration";
  label: string;
  date: string;
}
