"use client";

import { Info, Link2 } from "lucide-react";
import { SettingsTabs } from "@/components/settings/settings-tabs";
import { Badge, Button, Card, PageTitle } from "@/components/shared/ui";
import { useApp } from "@/lib/store";

const INTEGRATIONS = [
  {
    name: "Gusto",
    detail: "Payroll, benefits, and HR data sync",
    primary: true,
  },
  {
    name: "Rippling",
    detail: "HRIS and device management",
    primary: false,
  },
  {
    name: "BambooHR",
    detail: "HRIS and applicant tracking",
    primary: false,
  },
];

export default function IntegrationsPage() {
  const { pushToast } = useApp();

  return (
    <div>
      <PageTitle title="Settings" />
      <SettingsTabs />

      <div className="mb-4">
        <h2 className="text-xl font-semibold text-aire-midnight">Connect your HRIS</h2>
        <p className="mt-0.5 text-sm text-aire-slate">
          Aire sits on top of your existing payroll and HR system — it doesn&apos;t replace it.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {INTEGRATIONS.map((integration) => (
          <Card key={integration.name} className="flex flex-col">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-aire-primary-soft">
              <Link2 size={18} strokeWidth={1.5} className="text-aire-primary" />
            </div>
            <h3 className="mt-3 text-base font-medium text-aire-midnight">{integration.name}</h3>
            <p className="mt-0.5 flex-1 text-[13px] text-aire-slate">{integration.detail}</p>
            <div className="mt-4">
              {integration.primary ? (
                <Button
                  variant="primary"
                  onClick={() =>
                    pushToast("OAuth placeholder — this demo runs on pre-loaded sample data")
                  }
                >
                  Connect
                </Button>
              ) : (
                <Badge variant="neutral">Coming soon</Badge>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex gap-3 rounded-xl border border-aire-border bg-aire-white px-5 py-4 shadow-elevation-1">
        <Info size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-aire-primary" />
        <p className="text-sm leading-6 text-aire-slate">
          For this demo, sample data for{" "}
          <span className="font-medium text-aire-midnight">Meridian Property Group</span> (70
          employees) is pre-loaded. No live connection is required.
        </p>
      </div>
    </div>
  );
}
