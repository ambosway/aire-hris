import type { Expense } from "@/lib/types";

export const expenses: Expense[] = [
  {
    id: "exp_001",
    employeeId: "emp_005", // Tom Henderson
    amount: 847.0,
    category: "Equipment",
    date: "2026-07-06",
    status: "needs_review",
    agentNote:
      "Exceeds the $500 auto-approval limit. Receipt attached (Sutherlands Hardware — replacement wet vac for the Nora property). Category and vendor look legitimate.",
    receiptAttached: true,
  },
  {
    id: "exp_002",
    employeeId: "emp_017", // Lisa Park
    amount: 124.5,
    category: "Office Supplies",
    date: "2026-07-05",
    status: "auto_approved",
    agentNote: "Within policy · Receipt attached · Valid category",
    receiptAttached: true,
  },
  {
    id: "exp_003",
    employeeId: "emp_002", // Jake Thompson
    amount: 67.8,
    category: "Travel — Meals",
    date: "2026-07-03",
    status: "auto_approved",
    agentNote: "Within policy · Receipt attached · Valid category",
    receiptAttached: true,
  },
  {
    id: "exp_004",
    employeeId: "emp_001", // Sarah Martinez
    amount: 215.0,
    category: "Training",
    date: "2026-07-02",
    status: "auto_approved",
    agentNote: "Within policy · Receipt attached · Pre-approved training budget",
    receiptAttached: true,
  },
];
