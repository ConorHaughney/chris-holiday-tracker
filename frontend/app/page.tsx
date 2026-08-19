"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import LochBackground from "./LochBackground";

type LeavePeriod = {
  start: string; // ISO date, e.g. "2026-08-17"
  end: string; // ISO date, e.g. "2026-08-31"
};

const leavePeriods: LeavePeriod[] = [
  { start: "2026-08-17", end: "2026-08-31" },
];

function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}-${month}-${year}`;
}

function daysInPeriod(period: LeavePeriod): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  const start = new Date(period.start);
  const end = new Date(period.end);
  return Math.round((end.getTime() - start.getTime()) / msPerDay) + 1;
}

const leaveBreakdown = leavePeriods.map((period) => ({
  label: `${formatDate(period.start)} - ${formatDate(period.end)}`,
  days: daysInPeriod(period),
}));

const totalDays = leaveBreakdown.reduce((sum, entry) => sum + entry.days, 0);

const springTransition = { type: "spring" as const, bounce: 0.2, visualDuration: 0.35 };

export default function Home() {
  const [open, setOpen] = useState(false);
  const [currentPeriod, setCurrentPeriod] = useState<LeavePeriod | null>(null);

  useEffect(() => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const active = leavePeriods.find(
      (period) => todayIso >= period.start && todayIso <= period.end
    );
    setCurrentPeriod(active ?? null);
  }, []);

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-16">
      <LochBackground className="absolute inset-0 -z-10 h-full w-full" />
      <main className="relative w-full max-w-2xl rounded-3xl border border-zinc-200/80 bg-white p-10 shadow-xl shadow-indigo-900/5">
        <p className="text-sm font-medium uppercase tracking-wide text-indigo-500">
          Annual Leave
        </p>
        <h1 className="mt-2 text-2xl font-semibold leading-snug text-zinc-900">
          Number of days of annual leave Chris Rae has taken
        </h1>

        {currentPeriod && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springTransition}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Currently on leave, back {formatDate(currentPeriod.end)}
          </motion.p>
        )}

        <div className="mt-6 flex items-baseline gap-2">
          <span className="text-6xl font-bold tracking-tight text-indigo-600">
            {totalDays}
          </span>
          <span className="text-lg font-medium text-zinc-500">days</span>
        </div>

        <div className="mt-8 border-t border-zinc-200 pt-4">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="breakdown-panel"
            className="flex w-full cursor-pointer items-center justify-between text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
          >
            View breakdown
            <motion.svg
              className="h-4 w-4 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              animate={{ rotate: open ? 180 : 0 }}
              transition={springTransition}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </motion.svg>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="breakdown-panel"
                key="breakdown-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={springTransition}
                className="overflow-hidden"
              >
                <ul className="mt-4 divide-y divide-zinc-100 text-sm">
                  {leaveBreakdown.map((entry) => (
                    <li
                      key={entry.label}
                      className="flex items-center justify-between py-2"
                    >
                      <span className="text-zinc-600">{entry.label}</span>
                      <span className="font-medium text-zinc-900">
                        {entry.days} {entry.days === 1 ? "day" : "days"}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
