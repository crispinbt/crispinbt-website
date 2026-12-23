"use client";

import { useState } from "react";
import { accessFor, parseRobots, type Access } from "@/lib/robots";

const EXAMPLE = `User-agent: *
Disallow: /basket/

# Added to keep AI out
User-agent: GPTBot
User-agent: OAI-SearchBot
Disallow: /`;

// Which crawler does which job is from each company's own documentation,
// checked 23 Dec 2026 (OpenAI, Anthropic, Perplexity and Google crawler pages).
const search = [
  { tool: "ChatGPT search", agent: "OAI-SearchBot" },
  { tool: "Google, including its AI answers", agent: "Googlebot" },
  { tool: "Perplexity", agent: "PerplexityBot" },
  { tool: "Claude search", agent: "Claude-SearchBot" },
];
const training = [
  { tool: "OpenAI", agent: "GPTBot" },
  { tool: "Anthropic", agent: "ClaudeBot" },
  { tool: "Google Gemini", agent: "Google-Extended" },
];
const short: Record<string, string> = {
  "OAI-SearchBot": "ChatGPT search",
  Googlebot: "Google",
  PerplexityBot: "Perplexity",
  "Claude-SearchBot": "Claude search",
};

const isBlocked = (a: Access) => a.status === "blocked" || a.status === "mostly-blocked";

function wording(a: Access) {
  if (a.status === "blocked") return "Blocked";
  if (a.status === "mostly-blocked") return "Mostly blocked";
  if (a.status === "partial")
    return `Allowed, except ${a.paths.length} ${a.paths.length === 1 ? "path" : "paths"}`;
  return "Allowed";
}

function Row({ tool, agent, access }: { tool: string; agent: string; access: Access }) {
  const blocked = isBlocked(access);
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-2.5">
      <span className="min-w-0">
        <span className="font-medium text-[var(--primary)]">{tool}</span>{" "}
        <span className="block text-sm text-[var(--muted-foreground)]">{agent}</span>
      </span>
      <span
        className={`shrink-0 text-right text-sm font-semibold ${
          blocked ? "text-[var(--error)]" : "text-[var(--accent)]"
        }`}
      >
        {wording(access)}
      </span>
    </li>
  );
}

function headline(blocked: string[]) {
  if (blocked.length === 0) return "This file lets AI search in";
  if (blocked.length === search.length) return "This file keeps all four search tools out";
  const names =
    blocked.length === 1
      ? blocked[0]
      : `${blocked.slice(0, -1).join(", ")} and ${blocked[blocked.length - 1]}`;
  return `This file keeps ${names} out`;
}

export function RobotsCheck() {
  const [text, setText] = useState(EXAMPLE);
  const { groups, recognised } = parseRobots(text);
  const unreadable = text.trim() !== "" && !recognised;
  const empty = text.trim() === "";
  const blocked = search
    .filter((b) => isBlocked(accessFor(groups, b.agent)))
    .map((b) => short[b.agent]);

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <label htmlFor="robots-file" className="font-semibold text-[var(--primary)]">
          Is your website blocking AI search?
        </label>
        <button
          type="button"
          onClick={() => setText(text === EXAMPLE ? "" : EXAMPLE)}
          className="min-h-6 text-sm font-medium text-[var(--accent)] underline underline-offset-4"
        >
          {text === EXAMPLE ? "Clear the example" : "Show the example"}
        </button>
      </div>
      <p id="robots-help" className="mt-1 text-sm text-[var(--muted-foreground)]">
        Add /robots.txt to the end of your web address, copy what you see and
        paste it here.
      </p>
      <textarea
        id="robots-file"
        aria-describedby="robots-help"
        rows={8}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-3 block w-full resize-y rounded-lg border border-[var(--muted)] bg-[var(--background)] px-4 py-3 font-mono text-sm leading-relaxed text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
      />

      <p role="status" className="mt-5 text-xl font-bold text-[var(--primary)]">
        {unreadable
          ? "That doesn't look like a robots.txt file"
          : empty
            ? "Paste your file to see the result"
            : headline(blocked)}
      </p>

      {unreadable && (
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          It should have lines starting with &ldquo;User-agent:&rdquo;. If the
          address shows a &ldquo;not found&rdquo; page, you don&apos;t have the
          file, so nothing is blocked by it.
        </p>
      )}

      {!unreadable && !empty && (
        <>
          <h3 className="mt-4 text-sm text-[var(--muted-foreground)]">
            Used for search answers
          </h3>
          <ul className="mt-1 border-t border-[var(--border)]">
            {search.map((b) => (
              <Row key={b.agent} {...b} access={accessFor(groups, b.agent)} />
            ))}
          </ul>
          <h3 className="mt-5 text-sm text-[var(--muted-foreground)]">
            Used for training
          </h3>
          <ul className="mt-1 border-t border-[var(--border)]">
            {training.map((b) => (
              <Row key={b.agent} {...b} access={accessFor(groups, b.agent)} />
            ))}
          </ul>
        </>
      )}
      <p className="mt-4 text-sm text-[var(--muted-foreground)]">
        What you paste stays in your browser. A firewall can still block these
        tools when this file doesn&apos;t, so the audit tests that too.
      </p>
    </div>
  );
}
