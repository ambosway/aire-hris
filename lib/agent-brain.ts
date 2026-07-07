import type { AgentBlock } from "@/lib/types";
import { employees, getEmployee, headcountByDepartment } from "@/data/employees";
import { monthlyMetrics, quarterOT } from "@/data/reports";
import { ptoRequests, outThisWeek } from "@/data/pto-requests";
import { payrollRun } from "@/data/payroll";
import { benefitPlans, employerMonthlyCost, enrollmentWindow } from "@/data/benefits";
import { fmtCurrency, fullName } from "@/lib/utils";

/**
 * Mock reasoning engine for the chat panel and conversational BI.
 * Pattern-matches common HR questions against the seeded dataset and returns
 * structured response blocks (text, lists, tables, charts, links).
 */
export function answerQuery(raw: string): AgentBlock[] {
  const q = raw.toLowerCase();

  // Overtime: quarter comparison (the demo "wow" answer)
  if (/(overtime|\bot\b).*(quarter|q1|q2)|q1.*q2|last quarter/.test(q) && /overtime|\bot\b|spend/.test(q)) {
    return overtimeQuarterAnswer();
  }

  // A specific employee's overtime
  if (/(jake|thompson)/.test(q) && /(overtime|\bot\b|hours)/.test(q)) {
    return [
      {
        kind: "text",
        text: "Jake Thompson's hours have been climbing for three straight pay periods — he's averaging 48 hrs/week, and last week he hit 52 (12 hrs of overtime).",
      },
      {
        kind: "chart",
        chart: {
          type: "line",
          format: "hours",
          title: "Avg weekly hours by pay period",
          data: [
            { label: "Apr 26", value: 42 },
            { label: "May 10", value: 44 },
            { label: "May 24", value: 46 },
            { label: "Jun 7", value: 47 },
            { label: "Jun 21", value: 49 },
            { label: "Jul 5", value: 52 },
          ],
        },
      },
      {
        kind: "text",
        text: "This is his 3rd consecutive period over the 10 hr/week OT threshold, which triggers an HR alert under your Overtime Alert Policy. His current timesheet is flagged and waiting for you.",
      },
      { kind: "links", links: [{ label: "Review Jake's timesheet", href: "/time/timesheets" }] },
    ];
  }

  // PTO next week
  if (/(pto|time off|vacation|out|off)/.test(q) && /next week/.test(q)) {
    return [
      { kind: "text", text: "2 people are on approved PTO next week (Jul 13–17):" },
      {
        kind: "list",
        items: [
          "Jane Doe — Vacation, Jul 14–18 (Operations)",
          "Alex Kim — Vacation, Jul 15 (Operations)",
        ],
      },
      {
        kind: "text",
        text: "Both were auto-approved — coverage stays above your minimum. The week of Jul 20 is tighter: Mike Chen's pending request would overlap Sarah Mitchell's approved time off.",
      },
      { kind: "links", links: [{ label: "Review Mike's request", href: "/time/pto" }] },
    ];
  }

  // PTO this week
  if (/(pto|time off|vacation)/.test(q) || /who.?s (off|out)/.test(q)) {
    const rows = outThisWeek.map((id) => {
      const r = ptoRequests.find((p) => p.id === id)!;
      const e = getEmployee(r.employeeId);
      return `${fullName(e)} — ${r.type}, ${r.dateLabel} (${e.department})`;
    });
    return [
      { kind: "text", text: `${rows.length} people are on PTO this week:` },
      { kind: "list", items: rows },
      {
        kind: "text",
        text: "Coverage looks fine — all departments are above minimum staffing.",
      },
    ];
  }

  // Headcount
  if (/headcount|how many (people|employees|team)|team size/.test(q)) {
    return [
      {
        kind: "text",
        text: "You have 70 active team members — up from 65 in January (5 net adds). Here's the breakdown:",
      },
      {
        kind: "chart",
        chart: {
          type: "bar",
          format: "number",
          title: "Headcount by department",
          data: headcountByDepartment.map((d) => ({ label: d.department, value: d.count })),
        },
      },
      { kind: "links", links: [{ label: "Open the full report", href: "/reports/headcount-by-department" }] },
    ];
  }

  // Payroll deadline
  if (/payroll/.test(q) && /(due|deadline|remind|when)/.test(q)) {
    return [
      {
        kind: "text",
        text: "Payroll for the period Jun 22 – Jul 5 is due Wednesday, Jul 8 at 5:00 PM. Before you can sync:",
      },
      {
        kind: "list",
        items: [
          "Resolve the 6 flagged timesheets (2 missed clock-outs, 3 OT alerts, 1 schedule deviation)",
          "Approve all & sync to payroll from the Timesheets page",
          "Funds draft Thursday; employees are paid Friday, Jul 10",
        ],
      },
      { kind: "links", links: [{ label: "Go to Timesheets", href: "/time/timesheets" }] },
    ];
  }

  // Salary summary for a team
  if (/(salary|salaries|compensation|comp|pay)\b/.test(q) && /sales/.test(q)) {
    const sales = employees
      .filter((e) => e.department === "Sales")
      .sort((a, b) => (b.salary ?? (b.payRate ?? 0) * 2080) - (a.salary ?? (a.payRate ?? 0) * 2080));
    return [
      { kind: "text", text: "Here's the Sales team's base compensation (8 people):" },
      {
        kind: "table",
        columns: ["Name", "Title", "Base Comp"],
        rows: sales.map((e) => [
          fullName(e),
          e.title,
          e.salary ? fmtCurrency(e.salary) : `${fmtCurrency(e.payRate ?? 0, { cents: true })}/hr`,
        ]),
      },
      {
        kind: "text",
        text: "Total base payroll for Sales is about $538K/yr, excluding commissions.",
      },
    ];
  }

  // Payroll totals / current run
  if (/payroll|pay run/.test(q) && /(total|cost|gross|how much|run|net)/.test(q)) {
    return [
      {
        kind: "text",
        text: `This run (${payrollRun.periodLabel}) grosses ${fmtCurrency(payrollRun.grossTotal)}. Here's the breakdown:`,
      },
      {
        kind: "table",
        columns: ["Line", "Amount"],
        rows: [
          ["Gross pay (incl. reimbursements)", fmtCurrency(payrollRun.grossTotal)],
          ["Employee taxes withheld", `−${fmtCurrency(payrollRun.employeeTaxes)}`],
          ["Net pay to employees", fmtCurrency(payrollRun.netPay)],
          ["Employer taxes & benefits", fmtCurrency(payrollRun.employerTaxes + payrollRun.benefitsPerRun)],
          ["Total cost of this run", fmtCurrency(payrollRun.totalCost)],
        ],
      },
      {
        kind: "text",
        text: "I've run pre-flight QA — 2 anomalies are waiting on you before you submit (due Wed, 5 PM).",
      },
      { kind: "links", links: [{ label: "Open Payroll", href: "/payroll" }] },
    ];
  }

  // Benefits / enrollment
  if (/benefit|enroll|medical|dental|vision|401/.test(q)) {
    return [
      {
        kind: "text",
        text: `Open enrollment opens ${enrollmentWindow.opens} and closes ${enrollmentWindow.closes}. Current enrollment:`,
      },
      {
        kind: "table",
        columns: ["Plan", "Enrolled", "Employee cost"],
        rows: benefitPlans.map((p) => [p.name, `${p.enrolled} of ${p.eligible}`, p.employeeMonthly]),
      },
      {
        kind: "text",
        text: `${enrollmentWindow.noElectionCount} employees have no medical election — I'll remind them Jul 8 and Jul 14. Employer cost is ${fmtCurrency(employerMonthlyCost)}/mo across all plans. One QLE is pending: Maria Santos (window closes Jul 20).`,
      },
      { kind: "links", links: [{ label: "Open Benefits", href: "/benefits" }] },
    ];
  }

  // Anniversaries / birthdays
  if (/anniversar|birthday|celebrat/.test(q)) {
    return [
      { kind: "text", text: "Coming up:" },
      {
        kind: "list",
        items: [
          "Maria Santos — 3rd work anniversary on Jul 12",
          "Taylor Wright starts Jul 14 (new hire, HR Generalist)",
        ],
      },
    ];
  }

  // Generic overtime
  if (/overtime|\bot\b/.test(q)) {
    return overtimeQuarterAnswer();
  }

  // Expense questions
  if (/expense/.test(q)) {
    return [
      {
        kind: "text",
        text: "One expense is waiting on you: Tom Henderson submitted $847.00 for equipment (a wet vac replacement for the Nora property). It's over your $500 auto-approval limit, but the receipt is attached and the vendor checks out. I approved 3 smaller expenses this week totaling $407.30.",
      },
      { kind: "links", links: [{ label: "Review on Home", href: "/" }] },
    ];
  }

  // Fallback
  return [
    {
      kind: "text",
      text: "I can answer questions about your team, payroll, time off, overtime, or anything else in your HR data. A few things you could ask:",
    },
    {
      kind: "list",
      items: [
        "Who's on PTO this week?",
        "What did we spend on overtime last quarter?",
        "Give me a salary summary for the Sales team",
        "When is payroll due?",
      ],
    },
  ];
}

