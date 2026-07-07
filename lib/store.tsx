"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  AppNotification,
  ChatMessage,
  Expense,
  HandledItem,
  PayrollAnomaly,
  PTORequest,
  Timesheet,
  Toast,
} from "@/lib/types";
import { timesheets as seedTimesheets } from "@/data/timesheets";
import { ptoRequests as seedPto } from "@/data/pto-requests";
import { expenses as seedExpenses } from "@/data/expenses";
import { notifications as seedNotifications } from "@/data/notifications";
import { payrollAnomalies as seedAnomalies } from "@/data/payroll";
import { answerQuery } from "@/lib/agent-brain";
import { uid } from "@/lib/utils";

const seedHandled: HandledItem[] = [
  { id: "h1", text: "47 timesheets auto-approved", time: "5 min ago", by: "agent" },
  { id: "h2", text: "PTO: Jane Doe, Jul 14–18 (approved)", time: "3 hrs ago", by: "agent" },
  { id: "h3", text: "PTO: Mark Robinson, Jul 10 (approved)", time: "3 hrs ago", by: "agent" },
  { id: "h4", text: "PTO: Alex Kim, Jul 15 (approved)", time: "3 hrs ago", by: "agent" },
  { id: "h5", text: "PTO: Chris Brown, Jul 21 (approved)", time: "3 hrs ago", by: "agent" },
  { id: "h6", text: "Onboarding reminder sent: Taylor Wright (new hire)", time: "6 hrs ago", by: "agent" },
  { id: "h7", text: "Compliance: I-9 reminder sent", time: "6 hrs ago", by: "agent" },
  { id: "h8", text: "Insight: Warehouse overtime trending up (+34%)", time: "6 hrs ago", by: "agent" },
];

const greeting: ChatMessage = {
  id: "chat_greeting",
  role: "agent",
  blocks: [
    {
      kind: "text",
      text: "Good morning. I'm here if you need anything — ask me about your team, payroll, time off, or anything else in your HR data.",
    },
  ],
};

interface AppStore {
  timesheets: Timesheet[];
  pto: PTORequest[];
  expenses: Expense[];
  handled: HandledItem[];
  notifications: AppNotification[];
  toasts: Toast[];
  payrollSynced: boolean;

  chatOpen: boolean;
  chatMessages: ChatMessage[];
  agentTyping: boolean;
  searchOpen: boolean;

  payrollAnomalies: PayrollAnomaly[];
  payrollSubmitted: boolean;
  benefitsRemindersSent: boolean;
  qleResolved: Record<string, string>;

  resolveTimesheet: (id: string, resolution: string, toast: string) => void;
  approveAllAndSync: () => void;
  resolvePto: (id: string, action: "approve" | "approve_modified" | "decline") => void;
  resolveExpense: (id: string, action: "approve" | "decline") => void;
  resolvePayrollAnomaly: (id: string, resolution: string, toast: string) => void;
  submitPayroll: () => void;
  sendBenefitsReminders: () => void;
  resolveQle: (id: string, resolution: string, toast: string) => void;
  pushToast: (message: string) => void;
  setChatOpen: (open: boolean) => void;
  sendChat: (text: string) => void;
  setSearchOpen: (open: boolean) => void;
  markNotificationsRead: () => void;
}

