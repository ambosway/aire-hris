"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import { useApp } from "@/lib/store";
import { Badge, Button, Card, DataTable, PageTitle, SectionLabel } from "@/components/shared/ui";
import { AireChart } from "@/components/shared/charts";
import { getEmployee } from "@/data/employees";
import { grossByDepartment, payrollHistory, payrollRun } from "@/data/payroll";
import type { PayrollAnomaly } from "@/lib/types";
import { cn, fmtCurrency, fullName } from "@/lib/utils";

function AnomalyCard({ anomaly }: { anomaly: PayrollAnomaly }) {
  const { resolvePayrollAnomaly } = useApp();
  const [leaving, setLeaving] = useState(false);
  const employee = anomaly.employeeId ? getEmployee(anomaly.employeeId) : undefined;

  function act(action: string) {
    setLeaving(true);
    const who = employee ? ` — ${fullName(employee)}` : "";
    setTimeout(
      () =>
        resolvePayrollAnomaly(
          anomaly.id,
          `Payroll: ${action}${who}`,
          anomaly.severity === "info" ? "Noted — it stays in the run" : `✅ ${action}${who}`
        ),
      220
    );
  }

  return (
    <Card accent={anomaly.severity === "info" ? "agent" : "warning"} className={cn(leaving && "animate-collapse")}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-medium text-aire-midnight">{anomaly.title}</h3>
          <p
            className={cn(
              "mt-0.5 flex items-center gap-1.5 text-sm",
              anomaly.severity === "info" ? "text-aire-slate" : "text-aire-warning"
            )}
          >
            {anomaly.severity === "info" ? (
              <Info size={14} strokeWidth={1.75} />
            ) : (
              <AlertTriangle size={14} strokeWidth={1.75} />
            )}
            {anomaly.detail}
          </p>
        </div>
        <Badge variant={anomaly.severity === "info" ? "agent" : "warning"}>
          {anomaly.severity === "info" ? "⚡ FYI" : "Needs Review"}
        </Badge>
      </div>

      <div className="mt-4 rounded-lg bg-aire-agent-soft px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">⚡ Agent note</p>
        <p className="mt-1 text-sm leading-6 text-aire-midnight">{anomaly.agentNote}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => act(anomaly.primaryAction)}>
          {anomaly.primaryAction}
        </Button>
        {anomaly.secondaryAction && (
          <Button onClick={() => act(anomaly.secondaryAction!)}>{anomaly.secondaryAction}</Button>
        )}
      </div>
    </Card>
  );
}

