"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import type { PTORequest } from "@/lib/types";
import { getEmployee } from "@/data/employees";
import { useApp } from "@/lib/store";
import { Badge, Button, Card } from "@/components/shared/ui";
import { cn, fullName } from "@/lib/utils";

/** A PTO request that needs a human decision — conflict context + agent recommendation. */
export function PtoConflictCard({ req }: { req: PTORequest }) {
  const { resolvePto } = useApp();
  const employee = getEmployee(req.employeeId);
  const [leaving, setLeaving] = useState(false);

  function act(action: "approve" | "approve_modified" | "decline") {
    setLeaving(true);
    setTimeout(() => resolvePto(req.id, action), 220);
  }

  return (
    <Card accent="warning" className={cn(leaving && "animate-collapse")}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-medium text-aire-midnight">
            {fullName(employee)} — {req.type}
          </h3>
          <p className="mt-0.5 text-sm text-aire-slate">
            {req.dateLabel} ({req.days} days) · {req.balanceRemaining} days remaining
          </p>
        </div>
        <Badge variant="warning">Needs Review</Badge>
      </div>

      {req.conflict && (
        <div className="mt-4 flex gap-2.5 rounded-lg bg-aire-warning-soft px-4 py-3">
          <AlertTriangle size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-aire-warning" />
          <p className="text-sm leading-6 text-aire-midnight">
            <span className="font-medium">Team conflict:</span> {req.conflict}
          </p>
        </div>
      )}

      {req.recommendation && (
        <div className="mt-3 rounded-lg bg-aire-agent-soft px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">
            ⚡ Agent recommendation
          </p>
          <p className="mt-1 text-sm leading-6 text-aire-midnight">{req.recommendation}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={() => act("approve")}>Approve as-is</Button>
        {req.modifiedLabel && (
          <Button variant="primary" onClick={() => act("approve_modified")}>
            Approve {req.modifiedLabel}
          </Button>
        )}
        <Button variant="ghost" className="text-aire-danger hover:bg-aire-danger-soft" onClick={() => act("decline")}>
          Decline
        </Button>
      </div>
    </Card>
  );
}
