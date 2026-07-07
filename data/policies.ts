import type { Policy } from "@/lib/types";

export const policies: Policy[] = [
  {
    id: "pol_pto",
    name: "PTO Approval Policy",
    rules: [
      "Auto-approve if: employee has sufficient balance AND no team coverage conflict",
      "Flag for review if: team coverage drops below minimum (2 per department)",
      "Always flag if: request is more than 5 consecutive business days",
    ],
    lastUpdated: "Jun 15, 2026",
  },
  {
    id: "pol_expense",
    name: "Expense Approval Policy",
    rules: [
      "Auto-approve if: amount ≤ $500 AND receipt attached AND valid category",
      "Flag for review if: amount > $500 OR missing receipt OR unusual category",
      "Always decline if: duplicate submission detected",
    ],
    lastUpdated: "May 22, 2026",
  },
  {
    id: "pol_timesheet",
    name: "Timesheet Review Policy",
    rules: [
      "Auto-approve if: no anomalies detected",
      "Flag if: missed clock-in/out, overtime > 10 hrs/week, schedule deviation > 30 min",
      "Alert threshold: total weekly hours > 50",
    ],
    lastUpdated: "Jun 1, 2026",
  },
  {
    id: "pol_overtime",
    name: "Overtime Alert Policy",
    rules: [
      "Alert manager if: employee exceeds 10 OT hrs in a week",
      "Alert HR if: employee exceeds 10 OT hrs for 3 consecutive pay periods",
    ],
    lastUpdated: "Jun 1, 2026",
  },
];

export interface PermissionItem {
  id: string;
  label: string;
  mode: "auto" | "manual";
}

export interface PermissionGroup {
  group: string;
  items: PermissionItem[];
}

export const agentPermissions: PermissionGroup[] = [
  {
    group: "Time & Attendance",
    items: [
      { id: "perm_review_ts", label: "Review timesheets", mode: "auto" },
      { id: "perm_approve_ts", label: "Approve clean timesheets", mode: "auto" },
      { id: "perm_flag_ts", label: "Flag timesheet anomalies", mode: "auto" },
      { id: "perm_approve_pto", label: "Approve PTO (within policy)", mode: "auto" },
      { id: "perm_decline_pto", label: "Decline PTO", mode: "manual" },
    ],
  },
  {
    group: "Expenses",
    items: [
      { id: "perm_approve_exp", label: "Approve expenses (within policy)", mode: "auto" },
      { id: "perm_decline_exp", label: "Decline expenses", mode: "manual" },
    ],
  },
  {
    group: "Notifications & Reminders",
    items: [
      { id: "perm_onboarding", label: "Send onboarding reminders", mode: "auto" },
      { id: "perm_compliance", label: "Send compliance deadline alerts", mode: "auto" },
      { id: "perm_payroll_remind", label: "Send payroll deadline reminders", mode: "auto" },
    ],
  },
  {
    group: "Payroll & Benefits",
    items: [
      { id: "perm_payroll_qa", label: "Run payroll pre-flight checks", mode: "auto" },
      { id: "perm_payroll_flag", label: "Flag pay anomalies", mode: "auto" },
      { id: "perm_submit_payroll", label: "Submit payroll", mode: "manual" },
      { id: "perm_benefits_remind", label: "Send benefits enrollment reminders", mode: "auto" },
      { id: "perm_qle", label: "Process qualifying life event changes", mode: "manual" },
    ],
  },
  {
    group: "Reports",
    items: [
      { id: "perm_gen_reports", label: "Generate reports on request", mode: "auto" },
      { id: "perm_sched_reports", label: "Send scheduled reports", mode: "auto" },
      { id: "perm_insights", label: "Surface proactive insights", mode: "auto" },
    ],
  },
];

/** Permissions that can never be flipped to Auto — hardcoded human-only actions. */
export const lockedPermissions = new Set(["perm_submit_payroll"]);
