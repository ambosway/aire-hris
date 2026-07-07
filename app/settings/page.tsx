"use client";

import { SettingsTabs } from "@/components/settings/settings-tabs";
import { Card, PageTitle } from "@/components/shared/ui";
import { company } from "@/data/employees";

export default function GeneralSettingsPage() {
  const rows: [string, string][] = [
    ["Company name", company.name],
    ["Legal name", company.legalName],
    ["EIN", company.ein],
    ["Address", company.address],
    ["Industry", company.industry],
    ["Pay schedule", company.paySchedule],
    ["Workweek", company.workweek],
    ["Overtime threshold", `${company.overtimeThreshold} hrs/week`],
    ["Overtime rate", `${company.overtimeRate}× base rate`],
  ];

  return (
    <div>
      <PageTitle title="Settings" />
      <SettingsTabs />

      <Card className="max-w-2xl">
        <h3 className="mb-4 text-base font-medium text-aire-midnight">Company</h3>
        <dl className="space-y-3 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-b border-aire-border-subtle pb-3 last:border-0 last:pb-0">
              <dt className="shrink-0 text-aire-slate">{k}</dt>
              <dd className="text-right font-medium text-aire-midnight">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[13px] text-aire-slate">
          Company details are read-only in this preview.
        </p>
      </Card>
    </div>
  );
}
