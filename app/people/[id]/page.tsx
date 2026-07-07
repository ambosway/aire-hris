"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useState } from "react";
import { ArrowLeft, FileCheck2, FileClock } from "lucide-react";
import { Avatar, Badge, Card, DataTable, EmptyState, PageTitle } from "@/components/shared/ui";
import { AgentBadge } from "@/components/agent/bits";
import { employeeById } from "@/data/employees";
import { ptoRequests } from "@/data/pto-requests";
import { avatarColor, cn, fmtCurrency, fmtDate, fullName, initials } from "@/lib/utils";

const TABS = ["Overview", "Pay", "Time Off", "Documents", "Notes"] as const;
type Tab = (typeof TABS)[number];

const AGENT_NOTES: Record<string, string[]> = {
  emp_002: [
    "Jul 7 — Flagged for overtime: 3rd consecutive pay period above the 10 hr/week threshold. HR alerted per Overtime Alert Policy.",
    "Jun 23 — OT trend watch started after two consecutive 48+ hr weeks.",
  ],
  emp_001: [
    "Jul 7 — Missed clock-out on Jul 1 flagged; suggested 8.0 hrs based on average shift length.",
  ],
  emp_018: [
    "Jul 7 — Onboarding reminder sent: I-9 and direct deposit still outstanding before the Jul 14 start date.",
  ],
};

