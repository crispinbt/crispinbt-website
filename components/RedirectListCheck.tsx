"use client";

import Link from "next/link";
import { useState } from "react";
import { checkRedirects, type IssueKind } from "@/lib/redirects";

const EXAMPLE = `https://old.example/about	https://new.example/about-us
https://old.example/team	https://old.example/about
https://old.example/prices	https://new.example/pricing
https://old.example/prices	https://new.example/plans
https://old.example/guides/boilers	https://new.example/
https://old.example/contact	https://www.new.example/contact`;

const SHOWN = 3;
const n = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

const copy: Record<IssueKind, { title: (c: number) => string; why: string }> = {
  loop: {
    title: (c) => `${n(c, "row goes", "rows go")} round in a loop`,
    why: "The page will never load. Send each one to a real page.",
  },
  conflict: {
    title: (c) => `${n(c, "row sends", "rows send")} an old address somewhere different`,
    why: "The address is already in the list with another destination. Pick one.",
  },
  missing: {
    title: (c) => `${n(c, "row has", "rows have")} no destination`,
    why: "Visitors will get whatever the new site shows for a missing page.",
  },
  chain: {
    title: (c) => `${n(c, "row leads", "rows lead")} to another redirect`,
    why: "Google advises sending each address straight to its final page.",
  },
  homepage: {
    title: (c) => `${n(c, "page goes", "pages go")} to the homepage`,
    why: "Google may treat these as missing pages. Use the closest match instead.",
  },
  www: {
    title: (c) => `${n(c, "destination uses", "destinations use")} www when others don't`,
    why: "One version usually redirects to the other, which adds an extra step.",
  },
  duplicate: {
    title: (c) => `${n(c, "row is", "rows are")} repeated`,
    why: "It won't break anything, but it can go.",
  },
};

export function RedirectListCheck() {
  const [text, setText] = useState(EXAMPLE);
  const { total, issues } = checkRedirects(text);
  const empty = text.trim() === "";

  let status = `${n(total, "row", "rows")} checked, and the list looks tidy`;
  if (empty) status = "Paste your list to see the result";
  else if (total === 0) status = "I can't find any web addresses in that";
  else if (issues.length)
    status = `${n(total, "row", "rows")} checked, ${n(issues.length, "type of problem", "types of problem")} found`;

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <label htmlFor="redirect-list" className="font-semibold text-[var(--primary)]">
          Check your redirect list
        </label>
        <button
          type="button"
          onClick={() => setText(text === EXAMPLE ? "" : EXAMPLE)}
          className="min-h-6 text-sm font-medium text-[var(--accent)] underline underline-offset-4"
        >
          {text === EXAMPLE ? "Clear the example" : "Show the example"}
        </button>
      </div>
      <p id="redirect-help" className="mt-1 text-sm text-[var(--muted-foreground)]">
        Copy the old and new address columns from your spreadsheet and paste
        them here. Use full addresses if you&apos;re changing domain.
      </p>
      <textarea
        id="redirect-list"
        aria-describedby="redirect-help"
        rows={7}
        wrap="off"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-3 block w-full resize-y overflow-x-auto rounded-lg border border-[var(--muted)] bg-[var(--background)] px-4 py-3 font-mono text-sm leading-relaxed text-[var(--foreground)] [tab-size:4] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
      />

      <p role="status" className="mt-5 text-xl font-bold text-[var(--primary)]">
        {status}
      </p>

      {issues.length > 0 && (
        <ul className="mt-3 border-t border-[var(--border)]">
          {issues.map(({ kind, rows }) => (
            <li key={kind} className="border-b border-[var(--border)] py-3">
              <p className="font-medium text-[var(--primary)]">{copy[kind].title(rows.length)}</p>
              <p className="mt-0.5 text-sm text-[var(--muted-foreground)]">
                {copy[kind].why}{" "}
                <span className="font-medium text-[var(--primary)]">
                  {rows.length === 1 ? "Line" : "Lines"}{" "}
                  {rows.slice(0, SHOWN).map((r) => r.line).join(", ")}
                  {rows.length > SHOWN && ` and ${rows.length - SHOWN} more`}
                </span>
              </p>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-sm text-[var(--muted-foreground)]">
        This checks the list, not whether the new pages load. On one job, 278
        of 300 didn&apos;t.{" "}
        <Link
          href="/case-studies/migration-redirect-integrity"
          className="font-medium text-[var(--accent)] underline underline-offset-4"
        >
          Read the case study
        </Link>
        . What you paste stays in your browser.
      </p>
    </div>
  );
}
