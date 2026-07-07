"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ChartSpec } from "@/lib/types";
import { fmtCurrency, fmtNumber } from "@/lib/utils";

function formatValue(v: number, format: ChartSpec["format"]): string {
  if (format === "currency") return fmtCurrency(v, { compact: true });
  if (format === "hours") return `${fmtNumber(v)} hrs`;
  return fmtNumber(v);
}

const AXIS = { fontSize: 11, fill: "#64748b" } as const;

export function AireChart({ spec, height = 200 }: { spec: ChartSpec; height?: number }) {
  const tickFmt = (v: number) => formatValue(v, spec.format);
  const tooltip = (
    <Tooltip
      cursor={{ fill: "#f1f5f9" }}
      contentStyle={{
        borderRadius: 8,
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 6px rgba(0,0,0,0.04)",
        fontSize: 12,
        fontFamily: "inherit",
      }}
      formatter={(v) => [formatValue(Number(v), spec.format), spec.title ?? "Value"]}
    />
  );

  return (
    <div>
      {spec.title && (
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-aire-slate">
          {spec.title}
        </p>
      )}
      <ResponsiveContainer width="100%" height={height}>
        {spec.type === "bar" ? (
          <BarChart data={spec.data} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#f1f5f9" />
            <XAxis
              dataKey="label"
              tick={AXIS}
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              interval={0}
              angle={spec.data.length > 7 ? -30 : 0}
              textAnchor={spec.data.length > 7 ? "end" : "middle"}
              height={spec.data.length > 7 ? 48 : 24}
            />
            <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={tickFmt} width={56} />
            {tooltip}
            <Bar
              dataKey="value"
              fill="#2563eb"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
              isAnimationActive={false}
            />
          </BarChart>
        ) : (
          <LineChart data={spec.data} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="label" tick={AXIS} axisLine={{ stroke: "#e2e8f0" }} tickLine={false} />
            <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={tickFmt} width={56} />
            {tooltip}
            <Line
              type="monotone"
              dataKey="value"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ r: 3, fill: "#2563eb" }}
              isAnimationActive={false}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
