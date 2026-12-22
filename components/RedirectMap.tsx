"use client";

import Link from "next/link";
import { useState } from "react";

const COLS = 29;
const STEP = 12;
const SIZE = 9;

// Counts are from the published migration case study: 22 of 300 targets worked
// at the first check; 493 rows shipped (478 redirects, 13 client decisions, 2
// retired pages). Which square is which is illustrative, only the counts are data.
const FIRST = { total: 300, working: 22 };
const LAUNCH = { total: 493, redirects: 478, decisions: 13, retired: 2 };

/** Evenly scattered but fixed positions, so server and client render the same. */
function scatter(count: number, total: number, multiplier: number) {
  const picked = new Set<number>();
  for (let i = 1; picked.size < count; i++) picked.add((i * multiplier) % total);
  return picked;
}

const workingAtFirst = scatter(FIRST.working, FIRST.total, 187);
const notRedirects = [...scatter(LAUNCH.decisions + LAUNCH.retired, LAUNCH.total, 305)];
const decisions = new Set(notRedirects.slice(0, LAUNCH.decisions));
const retired = new Set(notRedirects.slice(LAUNCH.decisions));

type Kind = "ok" | "broken" | "decision" | "retired" | "none";

function kindOf(i: number, launched: boolean): Kind {
  if (!launched) {
    if (i >= FIRST.total) return "none";
    return workingAtFirst.has(i) ? "ok" : "broken";
  }
  if (decisions.has(i)) return "decision";
  if (retired.has(i)) return "retired";
  return "ok";
}

const views = [
  {
    label: "When I checked it",
    headline: "Only 22 of 300 redirects worked",
    key: [
      ["ok", "22 working"],
      ["broken", "278 leading to a missing page"],
    ],
  },
  {
    label: "At launch",
    headline: "478 redirects, every one tested",
    key: [
      ["ok", "478 working"],
      ["decision", "13 left for the client to decide"],
      ["retired", "2 pages retired on purpose"],
    ],
  },
] as const;

export function RedirectMap() {
  const [launched, setLaunched] = useState(false);
  const view = views[launched ? 1 : 0];
  const rows = Math.ceil(LAUNCH.total / COLS);

  return (
    <figure>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-xl font-bold text-[var(--primary)]" aria-live="polite">
          {view.headline}
        </p>
        <div className="flex rounded-lg border border-[var(--border)] p-1" role="group" aria-label="Show the redirect map">
          {views.map((v, i) => (
            <button
              key={v.label}
              type="button"
              aria-pressed={launched === Boolean(i)}
              onClick={() => setLaunched(Boolean(i))}
              className="min-h-10 rounded-md px-3 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)] aria-pressed:bg-[var(--primary)] aria-pressed:text-[var(--primary-foreground)]"
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-[var(--muted-foreground)]">
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {view.key.map(([kind, text]) => (
            <li key={kind} className="flex items-center gap-2">
              <svg viewBox="0 0 9 9" className="redirect-map size-3" aria-hidden="true">
                <rect x={0.5} y={0.5} width={8} height={8} rx={1.5} data-kind={kind} />
              </svg>
              {text}
            </li>
          ))}
        </ul>
        <p className="mt-2">
          One square per row of a client&apos;s redirect map, first checked
          days before a rebrand and domain move.{" "}
          <Link
            href="/case-studies/migration-redirect-integrity"
            className="font-medium text-[var(--accent)] underline underline-offset-4"
          >
            Read how it was fixed
          </Link>
        </p>
      </figcaption>
      <svg
        viewBox={`0 0 ${COLS * STEP - (STEP - SIZE)} ${rows * STEP - (STEP - SIZE)}`}
        className="redirect-map mt-5 w-full"
        role="img"
        aria-label={`${view.headline}. ${view.key.map(([, text]) => text).join(", ")}.`}
      >
        {Array.from({ length: LAUNCH.total }, (_, i) => (
          <rect
            key={i}
            x={(i % COLS) * STEP + 0.5}
            y={Math.floor(i / COLS) * STEP + 0.5}
            width={SIZE - 1}
            height={SIZE - 1}
            rx={1.5}
            data-kind={kindOf(i, launched)}
            style={{ transitionDelay: `${Math.floor(i / COLS) * 28 + (i % COLS) * 6}ms` }}
          />
        ))}
      </svg>
    </figure>
  );
}
