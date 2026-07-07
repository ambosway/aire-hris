"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useApp } from "@/lib/store";
import { AgentZap } from "@/components/agent/bits";
import { SectionLabel } from "@/components/shared/ui";

/** Compact trust-building feed of everything handled today. */
export function HandledFeed() {
  const { handled } = useApp();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? handled : handled.slice(0, 6);
  const agentCount = handled.filter((h) => h.by === "agent").length;

  return (
    <section>
      <SectionLabel count={`${agentCount} today`}>Handled by Agent</SectionLabel>
      <div className="mt-3 rounded-xl bg-aire-white px-5 py-2 shadow-elevation-1">
        {visible.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-2.5 border-b border-aire-border-subtle py-2.5 last:border-0"
          >
            <CheckCircle size={16} strokeWidth={1.75} className="shrink-0 text-aire-success" />
            <span className="min-w-0 flex-1 truncate text-sm text-aire-midnight">{item.text}</span>
            {item.by === "agent" ? (
              <AgentZap />
            ) : (
              <span className="shrink-0 text-[11px] font-medium text-aire-slate">you</span>
            )}
            <span className="w-16 shrink-0 text-right text-xs text-aire-slate">{item.time}</span>
          </div>
        ))}
        <div className="flex items-center justify-between py-2.5">
          {handled.length > 6 && (
            <button
              onClick={() => setExpanded((e) => !e)}
              className="text-sm font-medium text-aire-slate transition-colors duration-150 hover:text-aire-midnight"
            >
              {expanded ? "Show less" : `Show ${handled.length - 6} more`}
            </button>
          )}
          <Link
            href="/agent"
            className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-aire-primary hover:underline"
          >
            View all agent activity <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
