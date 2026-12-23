/**
 * Reads a robots.txt file the way Google documents it (RFC 9309):
 * a crawler obeys only the group naming it, falling back to "*"; groups for the
 * same crawler are merged; the longest matching rule wins and ties go to allow.
 * https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt
 */
type Rule = { allow: boolean; path: string };
type Group = { agents: string[]; rules: Rule[] };

export type Access = {
  status: "allowed" | "partial" | "mostly-blocked" | "blocked";
  /** Disallowed paths, for "partial". */
  paths: string[];
};

export function parseRobots(text: string): { groups: Group[]; recognised: boolean } {
  const groups: Group[] = [];
  let current: Group | null = null;
  let collectingAgents = false;
  let recognised = false;

  for (const raw of text.replace(/^\uFEFF/, "").split(/\r\n|\r|\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const match = /^([a-z-]+)\s*:\s*(.*)$/i.exec(line);
    if (!match) continue;
    const field = match[1].toLowerCase();
    const value = match[2].trim();

    if (field === "user-agent") {
      recognised = true;
      if (!current || !collectingAgents) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      collectingAgents = true;
      // "googlebot/1.2" and "googlebot*" both mean googlebot.
      current.agents.push(
        value.startsWith("*") ? "*" : (/^[a-z_-]+/i.exec(value)?.[0] ?? "").toLowerCase(),
      );
    } else if (field === "allow" || field === "disallow") {
      recognised = true;
      collectingAgents = false;
      if (current && value) current.rules.push({ allow: field === "allow", path: value });
    } else if (field === "sitemap") {
      recognised = true;
    }
  }
  return { groups, recognised };
}

function matches(pattern: string, path: string) {
  const anchored = pattern.endsWith("$");
  const body = (anchored ? pattern.slice(0, -1) : pattern)
    .replace(/\*+/g, "*")
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  return new RegExp(`^${body}${anchored ? "$" : ""}`).test(path);
}

function canFetch(rules: Rule[], path: string) {
  let best: Rule | null = null;
  for (const rule of rules) {
    if (!matches(rule.path, path)) continue;
    if (
      !best ||
      rule.path.length > best.path.length ||
      (rule.path.length === best.path.length && rule.allow)
    ) {
      best = rule;
    }
  }
  return best ? best.allow : true;
}

/** Stands in for any page the file doesn't mention by name. */
const ORDINARY_PAGE = "/zq-ordinary-page-zq";

export function accessFor(groups: Group[], agent: string): Access {
  const name = agent.toLowerCase();
  const named = groups.filter((g) => g.agents.includes(name));
  const rules = (named.length ? named : groups.filter((g) => g.agents.includes("*"))).flatMap(
    (g) => g.rules,
  );
  // Leave out any disallow line that an allow line cancels.
  const paths = [
    ...new Set(
      rules
        .filter((r) => !r.allow && !canFetch(rules, r.path.replace(/\$$/, "").replace(/\*/g, "x")))
        .map((r) => r.path),
    ),
  ];

  if (!canFetch(rules, ORDINARY_PAGE)) {
    const exceptions = rules.some((r) => r.allow && r.path.length > 1);
    return { status: exceptions ? "mostly-blocked" : "blocked", paths };
  }
  return { status: paths.length ? "partial" : "allowed", paths };
}
