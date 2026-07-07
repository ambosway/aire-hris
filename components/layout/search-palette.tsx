"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3,
  Clock,
  FileText,
  HeartHandshake,
  Home,
  Search,
  Settings,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { employees } from "@/data/employees";
import { reportDefs } from "@/data/reports";
import { fullName } from "@/lib/utils";

interface Result {
  key: string;
  label: string;
  detail: string;
  href: string;
  icon: typeof Home;
  group: "Pages" | "People" | "Reports";
}

const PAGES: Result[] = [
  { key: "p_home", label: "Home", detail: "Agent briefing", href: "/", icon: Home, group: "Pages" },
  { key: "p_time", label: "Time & Attendance", detail: "Timesheets, PTO, schedule", href: "/time", icon: Clock, group: "Pages" },
  { key: "p_people", label: "People", detail: "Employee directory", href: "/people", icon: Users, group: "Pages" },
  { key: "p_payroll", label: "Payroll", detail: "Pre-flight QA & pay runs", href: "/payroll", icon: Wallet, group: "Pages" },
  { key: "p_benefits", label: "Benefits", detail: "Plans & enrollment", href: "/benefits", icon: HeartHandshake, group: "Pages" },
  { key: "p_reports", label: "Reports", detail: "Ask Aire anything", href: "/reports", icon: BarChart3, group: "Pages" },
  { key: "p_agent", label: "Agent Log", detail: "Full audit trail", href: "/agent", icon: FileText, group: "Pages" },
  { key: "p_settings", label: "Settings", detail: "Policies & agent permissions", href: "/settings", icon: Settings, group: "Pages" },
];

export function SearchPalette() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [searchOpen]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    const people: Result[] = employees
      .filter((e) => !q || fullName(e).toLowerCase().includes(q) || e.department.toLowerCase().includes(q))
      .slice(0, q ? 6 : 3)
      .map((e) => ({
        key: e.id,
        label: fullName(e),
        detail: `${e.title} · ${e.department}`,
        href: `/people/${e.id}`,
        icon: User,
        group: "People" as const,
      }));
    const reports: Result[] = reportDefs
      .filter((r) => !q || r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q))
      .slice(0, q ? 5 : 3)
      .map((r) => ({
        key: r.id,
        label: r.name,
        detail: r.category,
        href: `/reports/${r.id}`,
        icon: BarChart3,
        group: "Reports" as const,
      }));
    const pages = PAGES.filter((p) => !q || p.label.toLowerCase().includes(q));
    return [...pages, ...people, ...reports];
  }, [query]);

  if (!searchOpen) return null;

  function go(href: string) {
    setSearchOpen(false);
    router.push(href);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-aire-midnight/20 px-4 pt-24"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="animate-fade-up w-full max-w-xl overflow-hidden rounded-xl bg-aire-white shadow-elevation-2">
        <div className="flex items-center gap-2.5 border-b border-aire-border px-4 py-3">
          <Search size={17} strokeWidth={1.5} className="text-aire-slate" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) go(results[0].href);
              if (e.key === "Escape") setSearchOpen(false);
            }}
            placeholder="Search people, reports, pages..."
            className="flex-1 bg-transparent text-sm text-aire-midnight outline-none placeholder:text-aire-slate"
          />
          <kbd className="rounded border border-aire-border bg-aire-cloud px-1.5 py-0.5 font-mono text-[11px] text-aire-slate">
            esc
          </kbd>
        </div>
        <div className="thin-scroll max-h-96 overflow-y-auto py-2">
          {(["Pages", "People", "Reports"] as const).map((group) => {
            const items = results.filter((r) => r.group === group);
            if (!items.length) return null;
            return (
              <div key={group}>
                <p className="px-4 pb-1 pt-2 text-xs font-medium uppercase tracking-wide text-aire-slate">
                  {group}
                </p>
                {items.map((r) => (
                  <button
                    key={r.key}
                    onClick={() => go(r.href)}
                    className="flex w-full items-center gap-3 px-4 py-2 text-left transition-colors duration-150 hover:bg-aire-cloud"
                  >
                    <r.icon size={16} strokeWidth={1.5} className="shrink-0 text-aire-slate" />
                    <span className="text-sm font-medium text-aire-midnight">{r.label}</span>
                    <span className="ml-auto truncate pl-4 text-xs text-aire-slate">{r.detail}</span>
                  </button>
                ))}
              </div>
            );
          })}
          {results.length === 0 && (
            <p className="px-4 py-6 text-center text-sm text-aire-slate">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
