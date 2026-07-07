"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Bot, Clock, HeartHandshake, Home, Settings, Users, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home", icon: Home },
  { divider: true },
  { href: "/time", label: "Time & Attendance", icon: Clock },
  { href: "/people", label: "People", icon: Users },
  { href: "/payroll", label: "Payroll", icon: Wallet },
  { href: "/benefits", label: "Benefits", icon: HeartHandshake },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { divider: true },
  { href: "/agent", label: "Agent Log", icon: Bot },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 top-16 z-20 hidden w-16 flex-col gap-0.5 border-r border-aire-border-subtle bg-aire-white py-4 md:flex lg:w-60"
      aria-label="Main navigation"
    >
      {NAV.map((item, i) => {
        if ("divider" in item && item.divider) {
          return <div key={`div_${i}`} className="mx-4 my-2 h-px bg-aire-border-subtle" />;
        }
        const { href, label, icon: Icon } = item as { href: string; label: string; icon: typeof Home };
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            title={label}
            className={cn(
              "relative mx-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150",
              active
                ? "bg-aire-primary-soft text-aire-primary"
                : "text-aire-slate hover:bg-aire-cloud hover:text-aire-midnight"
            )}
          >
            {active && (
              <span className="absolute -left-2 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r bg-aire-primary" />
            )}
            <Icon size={20} strokeWidth={1.5} className="shrink-0" />
            <span className="hidden lg:inline">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

/** Bottom navigation on mobile (<768px). */
export function MobileNav({ onChat }: { onChat: () => void }) {
  const pathname = usePathname();
  const items = [
    { href: "/", label: "Home", icon: Home },
    { href: "/time", label: "Time", icon: Clock },
    { href: "/people", label: "People", icon: Users },
    { href: "/reports", label: "Reports", icon: BarChart3 },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 flex h-14 items-stretch justify-around border-t border-aire-border bg-aire-white md:hidden">
      {items.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium",
              active ? "text-aire-primary" : "text-aire-slate"
            )}
          >
            <Icon size={19} strokeWidth={1.5} />
            {label}
          </Link>
        );
      })}
      <button
        onClick={onChat}
        className="flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-aire-agent"
      >
        <Bot size={19} strokeWidth={1.5} />
        Chat
      </button>
    </nav>
  );
}