export default function PayrollPage() {
  const { payrollAnomalies, payrollSubmitted, submitPayroll, timesheets } = useApp();

  const openAnomalies = payrollAnomalies.filter((a) => a.status === "open");
  const openWarnings = openAnomalies.filter((a) => a.severity === "warning");
  const flaggedTimesheets = timesheets.filter((t) => t.status === "flagged").length;
  const blockers: string[] = [];
  if (flaggedTimesheets > 0)
    blockers.push(`${flaggedTimesheets} flagged timesheet${flaggedTimesheets === 1 ? "" : "s"}`);
  if (openWarnings.length > 0)
    blockers.push(`${openWarnings.length} pay anomal${openWarnings.length === 1 ? "y" : "ies"}`);

  const stats = [
    { label: "Gross pay", value: payrollRun.grossTotal },
    { label: "Taxes withheld", value: payrollRun.employeeTaxes },
    { label: "Net pay", value: payrollRun.netPay },
    { label: "Total employer cost", value: payrollRun.totalCost },
  ];

  const preflight = [
    {
      ok: flaggedTimesheets === 0,
      text:
        flaggedTimesheets === 0
          ? "53 timesheets locked and approved"
          : `${flaggedTimesheets} timesheets still flagged — resolve them on the Timesheets page`,
    },
    { ok: true, text: "Bank details on file for all 70 employees (1 unverified change flagged below)" },
    { ok: true, text: "Tax tables current — IN SUTA 2.5%, federal tables Jul 2026" },
    { ok: true, text: "No duplicate or ghost payments detected" },
    {
      ok: openWarnings.length === 0,
      text:
        openWarnings.length === 0
          ? "All pay anomalies resolved"
          : `${openWarnings.length} pay anomal${openWarnings.length === 1 ? "y" : "ies"} flagged below`,
    },
  ];

  return (
    <div>
      <PageTitle
        title="Payroll"
        subtitle={
          <>
            Pay period: <span className="font-medium text-aire-midnight">{payrollRun.periodLabel}</span> ·
            Submit by {payrollRun.submitBy} · Pay date {payrollRun.payDate}
          </>
        }
      />

      {/* Agent pre-flight */}
      <div className="rounded-xl border-l-[3px] border-l-aire-agent bg-aire-agent-soft p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">
          ⚡ Pre-flight QA — {payrollRun.checksRun} checks run at 6:20 AM
        </p>
        <ul className="mt-3 space-y-1.5">
          {preflight.map((check, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-6 text-aire-midnight">
              {check.ok ? (
                <CheckCircle size={16} strokeWidth={1.75} className="mt-1 shrink-0 text-aire-success" />
              ) : (
                <AlertTriangle size={16} strokeWidth={1.75} className="mt-1 shrink-0 text-aire-warning" />
              )}
              {check.text}
            </li>
          ))}
        </ul>
      </div>

      {/* Run totals */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-[13px] text-aire-slate">{s.label}</p>
            <p className="mt-1 font-mono text-xl font-semibold text-aire-midnight">
              {fmtCurrency(s.value)}
            </p>
          </Card>
        ))}
      </div>

      {/* Anomalies */}
      <div className="mt-8">
        <SectionLabel count={openAnomalies.length}>Flagged by Agent</SectionLabel>
        <div className="mt-4 space-y-4">
          {openAnomalies.map((a) => (
            <AnomalyCard key={a.id} anomaly={a} />
          ))}
          {openAnomalies.length === 0 && (
            <div className="rounded-xl bg-aire-success-soft px-5 py-4 text-sm font-medium text-aire-success">
              All anomalies resolved — this run is clean.
            </div>
          )}
        </div>
      </div>

      {/* Department breakdown + history */}
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 text-base font-medium text-aire-midnight">This run by department</h3>
          <DataTable
            columns={["Department", "People", "Gross"]}
            rows={grossByDepartment.map((d) => [d.department, d.count, fmtCurrency(d.gross)])}
            mono
          />
        </Card>
        <Card>
          <h3 className="mb-3 text-base font-medium text-aire-midnight">Recent pay runs</h3>
          <AireChart
            spec={{
              type: "bar",
              format: "currency",
              data: [...payrollHistory].reverse().map((r) => ({ label: r.payDate, value: r.gross })),
            }}
            height={150}
          />
          <div className="mt-3">
            <DataTable
              columns={["Pay date", "Period", "Gross", "Status"]}
              rows={payrollHistory.map((r) => [r.payDate, r.period, fmtCurrency(r.gross), r.status])}
              mono
            />
          </div>
        </Card>
      </div>

      {/* Submit — the one action the agent can never take */}
      <div className="mt-8 flex flex-col items-end gap-2">
        {payrollSubmitted ? (
          <span className="inline-flex items-center gap-2 rounded-lg bg-aire-success-soft px-4 py-2 text-sm font-medium text-aire-success">
            <CheckCircle size={16} strokeWidth={1.75} />
            Submitted — funds draft Thursday, employees paid {payrollRun.payDate}
          </span>
        ) : (
          <>
            {blockers.length > 0 && (
              <p className="text-sm text-aire-slate">Resolve first: {blockers.join(" · ")}</p>
            )}
            <Button variant="primary" disabled={blockers.length > 0} onClick={submitPayroll}>
              Submit payroll for {payrollRun.payDate}
            </Button>
          </>
        )}
        <p className="text-xs text-aire-slate">
          Aire prepared and QA&apos;d this run, but submitting payroll always requires a human. That
          limit is hardcoded.
        </p>
      </div>
    </div>
  );
}
