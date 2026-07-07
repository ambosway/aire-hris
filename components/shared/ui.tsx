import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---- Card ---- */

export function Card({
  className,
  accent,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  accent?: "warning" | "agent" | "danger" | "success";
}) {
  const accents = {
    warning: "border-l-[3px] border-l-aire-warning",
    agent: "border-l-[3px] border-l-aire-agent",
    danger: "border-l-[3px] border-l-aire-danger",
    success: "border-l-[3px] border-l-aire-success",
  };
  return (
    <div
      className={cn(
        "rounded-xl bg-aire-white p-6 shadow-elevation-1",
        accent && accents[accent],
        className
      )}
      {...props}
    />
  );
}

/* ---- Badge / status pill ---- */

type BadgeVariant = "success" | "warning" | "danger" | "agent" | "neutral" | "primary";

export function Badge({
  variant = "neutral",
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}) {
  const styles: Record<BadgeVariant, string> = {
    success: "bg-aire-success-soft text-aire-success",
    warning: "bg-aire-warning-soft text-aire-warning",
    danger: "bg-aire-danger-soft text-aire-danger",
    agent: "bg-aire-agent-soft text-aire-agent",
    primary: "bg-aire-primary-soft text-aire-primary",
    neutral: "bg-aire-border-subtle text-aire-slate",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ---- Button ---- */

type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";

export function Button({
  variant = "secondary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  const styles: Record<ButtonVariant, string> = {
    primary:
      "bg-aire-primary text-white hover:bg-aire-primary-hover disabled:opacity-50",
    secondary:
      "bg-aire-white text-aire-midnight border border-aire-border hover:bg-aire-cloud",
    ghost: "text-aire-primary hover:bg-aire-primary-soft",
    destructive: "bg-aire-danger text-white hover:opacity-90",
  };
  return (
    <button
      className={cn(
        "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors duration-150 ease-out disabled:cursor-not-allowed",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}

/* ---- Section label with rule ("── Needs Your Attention (3) ──") ---- */

export function SectionLabel({
  children,
  count,
  className,
}: {
  children: ReactNode;
  count?: number | string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="shrink-0 text-[13px] font-semibold text-aire-midnight">
        {children}
        {count !== undefined && (
          <span className="ml-1 font-medium text-aire-slate">({count})</span>
        )}
      </span>
      <div className="h-px flex-1 bg-aire-border" />
    </div>
  );
}

/* ---- Page title ---- */

export function PageTitle({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-semibold leading-9 text-aire-midnight">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-aire-slate">{subtitle}</p>}
      </div>
      {actions}
    </div>
  );
}

/* ---- Avatar (initials) ---- */

export function Avatar({
  name,
  colorClass,
  size = "md",
}: {
  name: string; // initials, e.g. "SM"
  colorClass: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "h-7 w-7 text-[11px]",
    md: "h-9 w-9 text-xs",
    lg: "h-14 w-14 text-lg",
  };
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold",
        sizes[size],
        colorClass
      )}
    >
      {name}
    </div>
  );
}

/* ---- Empty state ---- */

export function EmptyState({
  title,
  detail,
  tone = "neutral",
}: {
  title: string;
  detail?: string;
  tone?: "neutral" | "success";
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl px-6 py-12 text-center",
        tone === "success" ? "bg-aire-success-soft" : "bg-aire-white shadow-elevation-1"
      )}
    >
      {/* Simple line illustration — relaxed person at a desk */}
      <svg
        width="120"
        height="72"
        viewBox="0 0 120 72"
        fill="none"
        className={tone === "success" ? "text-aire-success" : "text-aire-slate"}
        aria-hidden
      >
        <circle cx="60" cy="22" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M45 52c0-9 6.5-15 15-15s15 6 15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="58" x2="102" y2="58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M30 58v8M90 58v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M79 34l6-6M84 37l8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </svg>
      <p className="mt-4 text-[15px] font-medium text-aire-midnight">{title}</p>
      {detail && <p className="mt-1 max-w-sm text-sm text-aire-slate">{detail}</p>}
    </div>
  );
}

/* ---- Simple data table ---- */

export function DataTable({
  columns,
  rows,
  mono = false,
}: {
  columns: string[];
  rows: (string | number)[][];
  mono?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-aire-border">
            {columns.map((c) => (
              <th
                key={c}
                className="whitespace-nowrap py-2.5 pr-6 text-xs font-medium uppercase tracking-wide text-aire-slate"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-aire-border-subtle last:border-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={cn(
                    "whitespace-nowrap py-2.5 pr-6",
                    j === 0 ? "font-medium text-aire-midnight" : "text-aire-slate",
                    mono && j > 0 && "font-mono text-[13px]"
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
