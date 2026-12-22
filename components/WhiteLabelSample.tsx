"use client";

import { useState } from "react";

const DEFAULT_NAME = "Your Agency";
const DEFAULT_COLOUR = "#1e3a5f";

// Every figure is from the published migration case study.
const findings = [
  {
    title: "278 of 300 redirects lead to a missing page",
    evidence:
      "Every destination was requested on the new site. Only 22 loaded. Half of the map uses /insights/ when the articles now sit under /insights/blogs/.",
    action: "Correct the pattern, then test every row again.",
  },
  {
    title: "165 live pages have no redirect at all",
    evidence:
      "Found by crawling the current site and comparing it with the map. They include three core service pages.",
    action: "Add the missing rows and test each one.",
  },
  {
    title: "The new site is telling Google to stay out",
    evidence: "Its robots.txt file still blocks every page.",
    action: "Remove the block at launch.",
  },
];

/** Black or white, whichever contrasts better with the chosen brand colour. */
function textOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#ffffff";
}

export function WhiteLabelSample() {
  const [name, setName] = useState("");
  const [colour, setColour] = useState(DEFAULT_COLOUR);
  const shown = name.trim() || DEFAULT_NAME;

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <div className="min-w-0 flex-1 basis-52">
          <label htmlFor="agency-name" className="block text-sm font-medium text-[var(--primary)]">
            Try your agency&apos;s name
          </label>
          <input
            id="agency-name"
            type="text"
            maxLength={40}
            autoComplete="organization"
            placeholder={DEFAULT_NAME}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 h-11 w-full rounded-lg border border-[var(--muted)] bg-[var(--card-bg)] px-4 text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
          />
        </div>
        <div>
          <label htmlFor="agency-colour" className="block text-sm font-medium text-[var(--primary)]">
            Brand colour
          </label>
          <input
            id="agency-colour"
            type="color"
            value={colour}
            onChange={(e) => setColour(e.target.value)}
            className="mt-1 block h-11 w-20 cursor-pointer rounded-lg border border-[var(--muted)] bg-[var(--card-bg)] p-1"
          />
        </div>
      </div>

      <figure className="mt-5">
        <div className="overflow-hidden rounded-sm bg-white text-[#0f172a] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]">
          <div
            className="flex items-baseline justify-between gap-6 px-6 py-4 sm:px-8"
            style={{ background: colour, color: textOn(colour) }}
          >
            <span className="min-w-0 text-lg [overflow-wrap:anywhere] font-bold">{shown}</span>
            <span className="shrink-0 text-sm">Pre-launch check</span>
          </div>
          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <p className="text-2xl font-bold leading-tight tracking-tight">
              The redirects aren&apos;t ready to launch
            </p>
            <ol className="mt-5 divide-y divide-[#cbd5e1] border-t border-[#cbd5e1]">
              {findings.map((f) => (
                <li key={f.title} className="py-4">
                  <p className="font-semibold">{f.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">{f.evidence}</p>
                  <p className="mt-2 text-sm">
                    <strong className="font-semibold">Fix:</strong> {f.action}
                  </p>
                </li>
              ))}
            </ol>
            <p className="border-t border-[#cbd5e1] pt-4 text-sm text-[#475569] [overflow-wrap:anywhere]">
              Prepared by {shown}
            </p>
          </div>
        </div>
        <figcaption className="mt-4 text-sm text-[var(--muted-foreground)]">
          A sample page using findings from a real migration. What you type
          stays in your browser.
        </figcaption>
      </figure>
    </div>
  );
}
