import { Bot, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small purple bot avatar — the agent's visual identity. */
export function AgentAvatar({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg bg-aire-agent text-white",
        size === "sm" ? "h-6 w-6" : "h-8 w-8"
      )}
    >
      <Bot size={size === "sm" ? 14 : 18} strokeWidth={1.75} />
    </div>
  );
}

/** "⚡ Agent" pill — marks any action taken by the AI, never a human. */
export function AgentBadge({ label = "Agent" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-aire-agent-soft px-2 py-0.5 text-xs font-medium text-aire-agent">
      <Zap size={11} strokeWidth={2} />
      {label}
    </span>
  );
}

/** Tiny inline zap for compact feeds. */
export function AgentZap() {
  return <Zap size={12} strokeWidth={2} className="shrink-0 text-aire-agent" aria-label="Agent action" />;
}

/** Three pulsing dots while the agent "thinks". */
export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-1 py-2" aria-label="Aire is typing">
      {[0, 1, 2].map((i) => (
        <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-aire-agent" />
      ))}
    </div>
  );
}
