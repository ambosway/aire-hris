"use client";

import { TimeTabs } from "@/components/time/time-tabs";
import { Card, PageTitle } from "@/components/shared/ui";
import { employees } from "@/data/employees";
import { cn, fullName } from "@/lib/utils";

/**
 * Read-only weekly schedule (current week: Mon Jul 6 – Sat Jul 11).
 * Editing is a v2 feature — the MVP just displays shifts and PTO.
 */

const DAYS = [
  { label: "Mon", date: "Jul 6" },
  { label: "Tue", date: "Jul 7" },
  { label: "Wed", date: "Jul 8" },
  { label: "Thu", date: "Jul 9" },
  { label: "Fri", date: "Jul 10" },
  { label: "Sat", date: "Jul 11" },
];

// PTO this week (from approved requests) and department shift defaults.
const PTO_DAYS: Record<string, number[]> = {
  emp_024: [0, 1, 2, 3, 4], // Dana Foster — Jul 6–10
  emp_025: [3], // Omar Haddad — Jul 9
  emp_013: [4], // Mark Robinson — Jul 10 (sick)
};

const SATURDAY_CREW = new Set(["emp_001", "emp_007", "emp_008", "emp_038", "emp_041"]);

function shiftFor(deptShift: string, empId: string, dayIdx: number): string | null {
  if (PTO_DAYS[empId]?.includes(dayIdx)) return "PTO";
  if (dayIdx === 5) return SATURDAY_CREW.has(empId) ? "8–2" : null;
  return deptShift;
}

export default function SchedulePage() {
  const rows = employees
    .filter((e) => ["Operations", "Warehouse"].includes(e.department) && e.status === "Active")
    .sort((a, b) => (a.department + a.lastName).localeCompare(b.department + b.lastName));

  return (
    <div>
      <PageTitle
        title="Schedule"
        subtitle="Week of Jul 6 – Jul 11 · Operations & Warehouse · Read-only in this preview"
      />
      <TimeTabs />

      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-aire-border">
              <th className="sticky left-0 bg-aire-white py-3 pl-6 pr-4 text-xs font-medium uppercase tracking-wide text-aire-slate">
                Employee
              </th>
              {DAYS.map((d) => (
                <th key={d.label} className="px-2 py-3 text-center">
                  <div className="text-xs font-medium uppercase tracking-wide text-aire-slate">
                    {d.label}
                  </div>
                  <div className="text-[11px] font-normal text-aire-slate">{d.date}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => {
              const deptShift = e.department === "Warehouse" ? "7–3:30" : "8–4:30";
              return (
                <tr key={e.id} className="border-b border-aire-border-subtle last:border-0">
                  <td className="sticky left-0 bg-aire-white py-2 pl-6 pr-4">
                    <span className="font-medium text-aire-midnight">{fullName(e)}</span>
                    <span className="ml-2 text-xs text-aire-slate">{e.department}</span>
                  </td>
                  {DAYS.map((_, i) => {
                    const shift = shiftFor(deptShift, e.id, i);
                    return (
                      <td key={i} className="px-2 py-2 text-center">
                        {shift ? (
                          <span
                            className={cn(
                              "inline-block w-full max-w-24 rounded-md px-2 py-1.5 font-mono text-xs",
                              shift === "PTO"
                                ? "bg-aire-warning-soft font-medium text-aire-warning"
                                : "bg-aire-primary-soft text-aire-primary"
                            )}
                          >
                            {shift}
                          </span>
                        ) : (
                          <span className="text-aire-border">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
