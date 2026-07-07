import { Cake, CalendarDays, Landmark, Wallet } from "lucide-react";
import { upcomingEvents } from "@/data/notifications";
import { SectionLabel } from "@/components/shared/ui";

const ICONS = {
  payroll: Wallet,
  benefits: CalendarDays,
  tax: Landmark,
  celebration: Cake,
} as const;

export function Upcoming() {
  return (
    <section>
      <SectionLabel>Upcoming</SectionLabel>
      <div className="mt-3 rounded-xl bg-aire-white px-5 py-2 shadow-elevation-1">
        {upcomingEvents.map((ev) => {
          const Icon = ICONS[ev.icon];
          return (
            <div
              key={ev.id}
              className="flex items-center gap-3 border-b border-aire-border-subtle py-3 last:border-0"
            >
              <Icon
                size={17}
                strokeWidth={1.5}
                className={ev.icon === "celebration" ? "shrink-0 text-aire-warning" : "shrink-0 text-aire-slate"}
              />
              <span className="flex-1 text-sm text-aire-midnight">{ev.label}</span>
              <span className="rounded-full bg-aire-border-subtle px-2.5 py-0.5 text-xs font-medium text-aire-slate">
                {ev.date}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
