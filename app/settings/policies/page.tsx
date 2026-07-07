"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { SettingsTabs } from "@/components/settings/settings-tabs";
import { Button, Card, PageTitle } from "@/components/shared/ui";
import { AgentBadge } from "@/components/agent/bits";
import { policies } from "@/data/policies";
import type { Policy } from "@/lib/types";
import { useApp } from "@/lib/store";

/** Preview scenarios shown in the edit modal — "here's how the agent would act." */
const PREVIEWS: Record<string, string[]> = {
  pol_pto: [
    "Jane Doe, Jul 14–18 → auto-approve (balance OK, no conflict)",
    "Mike Chen, Jul 21–25 → flag (coverage would drop to 1 in Operations)",
    "8-day request → always flag (over 5 consecutive business days)",
  ],
  pol_expense: [
    "$124.50 office supplies w/ receipt → auto-approve",
    "$847 equipment w/ receipt → flag (over $500)",
    "Duplicate of a prior submission → decline",
  ],
  pol_timesheet: [
    "40.0 hrs, no anomalies → auto-approve",
    "Missing clock-out → flag with suggested hours",
    "52 hrs in a week → flag + alert (over 50-hr threshold)",
  ],
  pol_overtime: [
    "12 OT hrs in one week → alert manager",
    "3 consecutive periods over 10 OT hrs → alert HR",
  ],
};

function EditModal({ policy, onClose }: { policy: Policy; onClose: () => void }) {
  const { pushToast } = useApp();
  const [rules, setRules] = useState(policy.rules);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-aire-midnight/20 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-fade-up flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-aire-white shadow-elevation-2">
        <div className="flex items-center justify-between border-b border-aire-border px-6 py-4">
          <h3 className="text-base font-semibold text-aire-midnight">{policy.name}</h3>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-aire-slate hover:bg-aire-cloud"
            aria-label="Close"
          >
            <X size={17} />
          </button>
        </div>

        <div className="thin-scroll flex-1 space-y-4 overflow-y-auto px-6 py-4">
          <p className="text-[13px] text-aire-slate">
            Rules are written in plain English — the agent interprets and applies them. No code
            required.
          </p>
          {rules.map((rule, i) => (
            <textarea
              key={i}
              value={rule}
              onChange={(e) => setRules((rs) => rs.map((r, j) => (j === i ? e.target.value : r)))}
              rows={2}
              className="w-full resize-none rounded-lg border border-aire-border px-3 py-2 text-sm leading-6 text-aire-midnight outline-none focus:border-aire-primary"
            />
          ))}

          <div className="rounded-lg bg-aire-agent-soft px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-aire-agent">
              ⚡ Preview — how the agent would handle recent scenarios
            </p>
            <ul className="mt-2 space-y-1 text-[13px] leading-5 text-aire-midnight">
              {(PREVIEWS[policy.id] ?? []).map((p, i) => (
                <li key={i}>• {p}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-aire-border px-6 py-4">
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="primary"
            onClick={() => {
              pushToast("Policy updated — the agent will apply it going forward");
              onClose();
            }}
          >
            Save policy
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function PoliciesPage() {
  const [editing, setEditing] = useState<Policy | null>(null);

  return (
    <div>
      <PageTitle title="Settings" />
      <SettingsTabs />

      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-aire-midnight">Company Policies</h2>
          <p className="mt-0.5 text-sm text-aire-slate">
            These policies govern how your agent handles approvals and decisions.
          </p>
        </div>
        <Button variant="primary">
          <Plus size={15} strokeWidth={1.75} /> Add policy
        </Button>
      </div>

      <div className="space-y-4">
        {policies.map((policy) => (
          <Card key={policy.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-medium text-aire-midnight">{policy.name}</h3>
                <div className="mt-1.5">
                  <AgentBadge label="Agent-enforced" />
                </div>
              </div>
              <Button onClick={() => setEditing(policy)}>Edit</Button>
            </div>
            <ul className="mt-4 space-y-1.5 text-sm leading-6 text-aire-midnight">
              {policy.rules.map((rule, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-aire-slate">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-aire-slate">Last updated: {policy.lastUpdated}</p>
          </Card>
        ))}
      </div>

      {editing && <EditModal policy={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}
