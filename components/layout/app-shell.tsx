"use client";

import { useEffect, type ReactNode } from "react";
import { CheckCircle } from "lucide-react";
import { useApp } from "@/lib/store";
import { TopBar } from "./top-bar";
import { MobileNav, Sidebar } from "./sidebar";
import { AgentPanel } from "./agent-panel";
import { SearchPalette } from "./search-palette";

export function AppShell({ children }: { children: ReactNode }) {
  const { toasts, chatOpen, setChatOpen, searchOpen, setSearchOpen } = useApp();

  // Global keyboard shortcuts: ⌘K search, ⌘J chat
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setChatOpen(!chatOpen);
      }
      if (e.key === "Escape") {
        if (searchOpen) setSearchOpen(false);
        else if (chatOpen) setChatOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chatOpen, searchOpen, setChatOpen, setSearchOpen]);

  return (
    <div className="min-h-screen">
      <TopBar />
      <Sidebar />
      <MobileNav onChat={() => setChatOpen(true)} />

      <main className="pb-20 pt-16 md:pb-8 md:pl-16 lg:pl-60">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-8 md:py-8">{children}</div>
      </main>

      <AgentPanel />
      <SearchPalette />

      {/* Toasts */}
      <div className="pointer-events-none fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-8">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-toast pointer-events-auto flex items-center gap-2 rounded-lg bg-aire-midnight px-4 py-2.5 text-sm font-medium text-white shadow-elevation-2"
          >
            {!t.message.startsWith("✅") && (
              <CheckCircle size={15} strokeWidth={1.75} className="text-aire-success" />
            )}
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}
