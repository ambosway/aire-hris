"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  Bell,
  CalendarCheck,
  ChevronDown,
  Clock,
  HeartHandshake,
  Lightbulb,
  Receipt,
  Search,
  Shield,
  Wallet,
} from "lucide-react";
import { Badge, Card, PageTitle } from "@/components/shared/ui";
import { AgentZap } from "@/components/agent/bits";
import { agentLog } from "@/data/agent-log";
import type { AgentActionType } from "@/lib/types";
import { cn } from "@/lib/utils";

const TYPE_META: Record<AgentActionType, { label: string; icon: typeof Clock }> = {
  timesheet: { label: "Timesheets", icon: Clock },
  pto: { label: "PTO", icon: CalendarCheck },
  expense: { label: "Expenses", icon: Receipt },
  reminder: { label: "Reminders", icon: Bell },
  compliance: { label: "Compliance", icon: Shield },
  insight: { label: "Insights", icon: Lightbulb },
  report: { label: "Reports", icon: BarChart3 },
  payroll: { label: "Payroll", icon: Wallet },
  benefits: { label: "Benefits", icon: HeartHandshake },
};

const DAY_LABELS: Record<string, string> = {
  "2026-07-07": "Today, Jul 7",
  "2026-07-06": "Yesterday, Jul 6",
  "2026-07-05": "Sunday, Jul 5",
  "2026-07-03": "Friday, Jul 3",
  "2026-07-02": "Thursday, Jul 2",
  "2026-07-01": "Wednesday, Jul 1",
};

function timeOf(ts: string): string {
  const d = new Date(ts);
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export default function AgentLogPage() {
  const [typeFilter, setTypeFilter] = useState<"all" | AgentActionType>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agentLog.filter(
      (e) =>
        (typeFilter === "all" || e.type === typeFilter) &&
        (!q ||
          e.title.toLowerCase().includes(q) ||
          e.details.some((d) => d.toLowerCase().includes(q)))
    );
  }, [typeFilter, query]);

  const byDay = useMemo(() => {
    const groups = new Map<string, typeof agentLog>();
    for (const entry of filtered) {
      const day = entry.timestamp.slice(0, 10);
      if (!groups.has(day)) groups.set(day, []);
      groups.get(day)!.push(entry);
    }
    return Array.from(groups.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  function toggle(id: string) {
    setExpanded((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div>
      <PageTitle
        title="Agent Activity Log"
        subtitle="Everything Aire has done, with its reasoning — the full audit trail."
      />

      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as "all" | AgentActionType)}
          className="h-9 rounded-lg border border-aire-border bg-aire-white px-2.5 text-sm text-aire-midnight outline-none focus:border-aire-primary"
          aria-label="Filter by action type"
        >
          <option value="all">All types</option>
          {(Object.keys(TYPE_META) as AgentActionType[]).map((t) => (
            <option key={t} value={t}>
              {TYPE_META[t].label}
            </option>
          ))}
        </select>
        <div className="flex h-9 min-w-52 items-center gap-2 rounded-lg border border-aire-border bg-aire-white px-3 focus-within:border-aire-primary sm:max-w-xs">
          <Search size={15} strokeWidth={1.5} className="text-aire-slate" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search actions..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-aire-slate"
          />
        </div>
      </div>

      {byDay.map(([day, entries]) => (
        <section key={day} className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="shrink-0 text-[13px] font-semibold text-aire-midnight">
              {DAY_LABELS[day] ?? day}
            </span>
            <div className="h-px flex-1 bg-aire-border" />
          </div>
          <Card className="p-0">
            {entries.map((entry) => {
              const Icon = TYPE_META[entry.type].icon;
              const isOpen = expanded.has(entry.id);
              return (
                <button
                  key={entry.id}
                  onClick={() => toggle(entry.id)}
                  className="flex w-full items-start gap-3 border-b border-aire-border-subtle px-5 py-3.5 text-left transition-colors duration-150 last:border-0 hover:bg-aire-cloud"
                >
                  <span className="w-16 shrink-0 pt-0.5 font-mono text-xs text-aire-slate">
                    {timeOf(entry.timestamp)}
                  </span>
                  <Icon size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-aire-slate" />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <AgentZap />
                      <span className="text-sm font-medium text-aire-midnight">{entry.title}</span>
                      {entry.status === "awaiting_review" && (
                        <Badge variant="warning">Awaiting your review</Badge>
                      )}
                    </span>
                    <span className={cn("mt-1 block space-y-0.5", !isOpen && "truncate")}>
                      {(isOpen ? entry.details : entry.details.slice(0, 1)).map((d, i) => (
                        <span key={i} className="block text-[13px] leading-5 text-aire-slate">
                          {d}
                        </span>
                      ))}
                    </span>
                  </span>
                  <ChevronDown
                    size={15}
                    className={cn(
                      "mt-1 shrink-0 text-aire-slate transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
              );
            })}
          </Card>
        </section>
      ))}

      {filtered.length === 0 && (
        <p className="py-10 text-center text-sm text-aire-slate">No matching agent actions.</p>
      )}
    </div>
  );
}
