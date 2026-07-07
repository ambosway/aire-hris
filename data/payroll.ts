import type { PayrollAnomaly, PayrollRunHistoryEntry } from "@/lib/types";
import { employees, getEmployee } from "./employees";
import { timesheets } from "./timesheets";

/**
 * Current payroll run: pay period Jun 22 – Jul 5, submit by Wed Jul 8 5 PM,
 * pay date Fri Jul 10. Gross is computed from the seeded timesheets and
 * salaries so every number on the Payroll page reconciles with the rest of
 * the app. The agent QAs the run; only a human can submit it.
 */

const REIMBURSEMENTS = 407.3; // 3 approved expenses (Lisa, Jake, Sarah)

const hourlyGross = timesheets.reduce((acc, t) => {
  const e = getEmployee(t.employeeId);
  if (!e.payRate) return acc; // Jake (salaried non-exempt) is paid via salary below
  return acc + e.payRate * (t.totalHours - t.otHours) + e.payRate * 1.5 * t.otHours;
}, 0);

const salariedGross = employees
  .filter((e) => e.salary && e.status === "Active")
  .reduce((acc, e) => acc + (e.salary ?? 0) / 26, 0);

const wages = hourlyGross + salariedGross;
const employeeTaxes = wages * 0.213; // blended federal + IN state + FICA withholding
const employerTaxes = wages * 0.0765 + wages * 0.011; // FICA + IN SUTA
const benefitsPerRun = (32234 * 12) / 26; // employer benefits cost, monthly → per run

export const payrollRun = {
  periodLabel: "Jun 22 – Jul 5",
  submitBy: "Wed, Jul 8, 5:00 PM",
  payDate: "Fri, Jul 10",
  grossTotal: wages + REIMBURSEMENTS,
  wages,
  reimbursements: REIMBURSEMENTS,
  employeeTaxes,
  netPay: wages - employeeTaxes + REIMBURSEMENTS,
  employerTaxes,
  benefitsPerRun,
  totalCost: wages + REIMBURSEMENTS + employerTaxes + benefitsPerRun,
  checksRun: 14,
};

/** Gross wages by department for this run. */
export const grossByDepartment = (() => {
  const map = new Map<string, { gross: number; count: number }>();
  for (const t of timesheets) {
    const e = getEmployee(t.employeeId);
    if (!e.payRate) continue;
    const gross = e.payRate * (t.totalHours - t.otHours) + e.payRate * 1.5 * t.otHours;
    const cur = map.get(e.department) ?? { gross: 0, count: 0 };
    map.set(e.department, { gross: cur.gross + gross, count: cur.count + 1 });
  }
  for (const e of employees.filter((x) => x.salary && x.status === "Active")) {
    const cur = map.get(e.department) ?? { gross: 0, count: 0 };
    map.set(e.department, { gross: cur.gross + (e.salary ?? 0) / 26, count: cur.count + 1 });
  }
  return Array.from(map.entries())
    .map(([department, v]) => ({ department, ...v }))
    .sort((a, b) => b.gross - a.gross);
})();

export const payrollAnomalies: PayrollAnomaly[] = [
  {
    id: "anom_jake",
    employeeId: "emp_002",
    severity: "warning",
    title: "Gross pay spike: Jake Thompson",
    detail: "This run: $3,750 · 6-run average: $2,885 (+30%)",
    agentNote:
      "The increase is 16 hrs of overtime premium (Jake is salaried non-exempt). The hours are real — his timesheet was flagged and you approved it. Flagging the dollar impact anyway so payroll never surprises you.",
    primaryAction: "Include as-is",
    secondaryAction: "Hold for review",
    status: "open",
  },
  {
    id: "anom_bank",
    employeeId: "emp_070",
    severity: "warning",
    title: "Unverified direct deposit: Ben Rowe",
    detail: "Bank account changed Jun 30 · Prenote clears Jul 9 — after this run's cutoff",
    agentNote:
      "If we pay to the new account before the prenote clears and it bounces, Ben gets paid 3–5 days late. I recommend a paper check for this run only; direct deposit resumes next run.",
    primaryAction: "Issue paper check",
    secondaryAction: "Keep direct deposit",
    status: "open",
  },
  {
    id: "anom_reimb",
    severity: "info",
    title: "Expense reimbursements added to this run",
    detail: "3 approved expenses · $407.30 total (Lisa Park, Jake Thompson, Sarah Martinez)",
    agentNote:
      "Reimbursements are non-taxable and itemized on pay stubs. Tom Henderson's $847 expense will join this run too if you approve it before Wednesday's cutoff — otherwise it rolls to Jul 24.",
    primaryAction: "Got it",
    status: "open",
  },
];

/** Previous six runs, all paid on time. */
export const payrollHistory: PayrollRunHistoryEntry[] = [
  { payDate: "Jun 26", period: "Jun 8 – Jun 21", gross: 166210, status: "Paid" },
  { payDate: "Jun 12", period: "May 25 – Jun 7", gross: 165780, status: "Paid" },
  { payDate: "May 29", period: "May 11 – May 24", gross: 164930, status: "Paid" },
  { payDate: "May 15", period: "Apr 27 – May 10", gross: 166340, status: "Paid" },
  { payDate: "May 1", period: "Apr 13 – Apr 26", gross: 163980, status: "Paid" },
  { payDate: "Apr 17", period: "Mar 30 – Apr 12", gross: 165210, status: "Paid" },
];
