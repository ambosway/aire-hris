"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/lib/store";
import { Badge, Button, Card, EmptyState, SectionLabel } from "@/components/shared/ui";
import { payPeriod } from "@/data/timesheets";
import { fmtCurrency } from "@/lib/utils";

/** "Needs Your Attention" — the core review-and-approve loop. */
export function AttentionSection() {
  const { timesheets, pto, expenses, resolveExpense } = useApp();

  const flaggedTs = timesheets.filter((t) => t.status === "flagged");
  const ptoConflicts = pto.filter((r) => r.status === "needs_review");
  const flaggedExpenses = expenses.filter((x) => x.status === "needs_review");
  const count = (flaggedTs.length ? 1 : 0) + ptoConflicts.length + flaggedExpenses.length;

  return (
    <section>
      <SectionLabel count={count}>Needs Your Attention</SectionLabel>

      {count === 0 ? (
        <div className="mt-4">
          <EmptyState
            tone="success"
            title="All caught up!"
            detail="Your agent is handling the rest. New items will appear here when they need a human decision."
          />
        </div>
      ) : (
        <div className="stagger mt-4 grid gap-4 md:grid-cols-2">
          {flaggedTs.length > 0 && (
            <Card accent="warning" className="flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-medium text-aire-midnight">Review timesheets</h3>
                <Badge variant="warning">Needs Review</Badge>
              </div>
              <p className="mt-2 flex-1 text-sm text-aire-slate">
                {flaggedTs.length} timesheet{flaggedTs.length === 1 ? "" : "s"} flagged · Pay
                period: {payPeriod.label} · Payroll due: {payPeriod.payrollDue}
              </p>
              <div className="mt-4">
                <Link
                  href="/time/timesheets"
                  className="inline-flex items-center gap-1 text-sm font-medium text-aire-primary hover:underline"
                >
                  Review <ArrowRight size={14} strokeWidth={2} />
                </Link>
              </div>
            </Card>
          )}

          {ptoConflicts.map((r) => (
            <Card key={r.id} accent="warning" className="flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-medium text-aire-midnight">PTO conflict</h3>
                <Badge variant="warning">Needs Review</Badge>
              </div>
              <p className="mt-2 flex-1 text-sm text-aire-slate">
                Mike Chen and Sarah Mitchell would both be off Jul 21. Operations coverage
                minimum is 2 — with both out, coverage drops to 1.
              </p>
              <div className="mt-4">
                <Link
                  href="/time/pto"
                  className="inline-flex items-center gap-1 text-sm font-medium text-aire-primary hover:underline"
                >
                  Review <ArrowRight size={14} strokeWidth={2} />
                </Link>
              </div>
            </Card>
          ))}

          {flaggedExpenses.map((x) => (
            <Card key={x.id} accent="warning" className="flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-medium text-aire-midnight">Expense over limit</h3>
                <Badge variant="warning">Needs Review</Badge>
              </div>
              <p className="mt-2 flex-1 text-sm text-aire-slate">
                Tom Henderson submitted {fmtCurrency(x.amount, { cents: true })} (limit: $500).
                Receipt attached. Category: {x.category}.
              </p>
              <div className="mt-4 flex gap-2">
                <Button variant="primary" onClick={() => resolveExpense(x.id, "approve")}>
                  Approve
                </Button>
                <Button onClick={() => resolveExpense(x.id, "decline")}>Decline</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
