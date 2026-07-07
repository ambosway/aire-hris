import type { PTORequest } from "@/lib/types";

/**
 * PTO pipeline. Overnight the agent auto-approved 4 in-policy requests and
 * flagged 1 (Mike Chen — coverage conflict). A few previously approved
 * requests cover the current week (used by the chat panel).
 */
export const ptoRequests: PTORequest[] = [
  // ---- Flagged for human review ----
  {
    id: "pto_005",
    employeeId: "emp_004", // Mike Chen
    type: "Vacation",
    startDate: "2026-07-21",
    endDate: "2026-07-25",
    dateLabel: "Jul 21–25",
    days: 5,
    balanceRemaining: 8,
    status: "needs_review",
    agentNote: "Flagged: team coverage conflict on Jul 21.",
    conflict:
      "Sarah Mitchell is already off Jul 20–22. Your coverage minimum for Operations is 2 people — with both out on Jul 21, coverage = 1.",
    recommendation:
      "Approve Jul 22–25 and ask Mike to shift his start by one day. Or override if coverage can flex.",
    modifiedLabel: "Jul 22–25",
  },

  // ---- Auto-approved overnight ----
  {
    id: "pto_001",
    employeeId: "emp_003", // Jane Doe
    type: "Vacation",
    startDate: "2026-07-14",
    endDate: "2026-07-18",
    dateLabel: "Jul 14–18",
    days: 5,
    balanceRemaining: 12,
    status: "auto_approved",
    agentNote: "Within policy · No conflicts · 12 days remaining",
  },
  {
    id: "pto_002",
    employeeId: "emp_013", // Mark Robinson
    type: "Sick",
    startDate: "2026-07-10",
    endDate: "2026-07-10",
    dateLabel: "Jul 10",
    days: 1,
    balanceRemaining: 5,
    status: "auto_approved",
    agentNote: "Sick leave policy · No approval required",
  },
  {
    id: "pto_003",
    employeeId: "emp_014", // Alex Kim
    type: "Vacation",
    startDate: "2026-07-15",
    endDate: "2026-07-15",
    dateLabel: "Jul 15",
    days: 1,
    balanceRemaining: 18,
    status: "auto_approved",
    agentNote: "Within policy · No conflicts · 18 days remaining",
  },
  {
    id: "pto_004",
    employeeId: "emp_015", // Chris Brown
    type: "Vacation",
    startDate: "2026-07-21",
    endDate: "2026-07-21",
    dateLabel: "Jul 21",
    days: 1,
    balanceRemaining: 10,
    status: "auto_approved",
    agentNote: "Within policy · No conflicts · 10 days remaining",
  },

  // ---- Previously approved (context for conflicts & "who's out this week") ----
  {
    id: "pto_000",
    employeeId: "emp_023", // Sarah Mitchell
    type: "Vacation",
    startDate: "2026-07-20",
    endDate: "2026-07-22",
    dateLabel: "Jul 20–22",
    days: 3,
    balanceRemaining: 7,
    status: "approved",
    agentNote: "Approved Jun 29 · Within policy at time of request",
  },
  {
    id: "pto_006",
    employeeId: "emp_024", // Dana Foster
    type: "Vacation",
    startDate: "2026-07-06",
    endDate: "2026-07-10",
    dateLabel: "Jul 6–10",
    days: 5,
    balanceRemaining: 6,
    status: "approved",
    agentNote: "Approved Jun 22 · Within policy · Coverage confirmed",
  },
  {
    id: "pto_007",
    employeeId: "emp_025", // Omar Haddad
    type: "Personal",
    startDate: "2026-07-09",
    endDate: "2026-07-09",
    dateLabel: "Jul 9",
    days: 1,
    balanceRemaining: 11,
    status: "approved",
    agentNote: "Approved Jul 1 · Within policy",
  },
];

/** People out during the current week (Mon Jul 6 – Sun Jul 12). */
export const outThisWeek = ["pto_006", "pto_007", "pto_002"];