function overtimeQuarterAnswer(): AgentBlock[] {
  const { q1, q2 } = quarterOT;
  const pct = Math.round(((q2.cost - q1.cost) / q1.cost) * 100);
  return [
    { kind: "text", text: `Overtime spending increased ${pct}% from Q1 to Q2.` },
    {
      kind: "list",
      items: [
        `Q1 2026: ${fmtCurrency(q1.cost)} (${q1.hours.toLocaleString()} OT hours)`,
        `Q2 2026: ${fmtCurrency(q2.cost)} (${q2.hours.toLocaleString()} OT hours)`,
      ],
    },
    {
      kind: "chart",
      chart: {
        type: "bar",
        format: "currency",
        title: "OT cost by month",
        data: monthlyMetrics.map((m) => ({ label: m.month, value: m.otCost })),
      },
    },
    {
      kind: "text",
      text: "The increase is driven primarily by the Warehouse department (+34%), where Saturday coverage has required consistent extra hours since May.",
    },
    {
      kind: "list",
      items: [
        "1. Jake Thompson (Sales) — avg 52 hrs/week",
        "2. Maria Santos (Warehouse) — avg 48 hrs/week",
        "3. David Park (Warehouse) — avg 47 hrs/week",
      ],
    },
    { kind: "links", links: [{ label: "Open Overtime Analysis", href: "/reports/overtime-analysis" }] },
  ];
}

export const suggestedQueries = [
  "Headcount by department",
  "What did we spend on overtime last quarter?",
  "Who's on PTO next week?",
];
