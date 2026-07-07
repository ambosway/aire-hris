"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, UserPlus } from "lucide-react";
import { Avatar, Badge, Button, Card, PageTitle } from "@/components/shared/ui";
import { departments, employees } from "@/data/employees";
import { avatarColor, cn, fmtMonthYear, fullName, initials } from "@/lib/utils";

const PAGE_SIZE = 25;

export default function PeoplePage() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return employees.filter(
      (e) =>
        (!q || fullName(e).toLowerCase().includes(q) || e.title.toLowerCase().includes(q)) &&
        (dept === "All" || e.department === dept) &&
        (status === "All" || e.status === status)
    );
  }, [query, dept, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);

  const selectClass =
    "h-9 rounded-lg border border-aire-border bg-aire-white px-2.5 text-sm text-aire-midnight outline-none focus:border-aire-primary";

  return (
    <div>
      <PageTitle
        title="People"
        subtitle={`${employees.length} team members`}
        actions={
          <Button variant="primary">
            <UserPlus size={15} strokeWidth={1.75} />
            Add person
          </Button>
        }
      />

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex h-9 min-w-56 flex-1 items-center gap-2 rounded-lg border border-aire-border bg-aire-white px-3 focus-within:border-aire-primary sm:max-w-xs">
          <Search size={15} strokeWidth={1.5} className="text-aire-slate" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Search people..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-aire-slate"
          />
        </div>
        <select
          value={dept}
          onChange={(e) => {
            setDept(e.target.value);
            setPage(0);
          }}
          className={selectClass}
          aria-label="Filter by department"
        >
          <option>All</option>
          {departments.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(0);
          }}
          className={selectClass}
          aria-label="Filter by status"
        >
          <option>All</option>
          <option>Active</option>
          <option>Onboarding</option>
        </select>
      </div>

      <Card className="p-0">
        {visible.map((e) => (
          <Link
            key={e.id}
            href={`/people/${e.id}`}
            className="flex items-center gap-4 border-b border-aire-border-subtle px-6 py-3.5 transition-colors duration-150 last:border-0 hover:bg-aire-cloud"
          >
            <Avatar name={initials(e.firstName, e.lastName)} colorClass={avatarColor(e.id)} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-aire-midnight">{fullName(e)}</p>
              <p className="truncate text-[13px] text-aire-slate">{e.title}</p>
            </div>
            <span className="hidden w-28 text-sm text-aire-slate sm:block">{e.department}</span>
            <span className="hidden w-28 text-[13px] text-aire-slate md:block">
              Since {fmtMonthYear(e.startDate)}
            </span>
            <Badge variant={e.status === "Active" ? "success" : "primary"}>{e.status}</Badge>
          </Link>
        ))}
        {visible.length === 0 && (
          <p className="px-6 py-10 text-center text-sm text-aire-slate">
            No one matches those filters.
          </p>
        )}
      </Card>

      {/* Pagination */}
      {pages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-aire-slate">
            Showing {current * PAGE_SIZE + 1}–{Math.min((current + 1) * PAGE_SIZE, filtered.length)}{" "}
            of {filtered.length}
          </p>
          <div className="flex gap-2">
            <Button disabled={current === 0} onClick={() => setPage(current - 1)}>
              <ChevronLeft size={15} /> Prev
            </Button>
            <Button
              disabled={current >= pages - 1}
              onClick={() => setPage(current + 1)}
              className={cn(current >= pages - 1 && "opacity-50")}
            >
              Next <ChevronRight size={15} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
