import type { AgentLogEntry } from "@/lib/types";

/**
 * Chronological audit trail of agent actions over the last 7 days.
 * Every entry carries the agent's reasoning and the policy it applied.
 */
export const agentLog: AgentLogEntry[] = [
  // ---- Today, Tue Jul 7 ----
  {
    id: "log_701",
    timestamp: "2026-07-07T06:02:00",
    type: "timesheet",
    title: "Reviewed 53 timesheets for pay period Jun 22 – Jul 5",
    details: [
      "47 auto-approved · 6 flagged for human review",
      "Flags: 2 missed clock-outs, 3 overtime alerts, 1 schedule deviation",
      "Policy: Timesheet Review Policy (auto-approve when no anomalies)",
    ],
    status: "done",
  },
  {
    id: "log_702",
    timestamp: "2026-07-07T06:04:00",
    type: "pto",
    title: "Approved PTO: Jane Doe",
    details: [
      "Vacation, Jul 14–18 (5 days)",
      "Reason: Within policy, no coverage conflicts",
      "Policy: PTO Approval (12 vacation days remaining)",
    ],
    status: "done",
  },
  {
    id: "log_703",
    timestamp: "2026-07-07T06:04:00",
    type: "pto",
    title: "Approved PTO: Mark Robinson",
    details: [
      "Sick, Jul 10 (1 day)",
      "Reason: Sick leave requires no approval under policy",
      "Policy: PTO Approval — sick leave clause",
    ],
    status: "done",
  },
  {
    id: "log_704",
    timestamp: "2026-07-07T06:04:00",
    type: "pto",
    title: "Approved PTO: Alex Kim",
    details: [
      "Vacation, Jul 15 (1 day)",
      "Reason: Within policy, no conflicts (18 days remaining)",
      "Policy: PTO Approval",
    ],
    status: "done",
  },
  {
    id: "log_705",
    timestamp: "2026-07-07T06:04:00",
    type: "pto",
    title: "Approved PTO: Chris Brown",
    details: [
      "Vacation, Jul 21 (1 day)",
      "Reason: Within policy, no conflicts (10 days remaining)",
      "Policy: PTO Approval",
    ],
    status: "done",
  },
  {
    id: "log_706",
    timestamp: "2026-07-07T06:05:00",
    type: "pto",
    title: "Flagged PTO: Mike Chen",
    details: [
      "Vacation, Jul 21–25 (5 days)",
      "Reason: Sarah Mitchell already off Jul 20–22. Operations coverage minimum (2) not met on Jul 21.",
      "Suggested resolution: approve Jul 22–25, ask Mike to shift start by one day",
    ],
    status: "awaiting_review",
  },
  {
    id: "log_707",
    timestamp: "2026-07-07T06:10:00",
    type: "reminder",
    title: "Sent onboarding reminder: Taylor Wright",
    details: [
      "New hire, HR Generalist — starts Jul 14",
      "Items remaining: I-9 verification, direct deposit setup",
      "Second reminder; first sent Jul 2",
    ],
    status: "done",
  },
  {
    id: "log_708",
    timestamp: "2026-07-07T06:10:00",
    type: "expense",
    title: "Flagged expense: Tom Henderson — $847.00",
    details: [
      "Equipment (wet vac replacement, Nora property)",
      "Reason: Exceeds $500 auto-approval limit. Receipt attached, vendor verified.",
      "Policy: Expense Approval Policy",
    ],
    status: "awaiting_review",
  },
  {
    id: "log_709",
    timestamp: "2026-07-07T06:12:00",
    type: "insight",
    title: "Insight: Warehouse overtime trending up",
    details: [
      "Warehouse OT is +34% vs. the prior pay period (Maria Santos, David Park)",
      "Driver appears to be Saturday coverage after two departures in May",
      "Suggestion: review Saturday staffing before the next schedule is posted",
    ],
    status: "done",
  },
  {
    id: "log_710",
    timestamp: "2026-07-07T06:15:00",
    type: "compliance",
    title: "Compliance: payroll deadline reminder scheduled",
    details: [
      "Payroll for period Jun 22 – Jul 5 must be submitted by Wed, Jul 8, 5:00 PM",
      "6 flagged timesheets must be resolved before sync",
    ],
    status: "done",
  },

  {
    id: "log_711",
    timestamp: "2026-07-07T06:20:00",
    type: "payroll",
    title: "Ran payroll pre-flight QA (14 checks)",
    details: [
      "Pay period Jun 22 – Jul 5 · Gross ~$168K · Pay date Fri, Jul 10",
      "12 checks passed · 2 anomalies flagged for review",
      "Policy: agent prepares payroll but never submits it",
    ],
    status: "done",
  },
  {
    id: "log_712",
    timestamp: "2026-07-07T06:22:00",
    type: "payroll",
    title: "Flagged pay anomaly: Jake Thompson gross +30%",
    details: [
      "This run $3,750 vs 6-run average $2,885",
      "Driver: 16 hrs overtime premium (non-exempt)",
    ],
    status: "awaiting_review",
  },
  {
    id: "log_713",
    timestamp: "2026-07-07T06:22:00",
    type: "payroll",
    title: "Flagged unverified direct deposit: Ben Rowe",
    details: [
      "Bank account changed Jun 30 · Prenote clears Jul 9 (after cutoff)",
      "Recommendation: paper check for this run only",
    ],
    status: "awaiting_review",
  },
  {
    id: "log_714",
    timestamp: "2026-07-07T06:25:00",
    type: "benefits",
    title: "Benefits: 11 employees have no medical election",
    details: [
      "Open enrollment opens Jul 15 · Materials sent Jul 3",
      "Reminders scheduled for Jul 8 and Jul 14",
      "1 qualifying life event pending: Maria Santos (window closes Jul 20)",
    ],
    status: "done",
  },

  // ---- Mon Jul 6 ----
  {
    id: "log_601",
    timestamp: "2026-07-06T06:01:00",
    type: "timesheet",
    title: "Mid-period timesheet scan",
    details: [
      "51 of 53 timesheets tracking normally",
      "Early flag: Jake Thompson pacing toward 50+ hrs for the second week",
    ],
    status: "done",
  },
  {
    id: "log_602",
    timestamp: "2026-07-06T07:30:00",
    type: "reminder",
    title: "Sent clock-out reminders: Sarah Martinez, Li Wang",
    details: [
      "Both have an open shift with no clock-out recorded",
      "Auto-reminder per Timesheet Review Policy",
    ],
    status: "done",
  },
  {
    id: "log_603",
    timestamp: "2026-07-06T09:00:00",
    type: "compliance",
    title: "Compliance: I-9 reminder sent",
    details: [
      "Taylor Wright — I-9 section 1 must be complete by first day (Jul 14)",
      "Reminder sent to employee and HR (Gloria Sandoval)",
    ],
    status: "done",
  },
  {
    id: "log_604",
    timestamp: "2026-07-06T14:20:00",
    type: "expense",
    title: "Approved expense: Lisa Park — $124.50",
    details: ["Office Supplies · Receipt attached · Within policy"],
    status: "done",
  },

  // ---- Sun Jul 5 ----
  {
    id: "log_501",
    timestamp: "2026-07-05T06:00:00",
    type: "timesheet",
    title: "Pay period closed: Jun 22 – Jul 5",
    details: [
      "Final timesheets locked for review",
      "Full review scheduled for Tue Jul 7, 6:00 AM",
    ],
    status: "done",
  },
  {
    id: "log_502",
    timestamp: "2026-07-05T06:05:00",
    type: "report",
    title: "Generated weekly hours summary",
    details: ["Delivered to Denise Coleman, Frank Delgado, Jane Doe"],
    status: "done",
  },

  // ---- Fri Jul 3 ----
  {
    id: "log_401",
    timestamp: "2026-07-03T08:15:00",
    type: "expense",
    title: "Approved expense: Jake Thompson — $67.80",
    details: ["Travel — Meals · Receipt attached · Within policy"],
    status: "done",
  },
  {
    id: "log_402",
    timestamp: "2026-07-03T09:00:00",
    type: "reminder",
    title: "Sent benefits enrollment preview",
    details: [
      "Open enrollment window opens Jul 15",
      "Preview sent to all 70 employees per Notifications policy",
    ],
    status: "done",
  },
  {
    id: "log_403",
    timestamp: "2026-07-03T11:40:00",
    type: "insight",
    title: "Insight: PTO coverage tight week of Jul 20",
    details: [
      "3 approved or pending requests overlap Jul 20–22 in Operations",
      "Watching for further requests that would break coverage minimums",
    ],
    status: "done",
  },

  // ---- Thu Jul 2 ----
  {
    id: "log_301",
    timestamp: "2026-07-02T06:30:00",
    type: "reminder",
    title: "Sent onboarding checklist: Taylor Wright",
    details: [
      "New hire packet: I-9, W-4, direct deposit, handbook acknowledgment",
      "Start date Jul 14 · HR Generalist",
    ],
    status: "done",
  },
  {
    id: "log_302",
    timestamp: "2026-07-02T10:05:00",
    type: "expense",
    title: "Approved expense: Sarah Martinez — $215.00",
    details: ["Training (forklift recertification) · Pre-approved budget"],
    status: "done",
  },
  {
    id: "log_303",
    timestamp: "2026-07-02T15:45:00",
    type: "pto",
    title: "Approved PTO: Omar Haddad",
    details: ["Personal, Jul 9 (1 day) · Within policy, coverage confirmed"],
    status: "done",
  },

  // ---- Wed Jul 1 ----
  {
    id: "log_201",
    timestamp: "2026-07-01T06:00:00",
    type: "compliance",
    title: "Quarterly tax filing checkpoint",
    details: [
      "Q2 941 filing due Jul 31 — payroll records reconciled through Jun 30",
      "No discrepancies found",
    ],
    status: "done",
  },
  {
    id: "log_202",
    timestamp: "2026-07-01T08:20:00",
    type: "timesheet",
    title: "Detected missed clock-out: Sarah Martinez",
    details: [
      "Open shift from 12:02 PM Jul 1 · Reminder sent same day",
      "Escalated to pay-period review queue",
    ],
    status: "done",
  },
  {
    id: "log_203",
    timestamp: "2026-07-01T13:10:00",
    type: "report",
    title: "Generated monthly payroll summary: June 2026",
    details: ["Total payroll $449,200 · OT $7,900 · Delivered to Marcus Webb"],
    status: "done",
  },
];
