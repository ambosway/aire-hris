"use client";

import { useEffect, useState } from "react";
import { AgentBriefing } from "@/components/home/agent-briefing";
import { AttentionSection } from "@/components/home/attention-section";
import { HandledFeed } from "@/components/home/handled-feed";
import { Upcoming } from "@/components/home/upcoming";
import { currentUser } from "@/data/employees";

function useToday() {
  // Render date client-side only to avoid SSR/client clock mismatches.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return now;
}

export default function HomePage() {
  const now = useToday();
  const hour = now?.getHours() ?? 9;
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const dateLabel = now?.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="space-y-8">
      <div className="flex items-baseline justify-between">
        <h1 className="text-[28px] font-semibold leading-9 text-aire-midnight">
          {greeting}, {currentUser.firstName}.
        </h1>
        <span className="text-sm text-aire-slate">{dateLabel}</span>
      </div>

      <AgentBriefing />
      <AttentionSection />
      <HandledFeed />
      <Upcoming />
    </div>
  );
}
