import type { BenefitPlan, BenefitsEnrollmentRow } from "@/lib/types";
import { employees } from "./employees";

/**
 * Benefits state ahead of the open enrollment window (opens Jul 15).
 * Enrollment counts match the Benefits Enrollment report:
 * PPO 41 · HDHP 18 · no medical election 11 · Dental 52 · Vision 47 · 401(k) 44.
 */

export const enrollmentWindow = {
  opens: "Jul 15",
  closes: "Jul 31",
  materialsSent: "Jul 3",
  noElectionCount: 11,
};

export const benefitPlans: BenefitPlan[] = [
  {
    id: "plan_ppo",
    name: "Medical — PPO 500",
    category: "Medical",
    enrolled: 41,
    eligible: 70,
    employeeMonthly: "$185/mo",
    employerMonthly: 520,
    note: "Anthem · $500 deductible",
  },
  {
    id: "plan_hdhp",
    name: "Medical — HDHP + HSA",
    category: "Medical",
    enrolled: 18,
    eligible: 70,
    employeeMonthly: "$95/mo",
    employerMonthly: 460,
    note: "Includes $600/yr employer HSA seed",
  },
  {
    id: "plan_dental",
    name: "Dental",
    category: "Dental",
    enrolled: 52,
    eligible: 70,
    employeeMonthly: "$22/mo",
    employerMonthly: 38,
    note: "Delta Dental PPO",
  },
  {
    id: "plan_vision",
    name: "Vision",
    category: "Vision",
    enrolled: 47,
    eligible: 70,
    employeeMonthly: "$8/mo",
    employerMonthly: 14,
    note: "VSP",
  },
  {
    id: "plan_401k",
    name: "401(k)",
    category: "Retirement",
    enrolled: 44,
    eligible: 70,
    employeeMonthly: "5.4% avg deferral",
    employerMonthly: 0,
    note: "100% match up to 4% · immediate vesting",
  },
];

/** Total monthly employer cost across enrolled plans (~$32.2K/mo). */
export const employerMonthlyCost = benefitPlans.reduce(
  (a, p) => a + p.enrolled * p.employerMonthly,
  0
);

/**
 * Deterministic per-employee enrollment. A shuffled index (i*29 mod 70 — 29 is
 * coprime with 70) spreads plan assignment across departments while keeping
 * the exact counts above.
 */
export const enrollmentRows: BenefitsEnrollmentRow[] = employees.map((e, i) => {
  const j = (i * 29) % 70;
  if (e.status === "Onboarding") {
    return { employeeId: e.id, medical: "Not yet eligible", dental: false, vision: false, deferral: null };
  }
  return {
    employeeId: e.id,
    medical: j < 41 ? "PPO 500" : j < 59 ? "HDHP + HSA" : "Waived",
    dental: j < 52,
    vision: j < 47,
    deferral: j < 44 ? 3 + (j % 8) : null,
  };
});

/** Qualifying life events awaiting HR action. */
export const qleItems = [
  {
    id: "qle_maria",
    employeeId: "emp_007",
    title: "Qualifying life event: Maria Santos",
    detail: "Marriage on Jun 20 · Special enrollment window closes Jul 20",
    agentNote:
      "Maria can add her spouse to medical, dental, and vision outside open enrollment, but only until Jul 20. She hasn't submitted updated elections yet — I've drafted the election form and can send it with the deadline highlighted.",
    primaryAction: "Send election form",
    secondaryAction: "Mark handled",
  },
];
