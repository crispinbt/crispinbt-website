"use client";

import Link from "next/link";
import { useRef, useState } from "react";

// Every figure is from the published case study each finding links to.
const findings = [
  {
    seen: "Google says about 30,000 pages aren't indexed. The site only lists 777.",
    question: "Would you start fixing them?",
    fix: false,
    verdict: "I left them alone",
    why: "Of the 9,200 addresses Google had shown, 7,127 were page-number links that were already blocked. Every real content page I inspected was indexed.",
    href: "/case-studies/indexation-diagnosis",
  },
  {
    seen: "A homepage is slow to load, and there's a big photo at the top.",
    question: "Would you replace the photo?",
    fix: false,
    verdict: "I left the photo alone",
    why: "I tested the page with the photo loading first and the speed didn't change. The real cause was code from three animation tools.",
    href: "/case-studies/core-web-vitals-wordpress",
  },
  {
    seen: "A redirect list is days from going live, and 165 pages aren't on it.",
    question: "Would you add them all?",
    fix: true,
    verdict: "I added every one",
    why: "They included three main service pages. Anyone using the old addresses would have reached a missing page.",
    href: "/case-studies/migration-redirect-integrity",
  },
  {
    seen: "Analytics shows visits from Google down 59% in two weeks.",
    question: "Would you start with rankings?",
    fix: false,
    verdict: "I started with the tracking",
    why: "Google's own count was only down 19%. A new cookie banner had stopped analytics counting most new visitors. There was a real drop as well, so I measured that separately.",
    href: "/case-studies/tracking-break-vs-decline",
  },
];

const button =
  "min-h-12 rounded-lg border-2 border-[var(--primary)] px-6 font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)]";

export function FixOrLeave() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const heading = useRef<HTMLParagraphElement>(null);
  const result = useRef<HTMLParagraphElement>(null);
  const f = findings[index];
  const last = index === findings.length - 1;

  // The button just pressed disappears, so move focus to what replaced it.
  const show = (update: () => void, target: typeof heading) => {
    update();
    requestAnimationFrame(() => target.current?.focus({ preventScroll: true }));
  };

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] flex min-h-[35rem] flex-col p-5 sm:p-8">
      <div className="flex items-baseline justify-between gap-4 text-sm text-[var(--muted-foreground)]">
        <h2 className="font-semibold text-[var(--primary)]">Would you fix it?</h2>
        <p className="shrink-0 tabular-nums">
          {index + 1} of {findings.length}
        </p>
      </div>

      <p
        ref={heading}
        tabIndex={-1}
        className="mt-6 text-balance text-2xl font-bold leading-snug text-[var(--primary)] outline-none sm:text-3xl"
      >
        {f.seen}
      </p>
      <p className="mt-4 text-lg text-[var(--muted-foreground)]">{f.question}</p>

      {answer === null ? (
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={button} onClick={() => show(() => setAnswer(true), result)}>
            Yes
          </button>
          <button type="button" className={button} onClick={() => show(() => setAnswer(false), result)}>
            No
          </button>
        </div>
      ) : (
        <div className="mt-6 border-t border-[var(--border)] pt-6">
          <p
            ref={result}
            tabIndex={-1}
            className="text-xl font-bold text-[var(--accent)] outline-none"
          >
            {answer === f.fix ? "Same here. " : f.fix ? "I would. " : "I wouldn't. "}
            {f.verdict}
          </p>
          <p className="mt-2 leading-relaxed text-[var(--muted-foreground)]">{f.why}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              className={button}
              onClick={() =>
                show(() => {
                  setIndex(last ? 0 : index + 1);
                  setAnswer(null);
                }, heading)
              }
            >
              {last ? "Start again" : "Next one"}
            </button>
            <Link
              href={f.href}
              className="font-medium text-[var(--accent)] underline underline-offset-4"
            >
              Read the case study
            </Link>
          </div>
        </div>
      )}
      <p className="mt-auto pt-6 text-sm text-[var(--muted-foreground)]">
        All four are from real client work.
      </p>
    </div>
  );
}
