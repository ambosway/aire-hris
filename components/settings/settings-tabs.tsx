"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/settings", label: "General" },
  { href: "/settings/policies", label: "Policies" },
  { href: "/settings/permissions", label: "Agent Permissions" },
  { href: "/settings/integrations", label: "Integrations" },
];

export function SettingsTabs() {
  const pathname = usePathname();
  return (
    <div className="mb-6 flex gap-1 overflow-x-auto border-b border-aire-border">
      {TABS.map((tab) => {
        const active =
          tab.href === "/settings" ? pathname === "/settings" : pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors duration-150",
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
