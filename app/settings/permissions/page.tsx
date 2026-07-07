"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { SettingsTabs } from "@/components/settings/settings-tabs";
import { Card, PageTitle, SectionLabel } from "@/components/shared/ui";
import { agentPermissions, lockedPermissions } from "@/data/policies";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function PermissionsPage() {
  const { pushToast } = useApp();
  const [modes, setModes] = useState<Record<string, "auto" | "manual">>(() =>
    Object.fromEntries(
      agentPermissions.flatMap((g) => g.items.map((item) => [item.id, item.mode]))
    )
  );

  function setMode(id: string, label: string, mode: "auto" | "manual") {
    if (modes[id] === mode) return;
    if (mode === "auto" && lockedPermissions.has(id)) {
      pushToast(`"${label}" always requires a human — this limit is hardcoded`);
      return;
    }
    setModes((m) => ({ ...m, [id]: mode }));
    pushToast(
      mode === "auto"
        ? `Aire will now handle "${label.toLowerCase()}" autonomously`
        : `Aire will now recommend, and you approve: ${label.toLowerCase()}`
    );
  }

  return (
    <div>
      <PageTitle title="Settings" />
      <SettingsTabs />

      <div className="mb-4">
        <h2 className="text-xl font-semibold text-aire-midnight">Agent Permissions</h2>
        <p className="mt-0.5 text-sm text-aire-slate">
          Control what Aire can do on its own vs. what requires your approval.
        </p>
      </div>

      <div className="space-y-6">
        {agentPermissions.map((group) => (
          <section key={group.group}>
            <SectionLabel>{group.group}</SectionLabel>
            <Card className="mt-3 px-6 py-2">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-b border-aire-border-subtle py-3 last:border-0"
                >
                  <span className="text-sm text-aire-midnight">{item.label}</span>
                  <div className="flex rounded-lg border border-aire-border p-0.5">
                    {(["auto", "manual"] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setMode(item.id, item.label, mode)}
                        className={cn(
                          "rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors duration-150",
                          modes[item.id] === mode
                            ? mode === "auto"
                              ? "bg-aire-agent text-white"
                              : "bg-aire-midnight text-white"
                            : "text-aire-slate hover:text-aire-midnight"
                        )}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </Card>
          </section>
        ))}
      </div>

      {/* Hardcoded limits — always visible */}
      <div className="mt-8 flex gap-3 rounded-xl border border-aire-border bg-aire-white px-5 py-4 shadow-elevation-1">
        <Info size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-aire-primary" />
        <p className="text-sm leading-6 text-aire-slate">
          The agent will <span className="font-semibold text-aire-midnight">never</span> run
          payroll, modify pay rates, change benefits elections, or access SSNs without explicit
          human action. These limits are hardcoded and cannot be toggled.
        </p>
      </div>
    </div>
  );
}
