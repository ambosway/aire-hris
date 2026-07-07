export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function fmtCurrency(n: number, opts?: { cents?: boolean; compact?: boolean }): string {
  if (opts?.compact) {
    if (Math.abs(n) >= 1000)
      return `$${(n / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}K`;
    return `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  }
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: opts?.cents ? 2 : 0,
    maximumFractionDigits: opts?.cents ? 2 : 0,
  });
}

export function fmtNumber(n: number, decimals = 0): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtHours(n: number): string {
  return `${fmtNumber(n, n % 1 === 0 ? 0 : 1)} hrs`;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2026-07-14" -> "Jul 14, 2026" (or "Jul 14" without year) */
export function fmtDate(iso: string, withYear = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}${withYear ? `, ${y}` : ""}`;
}

/** "2024-03-15" -> "Mar 2024" */
export function fmtMonthYear(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function initials(first: string, last: string): string {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}

export function fullName(e: { firstName: string; lastName: string }): string {
  return `${e.firstName} ${e.lastName}`;
}

/** "Jane D." style short name */
export function shortName(e: { firstName: string; lastName: string }): string {
  return `${e.firstName} ${e.lastName[0]}.`;
}

let idCounter = 0;
export function uid(prefix = "id"): string {
  idCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${idCounter}`;
}

/** Deterministic avatar background from a string (stays in brand palette). */
export function avatarColor(seed: string): string {
  const palette = [
    "bg-aire-primary-soft text-aire-primary",
    "bg-aire-agent-soft text-aire-agent",
    "bg-aire-success-soft text-aire-success",
    "bg-aire-warning-soft text-aire-warning",
  ];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 997;
  return palette[h % palette.length];
}
