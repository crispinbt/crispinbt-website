"use client";

import { useState } from "react";

const MAX = 10;
const rates = [
  { id: "once", label: "One-off job", rate: 400 },
  { id: "monthly", label: "Every month", rate: 350 },
] as const;

export function DayRate() {
  const [monthly, setMonthly] = useState(false);
  const [days, setDays] = useState(3);
  const { rate } = rates[monthly ? 1 : 0];
  const total = `£${(days * rate).toLocaleString("en-GB")}`;
  const dayText = `${days} ${days === 1 ? "day" : "days"}`;

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-5 sm:p-8">
      <div
        className="flex rounded-lg border border-[var(--border)] p-1"
        role="group"
        aria-label="Type of work"
      >
        {rates.map((r, i) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={monthly === Boolean(i)}
            onClick={() => setMonthly(Boolean(i))}
            className="min-h-11 flex-1 rounded-md px-3 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
          >
            {r.label}
          </button>
        ))}
      </div>

      <label htmlFor="days" className="mt-8 flex items-baseline justify-between gap-4">
        <span className="text-[var(--muted-foreground)]">
          {monthly ? "Days each month" : "Days"}
        </span>
        <span className="text-xl font-semibold tabular-nums text-[var(--primary)]">{days}</span>
      </label>
      <input
        id="days"
        type="range"
        min={1}
        max={MAX}
        value={days}
        aria-valuetext={`${dayText}, ${total}${monthly ? " a month" : ""}`}
        onChange={(e) => setDays(Number(e.target.value))}
        className="mt-3 h-8 w-full cursor-pointer accent-[var(--accent)]"
      />

      <p className="mt-6 border-t border-[var(--border)] pt-6">
        <span className="text-4xl font-bold tabular-nums tracking-tight text-[var(--primary)] sm:text-5xl">
          {total}
        </span>{" "}
        {monthly && <span className="text-lg text-[var(--muted-foreground)]">a month</span>}
      </p>
      <p className="mt-2 text-[var(--muted-foreground)]">
        {dayText} at £{rate} a day
      </p>
    </div>
  );
}
