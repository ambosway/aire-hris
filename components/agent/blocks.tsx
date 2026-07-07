"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AgentBlock } from "@/lib/types";
import { AireChart } from "@/components/shared/charts";
import { DataTable } from "@/components/shared/ui";

/** Renders the agent's structured response blocks (chat + conversational BI). */
export function AgentBlocks({
  blocks,
  chartHeight = 160,
}: {
  blocks: AgentBlock[];
  chartHeight?: number;
}) {
  return (
    <div className="space-y-3">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "text":
            return (
              <p key={i} className="text-[15px] leading-6 text-aire-midnight">
                {block.text}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="space-y-1 text-[15px] leading-6 text-aire-midnight">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-aire-slate">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="rounded-lg border border-aire-border-subtle p-3">
                <DataTable columns={block.columns} rows={block.rows} />
              </div>
            );
          case "chart":
            return (
              <div key={i} className="rounded-lg border border-aire-border-subtle p-3">
                <AireChart spec={block.chart} height={chartHeight} />
              </div>
            );
          case "links":
            return (
              <div key={i} className="flex flex-wrap gap-2 pt-1">
                {block.links.map((link) => (
                  <Link
                    key={link.href + link.label}
                    href={link.href}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-aire-primary transition-colors duration-150 hover:bg-aire-primary-soft"
                  >
                    {link.label}
                    <ArrowRight size={14} strokeWidth={2} />
                  </Link>
                ))}
              </div>
            );
        }
      })}
    </div>
  );
}
