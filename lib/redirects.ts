/** Checks a pasted redirect list for problems that show without visiting a page. */
export type Row = { line: number; from: string; to: string };
export type Issue = { kind: IssueKind; rows: Row[] };
export type IssueKind = "loop" | "conflict" | "missing" | "chain" | "homepage" | "www" | "duplicate";

const looksLikeAddress = (s: string) =>
  /^https?:\/\//i.test(s) || s.startsWith("/") || /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(s);

/** Lower-cases the host only: paths can be case sensitive, and a trailing slash
 *  or http/https can be the whole point of a redirect, so both are kept. */
function normalise(address: string) {
  const s = address.replace(/#.*$/, "");
  if (s.startsWith("/")) return s;
  const m = /^(?:(https?):\/\/)?([^/?]+)(.*)$/i.exec(s);
  if (!m) return s;
  const path = m[3].startsWith("/") ? m[3] : `/${m[3]}`;
  return `${(m[1] ?? "https").toLowerCase()}://${m[2].toLowerCase()}${path}`;
}

const pathOf = (key: string) => key.replace(/^https?:\/\/[^/]+/, "");
const hostOf = (key: string) => /^https?:\/\/([^/]+)/.exec(key)?.[1] ?? "";

function cells(line: string): string[] {
  const bare = line.trim().replace(/^redirect(?:permanent)?\s+(?:(?:30\d|permanent)\s+)?(?=\/|http)/i, "");
  const parts = line.includes("\t") ? line.split("\t") : bare.split(/\s*(?:->|=>|→|,|;)\s*|\s+/);
  return parts.map((p) => p.trim().replace(/^"|"$/g, ""));
}

export function checkRedirects(text: string): { total: number; issues: Issue[] } {
  const rows: Row[] = [];
  const missing: Row[] = [];

  text.replace(/^\uFEFF/, "").split(/\r\n|\r|\n/).forEach((line, i) => {
    const [from = "", to = ""] = cells(line);
    if (!looksLikeAddress(from)) return; // blank line, heading or comment
    const row = { line: i + 1, from: normalise(from), to: looksLikeAddress(to) ? normalise(to) : "" };
    (row.to ? rows : missing).push(row);
  });

  const target = new Map<string, string>();
  const conflict: Row[] = [];
  const duplicate: Row[] = [];
  for (const r of rows) {
    const earlier = target.get(r.from);
    if (earlier === undefined) target.set(r.from, r.to);
    else (earlier === r.to ? duplicate : conflict).push(r);
  }

  // Follow each address to its end once, remembering which ones never finish.
  const loops = new Map<string, boolean>();
  const endsInLoop = (start: string) => {
    const seen = new Set<string>();
    let at: string | undefined = start;
    while (at !== undefined && !seen.has(at) && !loops.has(at)) {
      seen.add(at);
      at = target.get(at);
    }
    const result = at !== undefined && (loops.get(at) ?? true);
    for (const address of seen) loops.set(address, result);
    return result;
  };
  const loop: Row[] = [];
  const chain: Row[] = [];
  for (const r of rows) {
    if (endsInLoop(r.to)) loop.push(r);
    else if (target.has(r.to)) chain.push(r);
  }

  const homepage = rows.filter((r) => pathOf(r.to) === "/" && pathOf(r.from) !== "/");

  // The same domain written both with and without www means one set redirects again.
  const hosts = new Set(rows.map((r) => hostOf(r.to)));
  const www = rows.filter((r) => {
    const h = hostOf(r.to);
    return h.startsWith("www.") && hosts.has(h.slice(4));
  });

  const found: Issue[] = [
    { kind: "loop", rows: loop },
    { kind: "conflict", rows: conflict },
    { kind: "missing", rows: missing },
    { kind: "chain", rows: chain },
    { kind: "homepage", rows: homepage },
    { kind: "www", rows: www },
    { kind: "duplicate", rows: duplicate },
  ];
  return { total: rows.length + missing.length, issues: found.filter((f) => f.rows.length > 0) };
}
