"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/time/timesheets", label: "Timesheets" },
  { href: "/time/pto", label: "PTO Requests" },
  { href: "/time/schedule", label: "Schedule" },
];

export function TimeTabs() {
  const pathname = usePathname();
  return (
    <div className="mb-6 flex gap-1 border-b border-aire-border">
      {TABS.map((tab) => {
        const active = pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "-mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition-colors duration-150",
              active
                ? "border-aire-primary text-aire-primary"
                : "border-transparent text-aire-slate hover:text-aire-midnight"
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
