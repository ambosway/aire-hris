"use client";

import { useRef, useState } from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import type { AgentBlock } from "@/lib/types";
import { answerQuery, suggestedQueries } from "@/lib/agent-brain";
import { useApp } from "@/lib/store";
import { AgentAvatar, TypingIndicator } from "@/components/agent/bits";
import { AgentBlocks } from "@/components/agent/blocks";
import { Button, Card } from "@/components/shared/ui";

interface Exchange {
  question: string;
  blocks: AgentBlock[] | null; // null while "thinking"
}

/** Conversational BI — ask a question, get an answer with a chart. */
export function AskAire() {
  const { pushToast } = useApp();
  const [draft, setDraft] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    setDraft("");
    setExchanges((xs) => [...xs, { question: q, blocks: null }]);
    setTimeout(() => {
      setExchanges((xs) =>
        xs.map((x, i) => (i === xs.length - 1 && x.blocks === null ? { ...x, blocks: answerQuery(q) } : x))
      );
    }, 1100);
  }

  return (
    <div className="space-y-4">
      {/* Prompt card */}
      <div className="rounded-xl border-l-[3px] border-l-aire-agent bg-aire-agent-soft p-6">
        <div className="flex items-center gap-2.5">
          <MessageSquare size={18} strokeWidth={1.75} className="text-aire-agent" />
          <h2 className="text-base font-semibold text-aire-midnight">
            Ask Aire anything about your HR data
          </h2>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-aire-border bg-aire-white px-4 py-1.5 focus-within:border-aire-primary">
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && ask(draft)}
            placeholder="What did we spend on overtime last quarter compared to Q1?"
            className="h-9 flex-1 bg-transparent text-sm outline-none placeholder:text-aire-slate"
          />
          <button
            onClick={() => ask(draft)}
            disabled={!draft.trim()}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-aire-primary text-white transition-colors duration-150 hover:bg-aire-primary-hover disabled:opacity-40"
            aria-label="Ask"
          >
            <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>
        <p className="mt-3 text-[13px] text-aire-slate">
          Try:{" "}
          {suggestedQueries.map((s, i) => (
            <span key={s}>
              {i > 0 && " · "}
              <button
                onClick={() => ask(s)}
                className="font-medium text-aire-agent transition-colors duration-150 hover:underline"
              >
                &ldquo;{s}&rdquo;
              </button>
            </span>
          ))}
        </p>
      </div>

      {/* Responses */}
      {exchanges.map((x, i) => (
        <div key={i} className="animate-fade-up space-y-3">
          <div className="flex items-start gap-2.5 px-1">
            <MessageSquare size={16} strokeWidth={1.75} className="mt-1 shrink-0 text-aire-slate" />
            <p className="text-[15px] font-medium text-aire-midnight">{x.question}</p>
          </div>
          <Card>
            <div className="mb-3 flex items-center gap-2">
              <AgentAvatar size="sm" />
              <span className="text-sm font-semibold text-aire-agent">⚡ Aire</span>
            </div>
            {x.blocks ? (
              <>
                <AgentBlocks blocks={x.blocks} chartHeight={200} />
                <div className="mt-4 flex flex-wrap gap-2 border-t border-aire-border-subtle pt-4">
                  <Button onClick={() => pushToast("PDF export started — I'll email it to you (demo)")}>
                    Export as PDF
                  </Button>
                  <Button onClick={() => pushToast("Scheduled — I'll run this every Monday at 8 AM (demo)")}>
                    Schedule this report
                  </Button>
                  <Button variant="ghost" onClick={() => inputRef.current?.focus()}>
                    Ask a follow-up...
                  </Button>
                </div>
              </>
            ) : (
              <TypingIndicator />
            )}
          </Card>
        </div>
      ))}
    </div>
  );
}
