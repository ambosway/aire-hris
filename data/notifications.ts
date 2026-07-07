import type { AppNotification, UpcomingEvent } from "@/lib/types";

export const notifications: AppNotification[] = [
  {
    id: "ntf_001",
    title: "6 timesheets need review",
    detail: "Pay period Jun 22 – Jul 5 · Payroll due Wed",
    href: "/time/timesheets",
    time: "5 min ago",
    read: false,
  },
  {
    id: "ntf_002",
    title: "PTO conflict needs a decision",
    detail: "Mike Chen, Jul 21–25 — Operations coverage",
    href: "/time/pto",
    time: "1 hr ago",
    read: false,
  },
  {
    id: "ntf_003",
    title: "Expense over limit",
    detail: "Tom Henderson — $847.00 equipment purchase",
    href: "/",
    time: "1 hr ago",
    read: false,
  },
  {
    id: "ntf_004",
    title: "Payroll run due Wednesday",
    detail: "Resolve flagged timesheets before syncing",
    href: "/time/timesheets",
    time: "3 hrs ago",
    read: true,
  },
  {
    id: "ntf_005",
    title: "Benefits enrollment opens Jul 15",
    detail: "The agent will send reminders automatically",
    href: "/reports/benefits-enrollment",
    time: "1 day ago",
    read: true,
  },
];

export const upcomingEvents: UpcomingEvent[] = [
  { id: "up_001", icon: "payroll", label: "Payroll run due", date: "Wed, Jul 8" },
  { id: "up_002", icon: "benefits", label: "Benefits enrollment window opens", date: "Jul 15" },
  { id: "up_003", icon: "tax", label: "Quarterly tax filing (Form 941)", date: "Jul 31" },
  { id: "up_004", icon: "celebration", label: "Maria Santos — 3rd work anniversary", date: "Jul 12" },
];
