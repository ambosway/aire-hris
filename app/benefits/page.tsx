"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle, Search } from "lucide-react";
import { useApp } from "@/lib/store";
import { Badge, Button, Card, PageTitle, SectionLabel } from "@/components/shared/ui";
import { AireChart } from "@/components/shared/charts";
import { getEmployee } from "@/data/employees";
import {
  benefitPlans,
  employerMonthlyCost,
  enrollmentRows,
  enrollmentWindow,
  qleItems,
} from "@/data/benefits";
import { cn, fmtCurrency, fullName } from "@/lib/utils";

export default function BenefitsPage() {
  const { benefitsRemindersSent, sendBenefitsReminders, qleResolved, resolveQle, pushToast } =
    useApp();
  const [query, setQuery] = useState("");
  const [qleLeaving, setQleLeaving] = useState<Record<string, boolean>>({});

  const openQle = qleItems.filter((q) => !qleResolved[q.id]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrollmentRows.filter((r) => {
      if (!q) return true;
      const e = getEmployee(r.employeeId);
      return fullName(e).toLowerCase().includes(q) || e.department.toLowerCase().includes(q);
    });
  }, [query]);

  function handleQle(id: string, action: string) {
    setQleLeaving((m) => ({ ...m, [id]: true }));
    setTimeout(
      () =>
        resolveQle(
          id,
          `Benefits: ${action} — Maria Santos (QLE)`,
          action === "Send election form"
            ? "✅ Election form sent to Maria with the Jul 20 deadline highlighted"
            : "Marked handled"
        ),
      220
    );
  }

  return (
    <div>
      <PageTitle
        title="Benefits"
        subtitle={
          <>
            Open enrollment: <span className="font-medium text-aire-midnight">{enrollmentWindow.opens} – {enrollmentWindow.closes}</span> ·
            Materials sent {enrollmentWindow.materialsSent}
          </>
        }
      />

      {/* Agent summary */}
      <div className="rounded-xl border-l-[3px] border-l-aire-agent bg-aire-agent-soft p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">
          ⚡ Agent Summary
        </p>
        <p className="mt-1.5 text-[15px] leading-6 text-aire-midnight">
          59 of 70 employees have a medical election. <strong>{enrollmentWindow.noElectionCount} have none</strong> —
          I&apos;ll remind them on Jul 8 and again Jul 14 before the window opens. Employer cost is
          currently {fmtCurrency(employerMonthlyCost)}/mo across all plans.
        </p>
        <div className="mt-3">
          {benefitsRemindersSent ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-aire-success">
              <CheckCircle size={15} strokeWidth={1.75} /> Reminders sent to 11 employees
            </span>
          ) : (
            <button
              onClick={sendBenefitsReminders}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-aire-agent transition-colors duration-150 hover:bg-white/60"
            >
              Send reminders now instead →
            </button>
          )}
        </div>
      </div>

      {/* QLE attention items */}
      {openQle.length > 0 && (
        <div className="mt-8">
          <SectionLabel count={openQle.length}>Needs Your Attention</SectionLabel>
          <div className="mt-4 space-y-4">
            {openQle.map((item) => (
              <Card key={item.id} accent="warning" className={cn(qleLeaving[item.id] && "animate-collapse")}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-medium text-aire-midnight">{item.title}</h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-aire-warning">
                      <AlertTriangle size={14} strokeWidth={1.75} />
                      {item.detail}
                    </p>
                  </div>
                  <Badge variant="warning">Needs Review</Badge>
                </div>
                <div className="mt-4 rounded-lg bg-aire-agent-soft px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">
                    ⚡ Agent note
                  </p>
                  <p className="mt-1 text-sm leading-6 text-aire-midnight">{item.agentNote}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button variant="primary" onClick={() => handleQle(item.id, item.primaryAction)}>
                    {item.primaryAction}
                  </Button>
                  <Button onClick={() => handleQle(item.id, item.secondaryAction)}>
                    {item.secondaryAction}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Plans */}
      <div className="mt-8">
        <SectionLabel>Plans</SectionLabel>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefitPlans.map((plan) => {
            const pct = Math.round((plan.enrolled / plan.eligible) * 100);
            return (
              <Card key={plan.id} className="flex flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[15px] font-medium text-aire-midnight">{plan.name}</h3>
                  <Badge variant="primary">{plan.category}</Badge>
                </div>
                <p className="mt-0.5 text-[13px] text-aire-slate">{plan.note}</p>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-xl font-semibold text-aire-midnight">{plan.enrolled}</span>
                  <span className="text-[13px] text-aire-slate">of {plan.eligible} enrolled · {pct}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-aire-border-subtle">
                  <div className="h-full rounded-full bg-aire-primary" style={{ width: `${pct}%` }} />
                </div>
                <div className="mt-4 flex justify-between border-t border-aire-border-subtle pt-3 text-[13px]">
                  <span className="text-aire-slate">Employee: <span className="font-mono text-aire-midnight">{plan.employeeMonthly}</span></span>
                  {plan.employerMonthly > 0 && (
                    <span className="text-aire-slate">Employer: <span className="font-mono text-aire-midnight">${plan.employerMonthly}/mo</span></span>
                  )}
                </div>
              </Card>
            );
          })}

          {/* Cost chart fills the last grid cell */}
          <Card className="p-5">
            <AireChart
              spec={{
                type: "bar",
                format: "currency",
                title: "Monthly employer cost by plan",
                data: benefitPlans
                  .filter((p) => p.employerMonthly > 0)
                  .map((p) => ({
                    label: p.name.replace("Medical — ", ""),
                    value: p.enrolled * p.employerMonthly,
                  })),
              }}
              height={180}
            />
          </Card>
        </div>
      </div>

      {/* Enrollment table */}
      <div className="mt-8">
        <SectionLabel count={rows.length}>Enrollment by Employee</SectionLabel>
        <div className="mb-3 mt-3 flex h-9 max-w-xs items-center gap-2 rounded-lg border border-aire-border bg-aire-white px-3 focus-within:border-aire-primary">
          <Search size={15} strokeWidth={1.5} className="text-aire-slate" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-aire-slate"
          />
        </div>
        <Card className="p-0">
          <div className="thin-scroll max-h-[480px] overflow-y-auto px-6 py-2">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-aire-white">
                <tr className="border-b border-aire-border">
                  {["Employee", "Dept", "Medical", "Dental", "Vision", "401(k)"].map((h) => (
                    <th key={h} className="py-2.5 pr-4 text-xs font-medium uppercase tracking-wide text-aire-slate">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const e = getEmployee(r.employeeId);
                  return (
                    <tr key={r.employeeId} className="border-b border-aire-border-subtle last:border-0">
                      <td className="py-2.5 pr-4 font-medium text-aire-midnight">{fullName(e)}</td>
                      <td className="py-2.5 pr-4 text-aire-slate">{e.department}</td>
                      <td className="py-2.5 pr-4">
                        {r.medical === "Waived" ? (
                          <Badge variant="warning">Waived</Badge>
                        ) : r.medical === "Not yet eligible" ? (
                          <Badge variant="neutral">Eligible Aug 1</Badge>
                        ) : (
                          <span className="text-aire-midnight">{r.medical}</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-4 text-aire-slate">{r.dental ? "✓" : "—"}</td>
                      <td className="py-2.5 pr-4 text-aire-slate">{r.vision ? "✓" : "—"}</td>
                      <td className="py-2.5 pr-4 font-mono text-[13px] text-aire-slate">
                        {r.deferral ? `${r.deferral}%` : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
        <p className="mt-2 text-xs text-aire-slate">
          Elections are read-only here — employees change them in the enrollment portal.{" "}
          <button
            className="font-medium text-aire-primary hover:underline"
            onClick={() => pushToast("Enrollment portal opens Jul 15 (demo)")}
          >
            Preview portal
          </button>
        </p>
      </div>
    </div>
  );
}