export default function EmployeeProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [tab, setTab] = useState<Tab>("Overview");

  const employee = employeeById.get(id);
  if (!employee) notFound();

  const manager = employee.managerId ? employeeById.get(employee.managerId) : undefined;
  const biweekly = employee.salary
    ? employee.salary / 26
    : (employee.payRate ?? 0) * 80;
  const payHistory = ["Jun 26, 2026", "Jun 12, 2026", "May 29, 2026"].map((date, i) => [
    date,
    "Regular payroll",
    fmtCurrency(biweekly * (1 + (i === 0 && employee.id === "emp_002" ? 0.12 : 0))),
    "Direct deposit",
  ]);

  const requests = ptoRequests.filter((r) => r.employeeId === employee.id);
  const notes = AGENT_NOTES[employee.id];
  const docs = [
    { name: "I-9 Employment Eligibility", done: employee.status === "Active" },
    { name: "W-4 Tax Withholding", done: employee.status === "Active" },
    { name: "Direct Deposit Authorization", done: employee.status === "Active" },
    { name: "Employee Handbook Acknowledgment", done: employee.status === "Active" },
  ];

  return (
    <div>
      <Link
        href="/people"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-aire-slate transition-colors duration-150 hover:text-aire-midnight"
      >
        <ArrowLeft size={15} strokeWidth={1.75} /> People
      </Link>

      <div className="mb-6 flex items-center gap-4">
        <Avatar
          size="lg"
          name={initials(employee.firstName, employee.lastName)}
          colorClass={avatarColor(employee.id)}
        />
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-[28px] font-semibold leading-9 text-aire-midnight">
              {fullName(employee)}
            </h1>
            <Badge variant={employee.status === "Active" ? "success" : "primary"}>
              {employee.status}
            </Badge>
          </div>
          <p className="text-sm text-aire-slate">
            {employee.title} · {employee.department}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 overflow-x-auto border-b border-aire-border">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors duration-150",
              tab === t
                ? "border-aire-primary text-aire-primary"
                : "border-transparent text-aire-slate hover:text-aire-midnight"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h3 className="mb-3 text-base font-medium text-aire-midnight">Employment</h3>
            <dl className="space-y-2.5 text-sm">
              {[
                ["Title", employee.title],
                ["Department", employee.department],
                ["Type", employee.type],
                ["Start date", fmtDate(employee.startDate, true)],
                ["Manager", manager ? fullName(manager) : "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-aire-slate">{k}</dt>
                  <dd className="font-medium text-aire-midnight">
                    {k === "Manager" && manager ? (
                      <Link href={`/people/${manager.id}`} className="text-aire-primary hover:underline">
                        {v}
                      </Link>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card>
            <h3 className="mb-3 text-base font-medium text-aire-midnight">Contact</h3>
            <dl className="space-y-2.5 text-sm">
              {[
                ["Email", employee.email],
                ["Phone", "(317) 555-01" + employee.id.slice(-2)],
                ["Location", "Indianapolis, IN"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-aire-slate">{k}</dt>
                  <dd className="truncate font-medium text-aire-midnight">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      )}

      {tab === "Pay" && (
        <div className="space-y-4">
          <Card>
            <h3 className="mb-3 text-base font-medium text-aire-midnight">Compensation</h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-aire-slate">
                  {employee.salary ? "Annual salary" : "Hourly rate"}
                </dt>
                <dd className="font-mono text-[13px] font-medium text-aire-midnight">
                  {employee.salary
                    ? fmtCurrency(employee.salary)
                    : `${fmtCurrency(employee.payRate ?? 0, { cents: true })}/hr`}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-aire-slate">Payment method</dt>
                <dd className="font-medium text-aire-midnight">{employee.paymentMethod}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-aire-slate">Pay schedule</dt>
                <dd className="font-medium text-aire-midnight">Bi-weekly</dd>
              </div>
            </dl>
          </Card>
          <Card>
            <h3 className="mb-3 text-base font-medium text-aire-midnight">Pay history</h3>
            <DataTable columns={["Pay date", "Type", "Gross", "Method"]} rows={payHistory} mono />
          </Card>
        </div>
      )}

      {tab === "Time Off" && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <p className="text-sm text-aire-slate">Vacation balance</p>
              <p className="mt-1 text-[28px] font-semibold text-aire-midnight">
                {employee.ptoBalance.vacation}
                <span className="ml-1 text-sm font-normal text-aire-slate">days</span>
              </p>
            </Card>
            <Card>
              <p className="text-sm text-aire-slate">Sick balance</p>
              <p className="mt-1 text-[28px] font-semibold text-aire-midnight">
                {employee.ptoBalance.sick}
                <span className="ml-1 text-sm font-normal text-aire-slate">days</span>
              </p>
            </Card>
          </div>
          <Card>
            <h3 className="mb-3 text-base font-medium text-aire-midnight">Request history</h3>
            {requests.length ? (
              <div className="space-y-2">
                {requests.map((r) => (
                  <div key={r.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-aire-midnight">
                      {r.type} · {r.dateLabel}
                    </span>
                    <Badge
                      variant={
                        r.status === "needs_review"
                          ? "warning"
                          : r.status === "declined"
                            ? "danger"
                            : r.status === "auto_approved"
                              ? "agent"
                              : "success"
                      }
                    >
                      {r.status === "auto_approved"
                        ? "⚡ Auto-approved"
                        : r.status === "needs_review"
                          ? "Needs review"
                          : r.status === "approved_modified"
                            ? "Approved (modified)"
                            : r.status[0].toUpperCase() + r.status.slice(1)}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-aire-slate">No requests this year.</p>
            )}
          </Card>
        </div>
      )}

      {tab === "Documents" && (
        <Card>
          <div className="space-y-1">
            {docs.map((d) => (
              <div
                key={d.name}
                className="flex items-center gap-3 border-b border-aire-border-subtle py-3 last:border-0"
              >
                {d.done ? (
                  <FileCheck2 size={17} strokeWidth={1.5} className="text-aire-success" />
                ) : (
                  <FileClock size={17} strokeWidth={1.5} className="text-aire-warning" />
                )}
                <span className="flex-1 text-sm text-aire-midnight">{d.name}</span>
                <Badge variant={d.done ? "success" : "warning"}>
                  {d.done ? "On file" : "Pending"}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "Notes" && (
        <div className="space-y-3">
          {notes ? (
            notes.map((note, i) => (
              <Card key={i} accent="agent">
                <div className="mb-1.5">
                  <AgentBadge label="Agent note" />
                </div>
                <p className="text-sm leading-6 text-aire-midnight">{note}</p>
              </Card>
            ))
          ) : (
            <EmptyState
              title="No notes yet"
              detail="Agent observations and manager notes about this person will appear here."
            />
          )}
        </div>
      )}
    </div>
  );
}
