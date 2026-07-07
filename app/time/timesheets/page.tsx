"use client";

import { useMemo, useState } from "react";
import { CheckCircle, ChevronDown } from "lucide-react";
import { useApp } from "@/lib/store";
import { TimeTabs } from "@/components/time/time-tabs";
import { TimesheetCard } from "@/components/time/timesheet-card";
import { Badge, Button, Card, EmptyState, PageTitle, SectionLabel } from "@/components/shared/ui";
import { payPeriod } from "@/data/timesheets";
import { getEmployee } from "@/data/employees";
import { cn, fmtCurrency, fmtNumber, fullName } from "@/lib/utils";

type Filter = "all" | "flagged" | "auto";

export default function TimesheetsPage() {
  const { timesheets, approveAllAndSync, payrollSynced } = useApp();
  const [filter, setFilter] = useState<Filter>("all");
  const [tableOpen, setTableOpen] = useState(false);

  const flagged = timesheets.filter((t) => t.status === "flagged");
  const approved = timesheets.filter((t) => t.status !== "flagged");

  // Agent summary aggregates (live — they update as flags are resolved)
  const stats = useMemo(() => {
    const totalHours = timesheets.reduce((a, t) => a + t.totalHours, 0);
    const otHours = timesheets.reduce((a, t) => a + t.otHours, 0);
    const payrollImpact = timesheets.reduce((a, t) => {
      const e = getEmployee(t.employeeId);
      const rate = e.payRate ?? (e.salary ?? 0) / 2080;
      const regular = t.totalHours - t.otHours;
      return a + regular * rate + t.otHours * rate * 1.5;
    }, 0);
    return { totalHours, otHours, payrollImpact };
  }, [timesheets]);

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "flagged", label: `Flagged (${flagged.length})` },
    { key: "auto", label: `Auto-approved (${approved.length})` },
  ];

  return (
    <div>
      <PageTitle
        title="Timesheets"
        subtitle={
          <>
            Pay period: <span className="font-medium text-aire-midnight">{payPeriod.label}</span> ·
            Payroll due {payPeriod.payrollDue}
          </>
        }
      />
      <TimeTabs />

      {/* Agent summary */}
      <div className="rounded-xl border-l-[3px] border-l-aire-agent bg-aire-agent-soft p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">
          ⚡ Agent Summary
        </p>
        <p className="mt-1.5 text-[15px] leading-6 text-aire-midnight">
          {timesheets.length} timesheets reviewed · {approved.length} approved ·{" "}
          {flagged.length > 0 ? (
            <strong>{flagged.length} flagged for your review</strong>
          ) : (
            "all flags resolved"
          )}
        </p>
        <p className="mt-1 text-sm text-aire-slate">
          Total hours: <span className="font-mono">{fmtNumber(stats.totalHours, 1)}</span> ·
          Overtime: <span className="font-mono">{fmtNumber(stats.otHours, 1)} hrs</span> ·
          Estimated payroll impact:{" "}
          <span className="font-mono">{fmtCurrency(stats.payrollImpact)}</span>
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 flex gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150",
              filter === f.key
                ? "bg-aire-midnight text-white"
                : "bg-aire-white text-aire-slate shadow-elevation-1 hover:text-aire-midnight"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Flagged cards */}
      {filter !== "auto" && (
        <div className="mt-6 space-y-4">
          {flagged.map((ts) => (
            <TimesheetCard key={ts.id} ts={ts} />
          ))}
          {flagged.length === 0 && (
            <EmptyState
              tone="success"
              title="All caught up!"
              detail="Every flagged timesheet has been resolved. You're clear to sync payroll."
            />
          )}
        </div>
      )}

      {/* Auto-approved table */}
      {filter !== "flagged" && (
        <div className="mt-8">
          <SectionLabel count={approved.length}>
            {payrollSynced ? "Approved & Synced" : "Auto-Approved"}
          </SectionLabel>
          <Card className="mt-3 p-0">
            <button
              onClick={() => setTableOpen((o) => !o)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <span className="text-sm font-medium text-aire-midnight">
                {approved.length} timesheets with no anomalies
              </span>
              <ChevronDown
                size={17}
                className={cn(
                  "text-aire-slate transition-transform duration-200",
                  tableOpen && "rotate-180"
                )}
              />
            </button>
            {tableOpen && (
              <div className="thin-scroll max-h-96 overflow-y-auto border-t border-aire-border-subtle px-6 py-2">
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 bg-aire-white">
                    <tr className="border-b border-aire-border">
                      {["Name", "Dept", "Total Hrs", "OT", "Status"].map((h) => (
                        <th
                          key={h}
                          className="py-2.5 pr-4 text-xs font-medium uppercase tracking-wide text-aire-slate"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {approved.map((t) => {
                      const e = getEmployee(t.employeeId);
                      return (
                        <tr key={t.id} className="border-b border-aire-border-subtle last:border-0">
                          <td className="py-2.5 pr-4 font-medium text-aire-midnight">
                            {fullName(e)}
                          </td>
                          <td className="py-2.5 pr-4 text-aire-slate">{e.department}</td>
                          <td className="py-2.5 pr-4 font-mono text-[13px] text-aire-midnight">
                            {fmtNumber(t.totalHours, 1)}
                          </td>
                          <td className="py-2.5 pr-4 font-mono text-[13px] text-aire-slate">
                            {t.otHours ? fmtNumber(t.otHours, 1) : "—"}
                          </td>
                          <td className="py-2.5 pr-4">
                            {t.resolution ? (
                              <Badge variant="success">Approved by you</Badge>
                            ) : payrollSynced || t.status === "approved" ? (
                              <Badge variant="success">Approved</Badge>
                            ) : (
                              <Badge variant="agent">⚡ Auto-approved</Badge>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      )}

      {/* The one big action */}
      <div className="mt-8 flex items-center justify-end gap-3">
        {flagged.length > 0 && (
          <p className="text-sm text-aire-slate">
            {flagged.length} flagged timesheet{flagged.length === 1 ? "" : "s"} must be resolved
            first
          </p>
        )}
        {payrollSynced ? (
          <span className="inline-flex items-center gap-2 rounded-lg bg-aire-success-soft px-4 py-2 text-sm font-medium text-aire-success">
            <CheckCircle size={16} strokeWidth={1.75} />
            Synced to payroll
          </span>
        ) : (
          <Button
            variant="primary"
            disabled={flagged.length > 0}
            onClick={() => {
              approveAllAndSync();
            }}
          >
            Approve all &amp; sync to payroll
          </Button>
        )}
      </div>
    </div>
  );
}
