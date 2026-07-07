"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BarChart3, Search } from "lucide-react";
import { AskAire } from "@/components/reports/ask-aire";
import { Badge, Button, Card, PageTitle, SectionLabel } from "@/components/shared/ui";
import { recentReports, reportDefs } from "@/data/reports";

const CATEGORY_COLORS: Record<
  string,
  "primary" | "agent" | "success" | "warning" | "neutral" | "danger"
> = {
  Payroll: "primary",
  People: "success",
  Time: "warning",
  Pay: "primary",
  Benefits: "agent",
  Finance: "neutral",
  Compliance: "danger",
};

export default function ReportsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(reportDefs.map((r) => r.category)))];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reportDefs.filter(
      (r) =>
        (!q || r.name.toLowerCase().includes(q) || r.description.toLowerCase().includes(q)) &&
        (category === "All" || r.category === category)
    );
  }, [query, category]);

  return (
    <div>
      <PageTitle title="Reports" />

      <AskAire />

      {/* Recent */}
      <div className="mt-8">
        <SectionLabel>Recent Reports</SectionLabel>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {recentReports.map((r) => {
            const def = reportDefs.find((d) => d.id === r.id)!;
            return (
              <Link key={r.id} href={`/reports/${r.id}`}>
                <Card className="h-full transition-shadow duration-150 hover:shadow-elevation-2">
                  <BarChart3 size={20} strokeWidth={1.5} className="text-aire-primary" />
                  <p className="mt-3 text-sm font-medium text-aire-midnight">{def.name}</p>
                  <p className="mt-0.5 text-[13px] text-aire-slate">{r.period}</p>
                  <p className="mt-2 text-xs text-aire-slate">{r.viewed}</p>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Library */}
      <div className="mt-8">
        <SectionLabel>Report Library</SectionLabel>
        <div className="mb-3 mt-3 flex flex-wrap items-center gap-2">
          <div className="flex h-9 min-w-52 items-center gap-2 rounded-lg border border-aire-border bg-aire-white px-3 focus-within:border-aire-primary sm:max-w-xs">
            <Search size={15} strokeWidth={1.5} className="text-aire-slate" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reports..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-aire-slate"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-9 rounded-lg border border-aire-border bg-aire-white px-2.5 text-sm text-aire-midnight outline-none focus:border-aire-primary"
            aria-label="Filter by category"
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <Card className="p-0">
          {filtered.map((r) => (
            <div
              key={r.id}
              className="flex items-center gap-4 border-b border-aire-border-subtle px-6 py-3 last:border-0"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-aire-midnight">{r.name}</p>
                <p className="truncate text-[13px] text-aire-slate">{r.description}</p>
              </div>
              <Badge variant={CATEGORY_COLORS[r.category] ?? "neutral"}>{r.category}</Badge>
              <Link href={`/reports/${r.id}`}>
                <Button>Run</Button>
              </Link>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="px-6 py-10 text-center text-sm text-aire-slate">
              No reports match — try asking Aire directly instead.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
