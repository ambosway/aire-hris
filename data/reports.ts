import type { ChartSpec, ReportDef } from "@/lib/types";
import { departments, employees, getEmployee, headcountByDepartment } from "./employees";
import { expenses } from "./expenses";
import { fmtCurrency, fullName } from "@/lib/utils";

/* ---- Six months of company metrics (Jan – Jun 2026) ---- */

export interface MonthlyMetrics {
  month: string; // "Jan"
  payrollCost: number;
  otCost: number;
  otHours: number;
  headcount: number;
  newHires: number;
  departures: number;
}

export const monthlyMetrics: MonthlyMetrics[] = [
  { month: "Jan", payrollCost: 421400, otCost: 5900, otHours: 285, headcount: 65, newHires: 1, departures: 0 },
  { month: "Feb", payrollCost: 427800, otCost: 6020, otHours: 292, headcount: 66, newHires: 2, departures: 1 },
  { month: "Mar", payrollCost: 433100, otCost: 6500, otHours: 315, headcount: 67, newHires: 1, departures: 0 },
  { month: "Apr", payrollCost: 438600, otCost: 7100, otHours: 344, headcount: 68, newHires: 2, departures: 1 },
  { month: "May", payrollCost: 444900, otCost: 7650, otHours: 365, headcount: 69, newHires: 1, departures: 1 },
  { month: "Jun", payrollCost: 449200, otCost: 7900, otHours: 388, headcount: 70, newHires: 1, departures: 0 },
];

export const quarterOT = {
  q1: { cost: 18420, hours: 892 },
  q2: { cost: 22650, hours: 1097 },
};

/* ---- Report library ---- */

export const reportDefs: ReportDef[] = [
  { id: "payroll-summary", name: "Payroll Summary", category: "Payroll", description: "Monthly payroll cost, overtime, and headcount" },
  { id: "overtime-analysis", name: "Overtime Analysis", category: "Payroll", description: "OT hours and cost by month with top contributors" },
  { id: "headcount-by-department", name: "Headcount by Department", category: "People", description: "Current team size across departments" },
  { id: "pto-balances", name: "PTO Balances", category: "Time", description: "Vacation and sick balances for every employee" },
  { id: "time-tracking", name: "Time Tracking Hours", category: "Time", description: "Hours worked this pay period by employee" },
  { id: "compensation-summary", name: "Compensation Summary", category: "Pay", description: "Pay rates and salaries by department" },
  { id: "new-hire", name: "New Hire Report", category: "People", description: "Hires in the last 6 months" },
  { id: "turnover", name: "Turnover Analysis", category: "People", description: "Departures and annualized turnover rate" },
  { id: "benefits-enrollment", name: "Benefits Enrollment", category: "Benefits", description: "Enrollment status ahead of the Jul 15 window" },
  { id: "gl-export", name: "General Ledger Export", category: "Finance", description: "Payroll journal entries by GL account" },
  { id: "expense-report", name: "Expense Report", category: "Finance", description: "Recent expense submissions and status" },
  { id: "compliance-status", name: "Compliance Status", category: "Compliance", description: "Filings, notices, and document status" },
];

export const recentReports = [
  { id: "payroll-summary", viewed: "Viewed 2d ago", period: "Jun 2026" },
  { id: "overtime-analysis", viewed: "Viewed 5d ago", period: "Q2 2026" },
  { id: "headcount-by-department", viewed: "Viewed 1w ago", period: "Current" },
];

/* ---- Report views (columns + rows + chart per report) ---- */

export interface ReportView {
  def: ReportDef;
  chart?: ChartSpec;
  columns: string[];
  rows: (string | number)[][];
  note?: string;
}

