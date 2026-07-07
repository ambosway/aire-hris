import type { Timesheet, TimesheetDay } from "@/lib/types";
import { employees } from "./employees";

/**
 * Current pay period: Mon Jun 22 – Sun Jul 5, 2026 (bi-weekly).
 * Timesheets exist for all 52 active hourly employees plus Jake Thompson
 * (salaried non-exempt) = 53 timesheets. 47 auto-approved, 6 flagged.
 */

export const payPeriod = {
  label: "Jun 22 – Jul 5",
  endLabel: "Jul 5",
  payrollDue: "Wed, Jul 8",
};

const W1_DATES = ["2026-06-22", "2026-06-23", "2026-06-24", "2026-06-25", "2026-06-26", "2026-06-27"];
const W2_DATES = ["2026-06-29", "2026-06-30", "2026-07-01", "2026-07-02", "2026-07-03", "2026-07-04"];
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function week(
  dates: string[],
  hours: (number | null)[],
  overrides: Record<number, Partial<TimesheetDay>> = {}
): TimesheetDay[] {
  return dates.map((date, i) => ({
    date,
    label: DAY_LABELS[i],
    hours: hours[i],
    ...overrides[i],
  }));
}

function sumKnown(days: TimesheetDay[]): number {
  return days.reduce((acc, d) => acc + (d.hours ?? 0), 0);
}

function build(
  employeeId: string,
  week1: TimesheetDay[],
  week2: TimesheetDay[],
  flag?: Timesheet["flag"]
): Timesheet {
  const w1 = sumKnown(week1);
  const w2 = sumKnown(week2);
  return {
    id: `ts_${employeeId}`,
    employeeId,
    week1,
    week2,
    totalHours: w1 + w2,
    otHours: Math.max(0, w1 - 40) + Math.max(0, w2 - 40),
    flag,
    status: flag ? "flagged" : "auto_approved",
  };
}

/* ---- The 6 flagged timesheets ---- */

const flagged: Timesheet[] = [
  build(
    "emp_001", // Sarah Martinez — missed clock-out
    week(W1_DATES, [8, 8, 8, 8, 8, 0]),
    week(W2_DATES, [8, 8, null, 8, 7.5, 0], {
      2: { clockIn: "12:02 PM", note: "No clock-out recorded" },
    }),
    {
      type: "missed_clockout",
      title: "Missed clock-out on Jul 1 (Wed)",
      agentNote:
        "Sarah clocked in at 12:02 PM on Jul 1 but never clocked out. Based on her average shift length (8.1 hrs), the estimated clock-out would be 8:12 PM — 8.0 hrs for Wednesday.",
      suggestedHours: 8.0,
    }
  ),
  build(
    "emp_002", // Jake Thompson — high overtime, 3rd consecutive period
    week(W1_DATES, [9, 9, 9, 8.5, 8.5, 0]),
    week(W2_DATES, [9.5, 10, 9, 9.5, 8, 6]),
    {
      type: "overtime",
      title: "Overtime — 12 hrs over threshold last week",
      agentNote:
        "Jake logged 52 hrs last week (12 OT) and has averaged 48 hrs/week for the last 3 pay periods. This exceeds your company's 10 hr/week OT alert threshold.",
    }
  ),
  build(
    "emp_006", // Li Wang — missed clock-out
    week(W1_DATES, [8, 8, 8, 8, 8, null], {
      5: { clockIn: "7:58 AM", note: "No clock-out recorded" },
    }),
    week(W2_DATES, [8, 8, 8, 8, 8, 0]),
    {
      type: "missed_clockout",
      title: "Missed clock-out on Jun 27 (Sat)",
      agentNote:
        "Li clocked in at 7:58 AM for the Saturday shift but never clocked out. Saturday shifts in Warehouse average 6.2 hrs — estimated clock-out 2:10 PM, or 6.0 hrs.",
      suggestedHours: 6.0,
    }
  ),
  build(
    "emp_007", // Maria Santos — high overtime
    week(W1_DATES, [8, 8, 8, 8, 8, 0]),
    week(W2_DATES, [9, 9.5, 8.5, 9, 8, 4]),
    {
      type: "overtime",
      title: "Overtime — 8 hrs over threshold last week",
      agentNote:
        "Maria logged 48 hrs last week (8 OT), driven by extra coverage for the Castleton property move-outs. First OT flag for Maria this quarter.",
    }
  ),
  build(
    "emp_008", // David Park — high overtime
    week(W1_DATES, [8, 8, 8, 8, 8, 0]),
    week(W2_DATES, [9, 9, 8.5, 8.5, 8, 4]),
    {
      type: "overtime",
      title: "Overtime — 7 hrs over threshold last week",
      agentNote:
        "David logged 47 hrs last week (7 OT). Combined with Maria Santos, Warehouse OT is up 34% vs. the prior period — you may want to review Saturday staffing.",
    }
  ),
  build(
    "emp_009", // Ryan O'Brien — schedule deviation
    week(W1_DATES, [8, 8, 8, 8, 8, 0]),
    week(W2_DATES, [8, 8, 8, 8, 8, 0], {
      1: { clockIn: "6:04 AM", clockOut: "2:01 PM", note: "Scheduled 8 AM – 4 PM" },
    }),
    {
      type: "schedule_deviation",
      title: "Schedule deviation on Jun 30 (Tue)",
      agentNote:
        "Ryan worked 6 AM – 2 PM instead of his scheduled 8 AM – 4 PM (2 hrs off schedule; your alert threshold is 30 min). Hours total is unaffected — this may have been an approved swap.",
    }
  ),
];

/* ---- 47 auto-approved timesheets ---- */

// Weekly hour patterns cycled by index: clean 40s plus minor variations (37.5–42)
// that stay under every alert threshold.
const PATTERNS: number[][] = [
  [8, 8, 8, 8, 8, 0], // 40
  [8, 8.5, 8, 8, 7.5, 0], // 40
  [8, 8, 7.5, 8, 8, 0], // 39.5
  [8, 8, 8, 8, 8, 2], // 42 (2 OT — under alert threshold)
  [7.5, 8, 8, 7.5, 8, 0], // 39
  [8, 8, 8, 7, 8, 0], // 39
  [8, 8, 8, 8, 5.5, 0], // 37.5
];

const flaggedIds = new Set(flagged.map((t) => t.employeeId));

const trackedEmployees = employees.filter(
  (e) =>
    (e.type === "Hourly" && e.status === "Active") || e.id === "emp_002" // Jake: salaried non-exempt
);

const autoApproved: Timesheet[] = trackedEmployees
  .filter((e) => !flaggedIds.has(e.id))
  .map((e, i) =>
    build(
      e.id,
      week(W1_DATES, PATTERNS[i % PATTERNS.length]),
      week(W2_DATES, PATTERNS[(i + 3) % PATTERNS.length])
    )
  );

export const timesheets: Timesheet[] = [...flagged, ...autoApproved];

/* ---- Aggregates for the agent summary ---- */

export const timesheetStats = {
  total: timesheets.length,
  flagged: flagged.length,
  autoApproved: autoApproved.length,
  totalHours: timesheets.reduce((a, t) => a + t.totalHours, 0),
  otHours: timesheets.reduce((a, t) => a + t.otHours, 0),
};
