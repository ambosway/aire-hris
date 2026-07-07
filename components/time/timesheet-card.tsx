"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import type { Timesheet, TimesheetDay } from "@/lib/types";
import { getEmployee } from "@/data/employees";
import { useApp } from "@/lib/store";
import { Badge, Button, Card } from "@/components/shared/ui";
import { cn, fmtNumber, fullName } from "@/lib/utils";

function WeekRow({ days, label }: { days: TimesheetDay[]; label: string }) {
  const total = days.reduce((a, d) => a + (d.hours ?? 0), 0);
  const incomplete = days.some((d) => d.hours === null);
  return (
    <>
      <div className="text-xs font-medium text-aire-slate">{label}</div>
      {days.map((d) => (
        <div key={d.date} className="text-center">
          <div className="text-[11px] uppercase text-aire-slate">{d.label}</div>
          <div
            className={cn(
              "mt-0.5 font-mono text-[13px]",
              d.hours === null
                ? "font-semibold text-aire-danger"
                : d.note
                  ? "font-semibold text-aire-warning"
                  : d.hours === 0
                    ? "text-aire-border"
                    : "text-aire-midnight"
            )}
            title={d.note}
          >
            {d.hours === null ? "?.?" : d.hours === 0 ? "—" : fmtNumber(d.hours, 1)}
          </div>
        </div>
      ))}
      <div className="text-right">
        <div className="text-[11px] uppercase text-aire-slate">Total</div>
        <div className="mt-0.5 font-mono text-[13px] font-semibold text-aire-midnight">
          {fmtNumber(total, 1)}
          {incomplete && "+"}
        </div>
      </div>
    </>
  );
}

/** A flagged timesheet: full context + agent analysis + one-click resolution. */
export function TimesheetCard({ ts }: { ts: Timesheet }) {
  const { resolveTimesheet, pushToast } = useApp();
  const employee = getEmployee(ts.employeeId);
  const name = fullName(employee);
  const [editing, setEditing] = useState(false);
  const [editHours, setEditHours] = useState(ts.flag?.suggestedHours?.toString() ?? "8.0");
  const [leaving, setLeaving] = useState(false);

  if (!ts.flag) return null;
  const flag = ts.flag;

  // Collapse animation before the item leaves the flagged list
  function resolve(resolution: string, toast: string) {
    setLeaving(true);
    setTimeout(() => resolveTimesheet(ts.id, resolution, toast), 220);
  }

  const flaggedDay = [...ts.week1, ...ts.week2].find((d) => d.hours === null || d.note);

  return (
    <Card accent="warning" className={cn(leaving && "animate-collapse")}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-medium text-aire-midnight">
            {name} · <span className="font-normal text-aire-slate">{employee.department}</span>
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-aire-warning">
            <AlertTriangle size={14} strokeWidth={1.75} />
            {flag.title}
          </p>
        </div>
        <Badge variant="warning">Needs Review</Badge>
      </div>

      {/* Day grid — two week rows */}
      <div className="mt-4 grid grid-cols-[3rem_repeat(6,1fr)_3.5rem] items-center gap-x-2 gap-y-3 rounded-lg bg-aire-cloud px-4 py-3">
        <WeekRow days={ts.week1} label="Wk 1" />
        <WeekRow days={ts.week2} label="Wk 2" />
      </div>
      {flaggedDay?.clockIn && (
        <p className="mt-2 font-mono text-xs text-aire-slate">
          {flaggedDay.label}: {flaggedDay.clockIn} IN
          {flaggedDay.clockOut && ` · ${flaggedDay.clockOut} OUT`}
          {flaggedDay.note && ` · ${flaggedDay.note.toLowerCase()}`}
        </p>
      )}

      {/* Agent analysis */}
      <div className="mt-4 rounded-lg bg-aire-agent-soft px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">
          ⚡ Agent {flag.type === "overtime" ? "note" : "suggestion"}
        </p>
        <p className="mt-1 text-sm leading-6 text-aire-midnight">{flag.agentNote}</p>
      </div>

      {/* Resolution actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {flag.type === "missed_clockout" && !editing && (
          <>
            <Button
              variant="primary"
              onClick={() =>
                resolve(
                  `Timesheet approved: ${name} (accepted ${fmtNumber(flag.suggestedHours ?? 8, 1)} hrs)`,
                  `✅ Timesheet approved for ${name}`
                )
              }
            >
              Accept {fmtNumber(flag.suggestedHours ?? 8, 1)} hrs
            </Button>
            <Button onClick={() => setEditing(true)}>Edit manually</Button>
            <Button
              variant="ghost"
              onClick={() =>
                pushToast(`Message sent — I'll ask ${employee.firstName} to confirm their hours`)
              }
            >
              Ask {employee.firstName}
            </Button>
          </>
        )}
        {flag.type === "missed_clockout" && editing && (
          <>
            <label className="flex items-center gap-2 text-sm text-aire-slate">
              Hours for {flaggedDay?.label ?? "the day"}:
              <input
                type="number"
                step="0.5"
                min="0"
                max="16"
                value={editHours}
                onChange={(e) => setEditHours(e.target.value)}
                className="h-9 w-20 rounded-lg border border-aire-border px-2 font-mono text-[13px] text-aire-midnight outline-none focus:border-aire-primary"
              />
            </label>
            <Button
              variant="primary"
              onClick={() =>
                resolve(
                  `Timesheet approved: ${name} (set ${editHours} hrs manually)`,
                  `✅ Timesheet approved for ${name}`
                )
              }
            >
              Save
            </Button>
            <Button variant="ghost" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </>
        )}
        {flag.type === "overtime" && (
          <>
            <Button
              variant="primary"
              onClick={() =>
                resolve(
                  `Timesheet approved: ${name} (overtime approved)`,
                  `✅ Timesheet approved for ${name}`
                )
              }
            >
              Approve as-is
            </Button>
            <Button
              onClick={() =>
                resolve(
                  `Timesheet escalated: ${name} (sent to manager)`,
                  `Flagged for manager review — I'll follow up`
                )
              }
            >
              Flag for manager
            </Button>
          </>
        )}
        {flag.type === "schedule_deviation" && (
          <>
            <Button
              variant="primary"
              onClick={() =>
                resolve(
                  `Timesheet approved: ${name} (schedule deviation accepted)`,
                  `✅ Timesheet approved for ${name}`
                )
              }
            >
              Approve as-is
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                pushToast(`Message sent — I'll ask ${employee.firstName} about the schedule change`)
              }
            >
              Ask {employee.firstName}
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}
