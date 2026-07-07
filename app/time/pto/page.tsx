"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { useApp } from "@/lib/store";
import { TimeTabs } from "@/components/time/time-tabs";
import { PtoConflictCard } from "@/components/time/pto-card";
import { Badge, EmptyState, PageTitle, SectionLabel } from "@/components/shared/ui";
import { AgentZap } from "@/components/agent/bits";
import { getEmployee } from "@/data/employees";
import type { PTORequest } from "@/lib/types";
import { cn, fullName } from "@/lib/utils";

type Filter = "review" | "auto" | "all";

function statusBadge(req: PTORequest) {
  switch (req.status) {
    case "auto_approved":
      return <Badge variant="agent">⚡ Auto-approved</Badge>;
    case "approved":
      return <Badge variant="success">Approved</Badge>;
    case "approved_modified":
      return <Badge variant="success">Approved (modified)</Badge>;
    case "declined":
      return <Badge variant="danger">Declined</Badge>;
    default:
      return <Badge variant="warning">Needs Review</Badge>;
  }
}

export default function PtoPage() {
  const { pto } = useApp();
  const [filter, setFilter] = useState<Filter>("all");

  const needsReview = pto.filter((r) => r.status === "needs_review");
  const autoApproved = pto.filter((r) => r.status === "auto_approved");
  const rest = pto.filter((r) => !["needs_review", "auto_approved"].includes(r.status));

  const filters: { key: Filter; label: string }[] = [
    { key: "review", label: `Needs Review (${needsReview.length})` },
    { key: "auto", label: `Auto-Approved (${autoApproved.length})` },
    { key: "all", label: "All" },
  ];

  return (
    <div>
      <PageTitle title="PTO Requests" subtitle="The agent approves in-policy requests automatically and flags conflicts for you." />
      <TimeTabs />

      <div className="flex gap-2">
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

      {/* Needs review */}
      {filter !== "auto" && (
        <div className="mt-6 space-y-4">
          {needsReview.map((req) => (
            <PtoConflictCard key={req.id} req={req} />
          ))}
          {needsReview.length === 0 && filter === "review" && (
            <EmptyState
              tone="success"
              title="No PTO requests waiting on you"
              detail="In-policy requests are approved automatically. Conflicts will show up here."
            />
          )}
        </div>
      )}

      {/* Auto-approved / all */}
      {filter !== "review" && (
        <div className="mt-8">
          <SectionLabel count={filter === "all" ? autoApproved.length + rest.length : autoApproved.length}>
            {filter === "all" ? "Processed" : "Auto-Approved"}
          </SectionLabel>
          <div className="mt-3 rounded-xl bg-aire-white px-5 py-1 shadow-elevation-1">
            {[...autoApproved, ...(filter === "all" ? rest : [])].map((req) => {
              const e = getEmployee(req.employeeId);
              return (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-aire-border-subtle py-3 last:border-0"
                >
                  <CheckCircle size={16} strokeWidth={1.75} className="shrink-0 text-aire-success" />
                  {req.status === "auto_approved" && <AgentZap />}
                  <span className="text-sm font-medium text-aire-midnight">{fullName(e)}</span>
                  <span className="text-sm text-aire-slate">
                    {req.type} · {req.dateLabel}
                  </span>
                  <span className="ml-auto hidden text-xs text-aire-slate sm:inline">
                    {req.agentNote}
                  </span>
                  {statusBadge(req)}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