export function getReportView(id: string): ReportView | undefined {
  const def = reportDefs.find((r) => r.id === id);
  if (!def) return undefined;

  switch (id) {
    case "payroll-summary":
      return {
        def,
        chart: {
          type: "bar",
          format: "currency",
          title: "Monthly payroll cost",
          data: monthlyMetrics.map((m) => ({ label: m.month, value: m.payrollCost })),
        },
        columns: ["Month", "Payroll Cost", "OT Cost", "Headcount"],
        rows: monthlyMetrics.map((m) => [
          `${m.month} 2026`,
          fmtCurrency(m.payrollCost),
          fmtCurrency(m.otCost),
          m.headcount,
        ]),
        note: "Payroll cost is up 6.6% since January, tracking headcount growth from 65 to 70.",
      };

    case "overtime-analysis":
      return {
        def,
        chart: {
          type: "bar",
          format: "currency",
          title: "Overtime cost by month",
          data: monthlyMetrics.map((m) => ({ label: m.month, value: m.otCost })),
        },
        columns: ["Month", "OT Hours", "OT Cost", "Avg Rate"],
        rows: monthlyMetrics.map((m) => [
          `${m.month} 2026`,
          m.otHours,
          fmtCurrency(m.otCost),
          fmtCurrency(m.otCost / m.otHours, { cents: true }),
        ]),
        note: "OT spending increased 23% from Q1 ($18,420) to Q2 ($22,650), driven primarily by Warehouse (+34%).",
      };

    case "headcount-by-department":
      return {
        def,
        chart: {
          type: "bar",
          format: "number",
          title: "Headcount by department",
          data: headcountByDepartment.map((d) => ({ label: d.department, value: d.count })),
        },
        columns: ["Department", "Headcount", "Hourly", "Salaried"],
        rows: departments.map((d) => {
          const in_ = employees.filter((e) => e.department === d);
          return [
            d,
            in_.length,
            in_.filter((e) => e.type === "Hourly").length,
            in_.filter((e) => e.type === "Salaried").length,
          ];
        }),
      };

    case "pto-balances":
      return {
        def,
        columns: ["Employee", "Department", "Vacation Days", "Sick Days"],
        rows: employees
          .filter((e) => e.status === "Active")
          .map((e) => [fullName(e), e.department, e.ptoBalance.vacation, e.ptoBalance.sick]),
        note: "Average vacation balance: 10.6 days.",
      };

    case "compensation-summary":
      return {
        def,
        columns: ["Department", "Employees", "Avg Hourly Rate", "Avg Salary"],
        rows: departments.map((d) => {
          const in_ = employees.filter((e) => e.department === d);
          const hourly = in_.filter((e) => e.payRate);
          const salaried = in_.filter((e) => e.salary);
          const avgRate = hourly.length
            ? hourly.reduce((a, e) => a + (e.payRate ?? 0), 0) / hourly.length
            : 0;
          const avgSalary = salaried.length
            ? salaried.reduce((a, e) => a + (e.salary ?? 0), 0) / salaried.length
            : 0;
          return [
            d,
            in_.length,
            avgRate ? fmtCurrency(avgRate, { cents: true }) : "—",
            avgSalary ? fmtCurrency(avgSalary) : "—",
          ];
        }),
      };

    case "new-hire":
      return {
        def,
        columns: ["Employee", "Title", "Department", "Start Date"],
        rows: employees
          .filter((e) => e.startDate >= "2026-01-01")
          .sort((a, b) => a.startDate.localeCompare(b.startDate))
          .map((e) => [fullName(e), e.title, e.department, e.startDate]),
        note: "5 hires since January; Taylor Wright starts Jul 14.",
      };

    case "turnover":
      return {
        def,
        chart: {
          type: "line",
          format: "number",
          title: "Headcount trend",
          data: monthlyMetrics.map((m) => ({ label: m.month, value: m.headcount })),
        },
        columns: ["Month", "Headcount", "New Hires", "Departures"],
        rows: monthlyMetrics.map((m) => [`${m.month} 2026`, m.headcount, m.newHires, m.departures]),
        note: "3 departures in 6 months — 4.3% annualized turnover, well below the industry average (~15%).",
      };

    case "time-tracking":
      return {
        def,
        columns: ["Employee", "Department", "Total Hours", "OT Hours"],
        // Populated by the page from live timesheet state.
        rows: [],
      };

    case "benefits-enrollment":
      return {
        def,
        columns: ["Plan", "Enrolled", "Eligible", "Enrollment Rate"],
        rows: [
          ["Medical — PPO 500", 41, 70, "59%"],
          ["Medical — HDHP + HSA", 18, 70, "26%"],
          ["Dental", 52, 70, "74%"],
          ["Vision", 47, 70, "67%"],
          ["401(k)", 44, 70, "63%"],
        ],
        note: "Open enrollment window opens Jul 15. The agent will send reminders to the 11 employees with no medical election.",
      };

    case "gl-export":
      return {
        def,
        columns: ["GL Account", "Description", "Debit", "Credit"],
        rows: [
          ["6000", "Salaries & Wages", fmtCurrency(386420), "—"],
          ["6010", "Overtime Wages", fmtCurrency(7900), "—"],
          ["6100", "Payroll Taxes", fmtCurrency(30170), "—"],
          ["6200", "Benefits Expense", fmtCurrency(24710), "—"],
          ["2100", "Wages Payable", "—", fmtCurrency(394320)],
          ["2110", "Payroll Liabilities", "—", fmtCurrency(54880)],
        ],
        note: "June 2026 payroll journal. Export to CSV for your accounting system.",
      };

    case "expense-report":
      return {
        def,
        columns: ["Employee", "Category", "Amount", "Date", "Status"],
        rows: expenses.map((x) => [
          fullName(getEmployee(x.employeeId)),
          x.category,
          fmtCurrency(x.amount, { cents: true }),
          x.date,
          x.status === "auto_approved" ? "Auto-approved" : x.status === "needs_review" ? "Needs review" : x.status,
        ]),
      };

    case "compliance-status":
      return {
        def,
        columns: ["Item", "Due", "Status"],
        rows: [
          ["Q2 Form 941 (federal payroll tax)", "Jul 31, 2026", "On track — reconciled through Jun 30"],
          ["Indiana SUTA quarterly filing", "Jul 31, 2026", "On track"],
          ["I-9 — Taylor Wright (new hire)", "Jul 14, 2026", "Awaiting employee — 2 reminders sent"],
          ["OSHA 300A posting", "Feb 1, 2027", "Not yet due"],
          ["ACA 1095-C distribution", "Mar 2, 2027", "Not yet due"],
        ],
      };

    default:
      return { def, columns: [], rows: [] };
  }
}
