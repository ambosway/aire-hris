"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bell, Bot, ChevronDown, HelpCircle, LogOut, Search, Settings } from "lucide-react";
import { useApp } from "@/lib/store";
import { currentUser } from "@/data/employees";
import { avatarColor, cn, initials } from "@/lib/utils";
import { Avatar } from "@/components/shared/ui";

export function TopBar() {
  const { notifications, markNotificationsRead, setSearchOpen } = useApp();
  const [bellOpen, setBellOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const unread = notifications.filter((n) => !n.read).length;
  const bellRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) setBellOpen(false);
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-aire-border bg-aire-white px-4 md:px-6">
      {/* Wordmark */}
      <Link href="/" className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-aire-agent text-white">
          <Bot size={18} strokeWidth={1.75} />
        </div>
        <span className="text-lg font-semibold tracking-tight text-aire-midnight">aire</span>
      </Link>

      {/* Search */}
      <button
        onClick={() => setSearchOpen(true)}
        className="hidden w-72 items-center justify-between rounded-lg border border-aire-border px-3 py-1.5 text-sm text-aire-slate transition-colors duration-150 hover:bg-aire-cloud sm:flex"
      >
        <span className="flex items-center gap-2">
          <Search size={15} strokeWidth={1.5} />
          Search
        </span>
        <kbd className="rounded border border-aire-border bg-aire-cloud px-1.5 py-0.5 font-mono text-[11px] text-aire-slate">
          ⌘K
        </kbd>
      </button>

      <div className="flex items-center gap-1">
        {/* Mobile search icon */}
        <button
          onClick={() => setSearchOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-aire-slate hover:bg-aire-cloud sm:hidden"
          aria-label="Search"
        >
          <Search size={19} strokeWidth={1.5} />
        </button>

        {/* Notifications */}
        <div className="relative" ref={bellRef}>
          <button
            onClick={() => {
              setBellOpen((o) => !o);
              if (!bellOpen) markNotificationsRead();
            }}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-aire-slate transition-colors duration-150 hover:bg-aire-cloud"
            aria-label={`Notifications${unread ? ` (${unread} unread)` : ""}`}
          >
            <Bell size={19} strokeWidth={1.5} />
            {unread > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-aire-danger px-1 text-[10px] font-semibold text-white">
                {unread}
              </span>
            )}
          </button>
          {bellOpen && (
            <div className="animate-fade-in absolute right-0 top-11 w-96 max-w-[calc(100vw-2rem)] rounded-xl border border-aire-border bg-aire-white py-1.5 shadow-elevation-2">
              <p className="px-4 py-2 text-xs font-medium uppercase tracking-wide text-aire-slate">
                Notifications
              </p>
              {notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => {
                    setBellOpen(false);
                    router.push(n.href);
                  }}
                  className="block w-full px-4 py-2.5 text-left transition-colors duration-150 hover:bg-aire-cloud"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-aire-midnight">{n.title}</span>
                    <span className="shrink-0 text-xs text-aire-slate">{n.time}</span>
                  </span>
                  <span className="mt-0.5 block text-[13px] text-aire-slate">{n.detail}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-1.5 rounded-lg p-1.5 transition-colors duration-150 hover:bg-aire-cloud"
            aria-label="Account menu"
          >
            <Avatar
              size="sm"
              name={initials(currentUser.firstName, currentUser.lastName)}
              colorClass={avatarColor(currentUser.id)}
            />
            <ChevronDown size={14} className="text-aire-slate" />
          </button>
          {menuOpen && (
            <div className="animate-fade-in absolute right-0 top-11 w-56 rounded-xl border border-aire-border bg-aire-white py-1.5 shadow-elevation-2">
              <div className="border-b border-aire-border-subtle px-4 py-2.5">
                <p className="text-sm font-medium text-aire-midnight">
                  {currentUser.firstName} {currentUser.lastName}
                </p>
                <p className="text-xs text-aire-slate">{currentUser.email}</p>
              </div>
              {[
                { icon: Settings, label: "Settings", href: "/settings" },
                { icon: HelpCircle, label: "Help", href: "/settings" },
              ].map(({ icon: Icon, label, href }) => (
                <button
                  key={label}
                  onClick={() => {
                    setMenuOpen(false);
                    router.push(href);
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-aire-midnight transition-colors duration-150 hover:bg-aire-cloud"
                >
                  <Icon size={16} strokeWidth={1.5} className="text-aire-slate" />
                  {label}
                </button>
              ))}
              <button
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex w-full items-center gap-2.5 px-4 py-2 text-sm text-aire-midnight transition-colors duration-150 hover:bg-aire-cloud"
                )}
              >
                <LogOut size={16} strokeWidth={1.5} className="text-aire-slate" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