const AppContext = createContext<AppStore | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [timesheets, setTimesheets] = useState<Timesheet[]>(seedTimesheets);
  const [pto, setPto] = useState<PTORequest[]>(seedPto);
  const [expenses, setExpenses] = useState<Expense[]>(seedExpenses);
  const [handled, setHandled] = useState<HandledItem[]>(seedHandled);
  const [notifications, setNotifications] = useState<AppNotification[]>(seedNotifications);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [payrollSynced, setPayrollSynced] = useState(false);

  const [payrollAnomalies, setPayrollAnomalies] = useState<PayrollAnomaly[]>(seedAnomalies);
  const [payrollSubmitted, setPayrollSubmitted] = useState(false);
  const [benefitsRemindersSent, setBenefitsRemindersSent] = useState(false);
  const [qleResolved, setQleResolved] = useState<Record<string, string>>({});

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([greeting]);
  const [agentTyping, setAgentTyping] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const pushToast = useCallback((message: string) => {
    const id = uid("toast");
    setToasts((t) => [...t, { id, message }]);
    timers.current.push(
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
    );
  }, []);

  const addHandled = useCallback((text: string, by: "agent" | "you" = "you") => {
    setHandled((h) => [{ id: uid("h"), text, time: "just now", by }, ...h]);
  }, []);

  const resolveTimesheet = useCallback(
    (id: string, resolution: string, toast: string) => {
      setTimesheets((ts) =>
        ts.map((t) => (t.id === id ? { ...t, status: "approved", resolution } : t))
      );
      pushToast(toast);
      addHandled(resolution);
    },
    [pushToast, addHandled]
  );

  const approveAllAndSync = useCallback(() => {
    setTimesheets((ts) =>
      ts.map((t) => (t.status === "auto_approved" ? { ...t, status: "approved" } : t))
    );
    setPayrollSynced(true);
    pushToast("✅ Timesheets approved and synced to payroll");
    addHandled("Approved timesheets & synced to payroll");
  }, [pushToast, addHandled]);

  const resolvePto = useCallback(
    (id: string, action: "approve" | "approve_modified" | "decline") => {
      setPto((reqs) =>
        reqs.map((r) => {
          if (r.id !== id) return r;
          if (action === "approve") return { ...r, status: "approved" as const };
          if (action === "approve_modified")
            return {
              ...r,
              status: "approved_modified" as const,
              dateLabel: r.modifiedLabel ?? r.dateLabel,
              days: r.days - 1,
            };
          return { ...r, status: "declined" as const };
        })
      );
      const req = seedPto.find((r) => r.id === id);
      const label = req ? `PTO ${action === "decline" ? "declined" : "approved"} for ${req.id === "pto_005" ? "Mike Chen" : "employee"}` : "PTO resolved";
      const msg =
        action === "approve"
          ? "✅ PTO approved as requested"
          : action === "approve_modified"
            ? "✅ PTO approved for Jul 22–25 — I'll let Mike know"
            : "PTO declined — I'll notify the employee";
      pushToast(msg);
      addHandled(label);
    },
    [pushToast, addHandled]
  );

  const resolveExpense = useCallback(
    (id: string, action: "approve" | "decline") => {
      setExpenses((xs) =>
        xs.map((x) =>
          x.id === id ? { ...x, status: action === "approve" ? "approved" : "declined" } : x
        )
      );
      pushToast(action === "approve" ? "✅ Expense approved" : "Expense declined");
      addHandled(action === "approve" ? "Expense approved: Tom Henderson, $847.00" : "Expense declined: Tom Henderson, $847.00");
    },
    [pushToast, addHandled]
  );

  const resolvePayrollAnomaly = useCallback(
    (id: string, resolution: string, toast: string) => {
      setPayrollAnomalies((xs) =>
        xs.map((x) => (x.id === id ? { ...x, status: "resolved" as const, resolution } : x))
      );
      pushToast(toast);
      addHandled(resolution);
    },
    [pushToast, addHandled]
  );

  const submitPayroll = useCallback(() => {
    setPayrollSubmitted(true);
    pushToast("✅ Payroll submitted — funds draft Thursday, pay date Fri, Jul 10");
    addHandled("Submitted payroll for pay date Jul 10");
  }, [pushToast, addHandled]);

  const sendBenefitsReminders = useCallback(() => {
    setBenefitsRemindersSent(true);
    pushToast("✅ Enrollment reminders sent to 11 employees");
    addHandled("Benefits enrollment reminders sent (11 employees)", "agent");
  }, [pushToast, addHandled]);

  const resolveQle = useCallback(
    (id: string, resolution: string, toast: string) => {
      setQleResolved((m) => ({ ...m, [id]: resolution }));
      pushToast(toast);
      addHandled(resolution);
    },
    [pushToast, addHandled]
  );

  const sendChat = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setChatMessages((m) => [
      ...m,
      { id: uid("msg"), role: "user", blocks: [{ kind: "text", text: trimmed }] },
    ]);
    setAgentTyping(true);
    timers.current.push(
      setTimeout(() => {
        setChatMessages((m) => [
          ...m,
          { id: uid("msg"), role: "agent", blocks: answerQuery(trimmed) },
        ]);
        setAgentTyping(false);
      }, 1200)
    );
  }, []);

  const markNotificationsRead = useCallback(() => {
    setNotifications((n) => n.map((x) => ({ ...x, read: true })));
  }, []);

  const value = useMemo<AppStore>(
    () => ({
      timesheets,
      pto,
      expenses,
      handled,
      notifications,
      toasts,
      payrollSynced,
      payrollAnomalies,
      payrollSubmitted,
      benefitsRemindersSent,
      qleResolved,
      chatOpen,
      chatMessages,
      agentTyping,
      searchOpen,
      resolveTimesheet,
      approveAllAndSync,
      resolvePto,
      resolveExpense,
      resolvePayrollAnomaly,
      submitPayroll,
      sendBenefitsReminders,
      resolveQle,
      pushToast,
      setChatOpen,
      sendChat,
      setSearchOpen,
      markNotificationsRead,
    }),
    [
      timesheets, pto, expenses, handled, notifications, toasts, payrollSynced,
      payrollAnomalies, payrollSubmitted, benefitsRemindersSent, qleResolved,
      chatOpen, chatMessages, agentTyping, searchOpen,
      resolveTimesheet, approveAllAndSync, resolvePto, resolveExpense,
      resolvePayrollAnomaly, submitPayroll, sendBenefitsReminders, resolveQle,
      pushToast, sendChat, markNotificationsRead,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppStore {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
