# Aire — Your AI HR Operations Team

Demo-ready MVP of an **agentic HR operations platform**: an AI agent reviews timesheets,
approves PTO, flags exceptions, and answers questions about your HR data — you supervise.

Built from the MVP product spec (Jul 7, 2026). All data is seeded/mocked — no live HRIS
connection. The demo company is **Meridian Property Group** (70 employees, Indianapolis).

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (deploys cleanly to Vercel)
```

## The 5-minute demo flow

1. **Home** — the Agent Briefing: 53 timesheets reviewed overnight, 47 auto-approved, 6 flagged.
2. **Timesheets** — open Sarah Martinez's flagged card, click **Accept 8.0 hrs**. Card collapses, toast confirms.
3. **PTO Requests** — Mike Chen's coverage conflict. Click **Approve Jul 22–25** (the agent's suggested fix).
4. **Payroll** — the agent pre-flighted Wednesday's run (14 checks) and flagged 2 pay anomalies.
   Resolve them; the Submit button stays locked until every blocker is cleared — and submitting is
   the one thing the agent can never do.
5. **Benefits** — enrollment status ahead of the Jul 15 window, a pending QLE (Maria Santos), and
   one-click "send reminders" to the 11 employees with no election.
6. **⌘J** — ask the chat panel: *"What did we spend on overtime last quarter?"* or *"How much is this payroll run?"* → answer + chart.
7. **Settings → Agent Permissions** — try flipping "Submit payroll" to Auto. It refuses: hardcoded human-only.

Keyboard: **⌘K** global search · **⌘J** agent chat.

## Structure

```
app/                  # Next.js App Router pages (13 routes)
components/
  layout/             # Top bar, sidebar, agent chat panel, ⌘K palette, app shell
  home/               # Agent briefing, attention cards, handled feed, upcoming
  time/               # Timesheet cards, PTO cards, schedule grid, tabs
  reports/            # Conversational BI (Ask Aire)
                      # (payroll & benefits pages live in app/payroll and app/benefits)
  settings/           # Settings sub-nav
  shared/             # Card, Badge, Button, DataTable, EmptyState, charts (Recharts)
  agent/              # Agent avatar, ⚡ badges, typing dots, response block renderer
data/                 # All seeded data: 70 employees, 53 timesheets, PTO, expenses,
                      # payroll run + anomalies, benefit plans + enrollment,
                      # agent activity log, policies, reports, notifications
lib/
  store.tsx           # Client state (approvals, toasts, chat) — React Context
  agent-brain.ts      # Mock conversational BI: pattern-matches questions → data + charts
  types.ts            # Domain types
```

## Deploys

Hosted at https://aire-hris-production.up.railway.app (password-protected).
Deploys are **automatic**: a watcher on the Mac Studio
(`~/bin/aire-hris-autodeploy.sh`, launchd job `com.aire.hris.autodeploy`)
checks GitHub `main` every 5 minutes and runs `railway up` when it moves.
Push to `main` and the demo updates itself within ~6 minutes.
Log: `~/Library/Logs/aire-hris-autodeploy.log` on the Studio.

## Notes

- **Stack:** Next.js 16 (App Router, Turbopack) · Tailwind CSS v4 · Recharts · Lucide icons · Inter + JetBrains Mono.
- State lives in memory (React Context). Refreshing the page resets the demo — handy between run-throughs.
- The chat/BI responses are pattern-matched against seed data (`lib/agent-brain.ts`). Swapping in a real
  LLM later means replacing one function (`answerQuery`) with an API call that has the seeded data as context.
- Agent actions are always marked with the purple ⚡ — human actions never are. That distinction is the product.
