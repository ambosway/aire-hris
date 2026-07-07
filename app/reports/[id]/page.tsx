"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useMemo } from "react";
import { ArrowLeft, Download, Mail } from "lucide-react";
import { Badge, Button, Card, DataTable, PageTitle } from "@/components/shared/ui";
import { AireChart } from "@/components/shared/charts";
import { getReportView } from "@/data/reports";
import { getEmployee } from "@/data/employees";
import { useApp } from "@/lib/store";
import { fmtNumber, fullName } from "@/lib/utils";

export default function ReportViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { pushToast, timesheets } = useApp();

  const view = useMemo(() => {
    const v = getReportView(id);
    if (v && id === "time-tracking") {
      // This report reads live timesheet state.
      return {
        ...v,
        rows: timesheets.map((t) => {
          const e = getEmployee(t.employeeId);
          return [
            fullName(e),
            e.department,
            fmtNumber(t.totalHours, 1),
            t.otHours ? fmtNumber(t.otHours, 1) : "—",
          ];
        }),
        note: "Current pay period (Jun 22 – Jul 5) · 53 tracked employees",
      };
    }
    return v;
  }, [id, timesheets]);

  if (!view) notFound();

  return (
    <div>
      <Link
        href="/reports"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-aire-slate transition-colors duration-150 hover:text-aire-midnight"
      >
        <ArrowLeft size={15} strokeWidth={1.75} /> Reports
      </Link>

      <PageTitle
        title={view.def.name}
        subtitle={view.def.description}
        actions={
          <div className="flex gap-2">
            <Button onClick={() => pushToast("CSV downloaded (demo)")}>
              <Download size={15} strokeWidth={1.75} /> CSV
            </Button>
            <Button onClick={() => pushToast("PDF export started (demo)")}>
              <Download size={15} strokeWidth={1.75} /> PDF
            </Button>
            <Button onClick={() => pushToast("Report emailed to you (demo)")}>
              <Mail size={15} strokeWidth={1.75} /> Email
            </Button>
          </div>
        }
      />

      <div className="mb-4">
        <Badge variant="primary">{view.def.category}</Badge>
      </div>

      {view.note && (
        <div className="mb-4 rounded-xl border-l-[3px] border-l-aire-agent bg-aire-agent-soft px-5 py-3.5">
          <p className="text-sm leading-6 text-aire-midnight">
            <span className="font-semibold text-aire-agent">⚡ Aire: </span>
            {view.note}
          </p>
        </div>
      )}

      {view.chart && (
        <Card className="mb-4">
          <AireChart spec={view.chart} height={260} />
        </Card>
      )}

      <Card>
        <DataTable columns={view.columns} rows={view.rows} mono />
      </Card>
    </div>
  );
}
