"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/lib/store";
import { AgentAvatar } from "@/components/agent/bits";
import { timesheetStats, payPeriod } from "@/data/timesheets";

/** The hero card: the agent reports what it did overnight, in first person. */
export function AgentBriefing() {
  const { timesheets, pto, expenses, payrollAnomalies, payrollSubmitted } = useApp();

  const flagged = timesheets.filter((t) => t.status === "flagged").length;
  const ptoFlagged = pto.filter((r) => r.status === "needs_review").length;
  const expFlagged = expenses.filter((x) => x.status === "needs_review").length;
  const anomalies = payrollAnomalies.filter(
    (a) => a.status === "open" && a.severity === "warning"
  ).length;
  const allClear = flagged + ptoFlagged + expFlagged + anomalies === 0;

  return (
    <div className="animate-fade-up rounded-xl border-l-[3px] border-l-aire-agent bg-aire-agent-soft p-6">
      <div className="flex items-center gap-2.5">
        <AgentAvatar />
        <h2 className="text-base font-semibold text-aire-midnight">Agent Briefing</h2>
      </div>

      <div className="mt-4 space-y-3 text-[15px] leading-6 text-aire-midnight">
        <p>
          Overnight, I reviewed <strong>{timesheetStats.total} timesheets</strong> for the pay
          period ending {payPeriod.endLabel}. {timesheetStats.autoApproved} were clean and
          auto-approved.{" "}
          {flagged > 0 ? (
            <>
              <strong>{flagged} need your review:</strong>
            </>
          ) : (
            "You've resolved all the flagged ones — payroll is ready to sync."
          )}
        </p>
        {flagged > 0 && (
          <ul className="space-y-1 pl-1">
            <li>• 2 missed clock-outs (Sarah M., Li W.)</li>
            <li>• 3 overtime threshold alerts (Jake T., Maria S., David P.)</li>
            <li>• 1 schedule deviation (Ryan O., &gt;30 min off schedule)</li>
          </ul>
        )}
        <p>
          I also approved <strong>4 PTO requests</strong> that were within policy.{" "}
          {ptoFlagged > 0
            ? "1 PTO request needs your review (team coverage conflict on Jul 21)."
            : "The flagged PTO request has been resolved."}{" "}
          {expFlagged > 0 &&
            "One expense from Tom H. ($847) is over your auto-approval limit and waiting on you."}
        </p>
        <p>
          {payrollSubmitted
            ? "Wednesday's payroll run is submitted — employees are paid Friday."
            : anomalies > 0
              ? `I pre-flighted Wednesday's payroll run: ${anomalies} pay anomal${anomalies === 1 ? "y" : "ies"} need${anomalies === 1 ? "s" : ""} a decision before you submit.`
              : "Wednesday's payroll run passed pre-flight and is ready to submit."}{" "}
          On benefits: 11 employees still have no medical election ahead of the Jul 15 enrollment
          window — reminders are scheduled.
        </p>
      </div>

      {!allClear && (
        <Link
          href="/time/timesheets"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-aire-agent transition-colors duration-150 hover:bg-white/60"
        >
          Review flagged items
          <ArrowRight size={15} strokeWidth={2} />
        </Link>
      )}
    </div>
  );
}
