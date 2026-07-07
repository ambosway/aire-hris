"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { AgentAvatar, TypingIndicator } from "@/components/agent/bits";
import { AgentBlocks } from "@/components/agent/blocks";

/** Right-side slide-out chat panel — the always-available assistant (⌘J). */
export function AgentPanel() {
  const { chatOpen, setChatOpen, chatMessages, agentTyping, sendChat } = useApp();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (chatOpen) {
      inputRef.current?.focus();
    }
  }, [chatOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chatMessages, agentTyping, chatOpen]);

  function submit() {
    if (!draft.trim()) return;
    sendChat(draft);
    setDraft("");
    if (inputRef.current) inputRef.current.style.height = "auto";
  }

  return (
    <>
      {/* Floating action button */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-20 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-aire-agent text-white shadow-elevation-2 transition-transform duration-150 hover:scale-105 md:bottom-6 md:right-6"
          aria-label="Open Aire chat (⌘J)"
          title="Ask Aire (⌘J)"
        >
          <MessageSquare size={20} strokeWidth={1.75} />
        </button>
      )}

      {chatOpen && (
        <aside
          className="animate-slide-in-right fixed bottom-0 right-0 top-16 z-40 flex w-full flex-col border-l border-aire-border bg-aire-white shadow-elevation-2 sm:w-[420px]"
          aria-label="Aire chat panel"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-aire-border px-4 py-3">
            <div className="flex items-center gap-2.5">
              <AgentAvatar />
              <div>
                <p className="text-sm font-semibold text-aire-midnight">Aire</p>
                <p className="text-xs text-aire-slate">Your HR operations agent</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-aire-slate transition-colors duration-150 hover:bg-aire-cloud"
              aria-label="Close chat"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="thin-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {chatMessages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-aire-primary-soft px-3.5 py-2 text-[15px] leading-6 text-aire-midnight">
                    {msg.blocks[0]?.kind === "text" ? msg.blocks[0].text : ""}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex gap-2.5">
                  <AgentAvatar size="sm" />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <AgentBlocks blocks={msg.blocks} chartHeight={140} />
                  </div>
                </div>
              )
            )}
            {agentTyping && (
              <div className="flex gap-2.5">
                <AgentAvatar size="sm" />
                <TypingIndicator />
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-aire-border p-3">
            <div className="flex items-end gap-2 rounded-xl border border-aire-border bg-aire-white px-3 py-2 focus-within:border-aire-primary">
              <textarea
                ref={inputRef}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit();
                  }
                }}
                rows={1}
                placeholder="Ask Aire..."
                className="max-h-30 flex-1 resize-none bg-transparent text-sm leading-6 text-aire-midnight outline-none placeholder:text-aire-slate"
              />
              <button
                onClick={submit}
                disabled={!draft.trim()}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-aire-primary text-white transition-colors duration-150 hover:bg-aire-primary-hover disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={15} strokeWidth={2} />
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
